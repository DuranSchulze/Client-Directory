import { describe, expect, it } from "vitest";
import { split, splitQuoted, tidy } from "@/components/shared/conversations";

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
