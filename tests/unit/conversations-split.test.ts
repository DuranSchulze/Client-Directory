import { describe, expect, it } from "vitest";
import { groupThreads, split, splitQuoted, tidy } from "@/components/shared/conversations";
import type { TimelineItem } from "@/lib/candidate-types";

describe("conversation snippet split", () => {
  it("splits subject and body", () => {
    expect(split({ snippet: "Invoice — Please pay — thanks" })).toEqual({ subject: "Invoice", body: "Please pay — thanks" });
  });
  it("keeps a subject-only snippet as the subject", () => {
    expect(split({ snippet: "Invoice —" })).toEqual({ subject: "Invoice", body: "" });
  });
  it("keeps a subjectless snippet whole as the body", () => {
    expect(split({ snippet: "— Revisit the original — then send it" })).toEqual({ subject: "", body: "Revisit the original — then send it" });
  });
  it("keeps a body that ends in a dash as body", () => {
    expect(split({ snippet: "Invoice — Please pay —" })).toEqual({ subject: "Invoice", body: "Please pay —" });
  });
  it("keeps body indentation and leading blank lines", () => {
    expect(split({ snippet: "Quote — \n  Item    Amount" }).body).toBe("\n  Item    Amount");
    expect(split({ snippet: "—   Item    Amount" }).body).toBe("  Item    Amount");
  });
  it("treats a snippet without a separator as body", () => {
    expect(split({ snippet: "Hello there" })).toEqual({ subject: "", body: "Hello there" });
  });
});

describe("tidy and splitQuoted", () => {
  it("normalises CRLF, trailing spaces and blank runs", () => {
    expect(tidy("Hi there,\r\n\r\n\r\n\r\nThanks  \r\n\r\n\r\nJackie\r\n")).toBe("Hi there,\n\nThanks\n\nJackie");
  });
  it("folds quoted history from the first reply header", () => {
    expect(splitQuoted("Thanks\n\nFrom: Arnel <a@example.test>\nDate: today\n\nHi")).toEqual({ reply: "Thanks", earlier: "From: Arnel <a@example.test>\nDate: today\n\nHi" });
    expect(splitQuoted("Ok\nOn Tue, 3 Nov 2026 Arnel wrote:\n> hi").earlier).toBe("On Tue, 3 Nov 2026 Arnel wrote:\n> hi");
  });
  it("folds a legal footer", () => {
    expect(splitQuoted("Thanks\n\nThis message together with any attachment is intended for the use of the person").reply).toBe("Thanks");
  });
  it("keeps the whole text when there is no quote or it starts the message", () => {
    expect(splitQuoted("Just a note")).toEqual({ reply: "Just a note", earlier: "" });
    expect(splitQuoted("From: someone\nbody").earlier).toBe("");
  });
});

describe("groupThreads", () => {
  const msg = (overrides: Partial<TimelineItem> & { raw_item_id: number }): TimelineItem => ({
    date: "2026-10-01T00:00:00Z",
    stage: "inquiry",
    department: "Sales",
    mailbox: "sales@filepino.com",
    amounts: [],
    snippet: "",
    ...overrides,
  });

  it("groups replies across mailboxes chronologically and orders newest thread first", () => {
    const t = groupThreads([
      msg({ raw_item_id: 1, date: "2026-09-01T08:00:00Z", direction: "out", subject: "Invoice Sept", snippet: "Invoice Sept — Please see attached" }),
      msg({ raw_item_id: 2, date: "2026-09-02T09:00:00Z", direction: "in", subject: "RE: FW: Invoice Sept", snippet: "RE: FW: Invoice Sept — Paid!" }),
      msg({ raw_item_id: 3, date: "2026-10-15T10:00:00Z", direction: "in", subject: "New Query", snippet: "New Query — Question" }),
      msg({ raw_item_id: 4, date: "2026-09-05T10:00:00Z", direction: "in", snippet: "No subject line one" }),
      msg({ raw_item_id: 5, date: "2026-09-06T10:00:00Z", direction: "out", snippet: "No subject line two" }),
    ]);

    expect(t.map((x) => x.subject)).toEqual(["New Query", "No subject", "No subject", "Invoice Sept"]);
    const sept = t[3];
    expect(sept.items.map((m) => m.raw_item_id)).toEqual([1, 2]);
    expect(sept.inboundCount).toBe(1);
    expect(sept.outboundCount).toBe(1);
  });
});
