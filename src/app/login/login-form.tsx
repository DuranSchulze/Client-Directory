"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CircleAlert, Eye, EyeOff, Loader2, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApiError, request } from "@/lib/api/http";
import type { AuthResponse } from "@/lib/api-types";
import type { RouteKey } from "@/lib/routes";
import { homeFor, routeFor } from "@/lib/access";
import { toggleTheme, useTheme } from "@/lib/theme";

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

export function LoginThemeToggle() {
  const theme = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="flex size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-(--fp-shadow-1) outline-none transition-colors hover:bg-lift hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/30"
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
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
    <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
      <div className="group/field flex flex-col gap-1.5 transition-transform duration-200 focus-within:-translate-y-px">
        <label htmlFor="email" className="text-xs font-medium text-foreground transition-colors duration-200 group-focus-within/field:text-primary">
          Email
        </label>
        <input id="email" type="email" autoComplete="username" autoFocus required value={email} placeholder="name@filepino.com"
          className="h-10 w-full rounded-lg border border-input bg-field px-3 text-sm text-foreground shadow-(--fp-shadow-1) transition-all duration-200 outline-none placeholder:text-(--fp-ink-subtle) hover:border-foreground/25 focus:border-primary focus:bg-card focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_14%,transparent)] aria-invalid:border-destructive aria-invalid:shadow-[0_0_0_3px_color-mix(in_srgb,var(--destructive)_14%,transparent)]"
          onChange={(e) => setEmail(e.target.value)} aria-invalid={!!error || undefined} />
      </div>
      <div className="group/field flex flex-col gap-1.5 transition-transform duration-200 focus-within:-translate-y-px">
        <label htmlFor="password" className="text-xs font-medium text-foreground transition-colors duration-200 group-focus-within/field:text-primary">
          Password
        </label>
        <div className="relative">
          <input id="password" type={show ? "text" : "password"} autoComplete="current-password" required value={password} placeholder="Enter password"
            className="h-10 w-full rounded-lg border border-input bg-field pr-10 pl-3 text-sm text-foreground shadow-(--fp-shadow-1) transition-all duration-200 outline-none placeholder:text-(--fp-ink-subtle) hover:border-foreground/25 focus:border-primary focus:bg-card focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_14%,transparent)] aria-invalid:border-destructive aria-invalid:shadow-[0_0_0_3px_color-mix(in_srgb,var(--destructive)_14%,transparent)]"
            onChange={(e) => setPassword(e.target.value)} aria-invalid={!!error || undefined} />
          <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
            className="absolute top-1/2 right-1 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-all duration-150 hover:bg-lift hover:text-foreground active:scale-90 focus-visible:ring-2 focus-visible:ring-ring/30">
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="fp-fade-in flex items-start gap-2 rounded-lg bg-(--fp-red-50) px-3 py-2.5 text-xs font-medium text-destructive">
          <CircleAlert className="mt-px size-3.5 shrink-0" />{error}
        </p>
      )}
      <Button type="submit" size="lg"
        className="group/btn mt-2 h-10 w-full justify-between rounded-lg px-4 font-medium"
        disabled={pending || !email || !password}>
        <span>{pending ? "Signing in…" : "Sign in"}</span>
        {pending
          ? <Loader2 aria-hidden className="size-4 animate-spin" />
          : <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />}
      </Button>
    </form>
  );
}
