import { describe, expect, it } from "vitest";
import {
  normalizeSubjectKey,
  parseAddresses,
  resolveDirection,
  stripReplyPrefixes,
  summarizeRecipients,
  summarizeSender,
} from "@/lib/email-headers";

describe("email header parsing", () => {
  it("parses quoted display names with commas, nested quotes, and bare addresses", () => {
    expect(
      parseAddresses(
        '"Imperial, Tzi" <timperial@hubbell.com>, "\'Katelyn Valladores\'" <katelyn@filepino.com>, <francisco@galaticevents.com>, sales@filepino.com',
      ),
    ).toEqual([
      { name: "Imperial, Tzi", email: "timperial@hubbell.com", raw: '"Imperial, Tzi" <timperial@hubbell.com>' },
      { name: "Katelyn Valladores", email: "katelyn@filepino.com", raw: '"\'Katelyn Valladores\'" <katelyn@filepino.com>' },
      { name: null, email: "francisco@galaticevents.com", raw: "<francisco@galaticevents.com>" },
      { name: null, email: "sales@filepino.com", raw: "sales@filepino.com" },
    ]);
  });

  it("drops redundant display names that duplicate the email address", () => {
    expect(parseAddresses("sales@filepino.com <sales@filepino.com>")).toEqual([
      { name: null, email: "sales@filepino.com", raw: "sales@filepino.com <sales@filepino.com>" },
    ]);
  });

  it("summarizes sender and recipients with overflow counts", () => {
    expect(summarizeSender("Jackie Bando <jackie@1ststreet.com.au>")).toEqual({
      label: "Jackie Bando",
      email: "jackie@1ststreet.com.au",
      full: "Jackie Bando <jackie@1ststreet.com.au>",
    });
    expect(
      summarizeRecipients(
        "Akasya Virtual Office <mail@akasyavirtualoffice.com>",
        'Jeremy Fisher <Jeremy@1ststreet.com.au>, "Accounting Filepino Inc." <Accounting@filepino.com>',
      ),
    ).toEqual({
      label: "Akasya Virtual Office (+2)",
      full: "To: Akasya Virtual Office <mail@akasyavirtualoffice.com> · Cc: Jeremy Fisher <Jeremy@1ststreet.com.au>, Accounting Filepino Inc. <Accounting@filepino.com>",
    });
  });
});

describe("subject normalization and direction resolution", () => {
  it("strips chained Re:/Fwd:/Fw: prefixes for thread grouping", () => {
    expect(stripReplyPrefixes("RE: FW: Re:   Invoice - November 2026")).toBe("Invoice - November 2026");
    expect(normalizeSubjectKey("Re: Fwd: Invoice - November 2026")).toBe("invoice - november 2026");
  });

  it("uses explicit direction and falls back only when sender matches an internal mailbox", () => {
    expect(resolveDirection({ direction: "in", from: "a@client.com", mailbox: "sales@filepino.com" })).toBe("in");
    expect(resolveDirection({ direction: "out", from: "sales@filepino.com", mailbox: "sales@filepino.com" })).toBe("out");
    expect(resolveDirection({ direction: null, from: "Billing <billing@filepino.com>", mailbox: "accounting@filepino.com", mailboxes: ["billing@filepino.com"] })).toBe("out");
    expect(resolveDirection({ direction: null, from: "Client <c@client.com>", mailbox: "sales@filepino.com" })).toBeNull();
  });
});
