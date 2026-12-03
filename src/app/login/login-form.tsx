"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApiError, request } from "@/lib/api/http";
import type { AuthResponse } from "@/lib/api-types";
import type { RouteKey } from "@/lib/routes";
import { homeFor, routeFor } from "@/lib/access";

// The pages under src/app/(app); anything else (auth pages, API paths, typos) falls back to home instead of a 404.
const APP_PAGES = /^\/(?:clients|probity|needs-company|inquiries|suppliers|dept-emails|import|accounts)\/?$/;

/** Only same-origin app pages the account's role can open are followed; auth pages, API paths and anything unknown go to its home. */
export function safeNext(v: string | null, routes: RouteKey[]) {
  const home = homeFor(routes);
  if (!v || !v.startsWith("/") || /[\\\u0000-\u001f\u007f]/.test(v)) return home;
  try {
    const url = new URL(v, window.location.origin);
    if (url.origin !== window.location.origin || !APP_PAGES.test(url.pathname)) return home;
    const need = routeFor(url.pathname);
    return need && routes.includes(need) ? url.href : home;
  } catch { return home; }
}

export function LoginForm() {
  const requested = useSearchParams().get("next");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [show, setShow] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const { item } = await request<AuthResponse>("/api/auth/login", { json: { email, password } });
      try { new BroadcastChannel("directory-session").postMessage("in"); } catch { /* unsupported */ }
      window.location.href = item.mustChangePassword ? `/change-password${requested ? `?next=${encodeURIComponent(requested)}` : ""}` : safeNext(requested, item.routes);
    } catch (err) {
      setError(err instanceof ApiError && err.status === 429 ? "Too many attempts. Wait 15 minutes, then try again."
        : err instanceof ApiError && err.status === 401 ? "Email or password is wrong."
        : err instanceof Error ? err.message : "Could not sign in.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5" noValidate>
      <div className="group/field relative transition-transform duration-200 focus-within:-translate-y-px">
        <label htmlFor="email" className="sr-only">Email</label>
        <input id="email" type="email" autoComplete="username" autoFocus required value={email} placeholder="Email"
          className="peer h-11 w-full rounded-xl border border-transparent bg-black/[0.045] pr-3.5 pl-10 text-sm text-foreground transition-all duration-200 outline-none placeholder:text-(--fp-ink-subtle) hover:bg-black/[0.06] focus:border-primary/40 focus:bg-white focus:shadow-[0_4px_14px_rgba(14,106,150,0.08)] focus:ring-3 focus:ring-primary/15 aria-invalid:border-destructive/60 aria-invalid:bg-(--fp-red-50)/40 aria-invalid:ring-3 aria-invalid:ring-destructive/15 dark:bg-white/[0.07] dark:hover:bg-white/[0.09] dark:focus:bg-[#1A1919]"
          onChange={(e) => setEmail(e.target.value)} aria-invalid={!!error || undefined} />
        <Mail aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-(--fp-ink-subtle) transition-all duration-200 peer-focus:scale-110 peer-focus:text-primary" />
      </div>
      <div className="group/field relative transition-transform duration-200 focus-within:-translate-y-px">
        <label htmlFor="password" className="sr-only">Password</label>
        <input id="password" type={show ? "text" : "password"} autoComplete="current-password" required value={password} placeholder="Password"
          className="peer h-11 w-full rounded-xl border border-transparent bg-black/[0.045] pr-11 pl-10 text-sm text-foreground transition-all duration-200 outline-none placeholder:text-(--fp-ink-subtle) hover:bg-black/[0.06] focus:border-primary/40 focus:bg-white focus:shadow-[0_4px_14px_rgba(14,106,150,0.08)] focus:ring-3 focus:ring-primary/15 aria-invalid:border-destructive/60 aria-invalid:bg-(--fp-red-50)/40 aria-invalid:ring-3 aria-invalid:ring-destructive/15 dark:bg-white/[0.07] dark:hover:bg-white/[0.09] dark:focus:bg-[#1A1919]"
          onChange={(e) => setPassword(e.target.value)} aria-invalid={!!error || undefined} />
        <Lock aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-(--fp-ink-subtle) transition-all duration-200 peer-focus:scale-110 peer-focus:text-primary" />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
          className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground outline-none transition-all duration-150 hover:bg-black/[0.05] hover:text-foreground active:scale-90 focus-visible:ring-2 focus-visible:ring-ring/30 dark:hover:bg-white/[0.08]">
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && (
        <p role="alert" className="fp-fade-in flex items-start gap-2 rounded-xl bg-(--fp-red-50) px-3.5 py-2.5 text-xs font-medium text-destructive">
          <CircleAlert className="mt-px size-3.5 shrink-0" />{error}
        </p>
      )}
      <Button type="submit" size="lg"
        className="mt-2 h-11 w-full rounded-xl bg-gradient-to-b from-[#2E2D2D] to-[#1F1E1E] font-medium text-white shadow-[0_6px_16px_rgba(31,30,30,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-px hover:from-[#3D3C3C] hover:to-[#242323] hover:shadow-[0_8px_20px_rgba(31,30,30,0.26),inset_0_1px_0_rgba(255,255,255,0.14)] active:translate-y-0 dark:from-[#5AB3E0] dark:to-[#188EC2] dark:text-[#141313] dark:hover:from-[#8CCBEB] dark:hover:to-[#5AB3E0]"
        disabled={pending || !email || !password}>
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
