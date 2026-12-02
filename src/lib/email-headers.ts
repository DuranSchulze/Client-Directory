import type { EmailDirection, TimelineItem } from "./candidate-types";

export type ParsedAddress = {
  name: string | null;
  email: string | null;
  raw: string;
};

/** Split an RFC-style address list on commas outside quotes and angle brackets. */
function splitHeaderList(value: string): string[] {
  const parts: string[] = [];
  let current = "";
  let inQuotes = false;
  let escaped = false;
  let angleDepth = 0;

  for (const ch of value) {
    if (escaped) {
      current += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\" && inQuotes) {
      current += ch;
      escaped = true;
      continue;
    }
    if (ch === "\"") {
      inQuotes = !inQuotes;
      current += ch;
      continue;
    }
    if (!inQuotes) {
      if (ch === "<") angleDepth += 1;
      else if (ch === ">" && angleDepth > 0) angleDepth -= 1;
      else if (ch === "," && angleDepth === 0) {
        const trimmed = current.trim();
        if (trimmed) parts.push(trimmed);
        current = "";
        continue;
      }
    }
    current += ch;
  }
  const tail = current.trim();
  if (tail) parts.push(tail);
  return parts;
}

function cleanDisplayName(rawName: string, email: string | null): string | null {
  let s = rawName.trim();
  while (s.length >= 2 && ((s.startsWith("\"") && s.endsWith("\"")) || (s.startsWith("'") && s.endsWith("'")))) {
    s = s.slice(1, -1).trim();
  }
  s = s.replace(/\\(["'\\])/g, "$1").replace(/\s+/g, " ").trim();
  if (!s) return null;
  if (email && s.toLowerCase() === email.toLowerCase()) return null;
  return s;
}

/** Parse a `From`, `To`, or `Cc` email header into `{ name, email, raw }` entries. */
export function parseAddresses(header: string | null | undefined): ParsedAddress[] {
  if (!header || !header.trim()) return [];
  return splitHeaderList(header).map((entry) => {
    const angle = entry.match(/^(.*?)<([^<>@\s]+@[^<>@\s]+)>\s*$/);
    if (angle) {
      const email = angle[2].trim();
      const name = cleanDisplayName(angle[1], email);
      return { name, email, raw: entry };
    }
    const bare = entry.replace(/^<|>$/g, "").trim();
    if (/^[^\s<>]+@[^\s<>]+$/.test(bare)) {
      return { name: null, email: bare, raw: entry };
    }
    return { name: cleanDisplayName(entry, null), email: null, raw: entry };
  });
}

export function formatAddressOne(addr: ParsedAddress): string {
  if (addr.name && addr.email) return `${addr.name} <${addr.email}>`;
  return addr.name ?? addr.email ?? addr.raw;
}

export function formatAddressCompact(addr: ParsedAddress): string {
  return addr.name ?? addr.email ?? addr.raw;
}

/** Summarize a sender header for compact card rows. */
export function summarizeSender(header: string | null | undefined): {
  label: string;
  email: string | null;
  full: string;
} | null {
  const list = parseAddresses(header);
  if (list.length === 0) return null;
  const first = list[0];
  const label = formatAddressCompact(first);
  const full = list.map(formatAddressOne).join(", ");
  return {
    label: list.length > 1 ? `${label} (+${list.length - 1})` : label,
    email: first.email,
    full,
  };
}

/** Summarize `To` + `Cc` recipients for compact card rows. */
export function summarizeRecipients(
  to: string | null | undefined,
  cc?: string | null | undefined,
): { label: string; full: string } | null {
  const toList = parseAddresses(to);
  const ccList = parseAddresses(cc);
  const all = [...toList, ...ccList];
  if (all.length === 0) return null;
  const first = formatAddressCompact(all[0]);
  const extra = all.length - 1;
  return {
    label: extra > 0 ? `${first} (+${extra})` : first,
    full: [
      toList.length ? `To: ${toList.map(formatAddressOne).join(", ")}` : "",
      ccList.length ? `Cc: ${ccList.map(formatAddressOne).join(", ")}` : "",
    ].filter(Boolean).join(" · "),
  };
}

const REPLY_PREFIX = /^(?:(?:re|fwd?|fw)\s*:\s*)+/i;

/** Subject without leading Re:/Fwd:/Fw: prefixes, preserving original casing. */
export function stripReplyPrefixes(subject: string | null | undefined): string {
  if (!subject) return "";
  return subject.trim().replace(REPLY_PREFIX, "").replace(/\s+/g, " ").trim();
}

/** Lowercased normalized subject key for grouping replies across mailboxes. */
export function normalizeSubjectKey(subject: string | null | undefined): string {
  return stripReplyPrefixes(subject).toLowerCase();
}

/** Determine unambiguous message direction ("in" | "out" | null). */
export function resolveDirection(
  t: Pick<TimelineItem, "direction" | "from" | "mailbox" | "mailboxes">,
): EmailDirection | null {
  if (t.direction === "in" || t.direction === "out") return t.direction;
  const senderEmails = parseAddresses(t.from)
    .map((a) => a.email?.toLowerCase())
    .filter((e): e is string => !!e);
  if (senderEmails.length > 0) {
    const boxes = new Set((t.mailboxes ?? [t.mailbox]).filter(Boolean).map((b) => b.toLowerCase()));
    if (senderEmails.some((e) => boxes.has(e))) return "out";
  }
  return null;
}
