import { Suspense } from "react";
import Image from "next/image";
import domeImg from "@/assets/brand/dome.png";
import { redirect } from "next/navigation";
import { requireVerifiedUser } from "@/lib/auth/guard";
import { LoginForm, LoginThemeToggle } from "./login-form";

export const metadata = { title: "Sign in · Client Directory · FilePino" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  // A signed-in account still on a temporary password can't sign in again until it sets one.
  const user = await requireVerifiedUser().catch(() => null);
  if (user?.mustChangePassword) {
    const { next } = await searchParams;
    redirect(next ? `/change-password?next=${encodeURIComponent(next)}` : "/change-password");
  }
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-6">
      {/* Soft pulsing FilePino tricolor light blooms (Dome Blue, Dome Red, Dome Yellow) */}
      <div aria-hidden className="fp-bg-breathe pointer-events-none absolute top-[18%] left-[38%] h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(24,142,194,0.34)_0%,transparent_66%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(24,142,194,0.38)_0%,transparent_66%)]" />
      <div aria-hidden className="fp-bg-breathe-slow pointer-events-none absolute top-[62%] left-[32%] h-[380px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(214,41,45,0.22)_0%,transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(214,41,45,0.28)_0%,transparent_68%)]" />
      <div aria-hidden className="fp-bg-breathe-warm pointer-events-none absolute top-[54%] left-[66%] h-[400px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,212,49,0.28)_0%,transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(251,212,49,0.22)_0%,transparent_68%)]" />

      {/* Architectural structural guide lines */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-[min(100%-3rem,420px)] -translate-x-1/2 border-x border-border/80" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-[170px] bg-border/60" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px translate-y-[170px] bg-border/60" />

      {/* Top minimal bar */}
      <header className="fp-enter absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 sm:px-8 sm:py-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-card shadow-(--fp-shadow-1)">
            <Image src={domeImg} alt="" width={24} height={16} unoptimized priority />
          </span>
          <span className="text-sm font-semibold tracking-[-0.01em] text-foreground">FilePino</span>
        </div>
        <LoginThemeToggle />
      </header>

      {/* Architectural CRM gate */}
      <div className="fp-enter-delay relative z-10 w-full max-w-[420px]">
        {/* Corner registration ticks */}
        <span aria-hidden className="pointer-events-none absolute -top-2.5 -left-2.5 font-mono text-[11px] leading-none text-(--fp-ink-subtle)/70 select-none">+</span>
        <span aria-hidden className="pointer-events-none absolute -top-2.5 -right-2.5 font-mono text-[11px] leading-none text-(--fp-ink-subtle)/70 select-none">+</span>
        <span aria-hidden className="pointer-events-none absolute -bottom-2.5 -left-2.5 font-mono text-[11px] leading-none text-(--fp-ink-subtle)/70 select-none">+</span>
        <span aria-hidden className="pointer-events-none absolute -right-2.5 -bottom-2.5 font-mono text-[11px] leading-none text-(--fp-ink-subtle)/70 select-none">+</span>

        <section className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(31,30,30,0.04),0_20px_48px_-20px_rgba(31,30,30,0.14)] dark:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)]">
          <div className="border-b border-(--fp-line-soft) px-6 pt-5 pb-4 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-primary">
                FilePino
              </span>
              {/* Subtle FilePino tricolor facet bar */}
              <span aria-hidden className="flex items-center gap-[2px]">
                <i className="fp-shard-1 h-1 w-2.5 rounded-[1px] bg-(--fp-red)" />
                <i className="fp-shard-2 h-1 w-2.5 rounded-[1px] bg-(--fp-sky)" />
                <i className="fp-shard-3 h-1 w-2.5 rounded-[1px] bg-(--fp-yellow)" />
              </span>
            </div>
            <h1 className="mt-2 font-heading text-[1.625rem] leading-tight font-semibold tracking-[-0.03em] text-foreground">
              Client Directory
            </h1>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              Welcome back. Sign in to access your client workspace.
            </p>
          </div>

          <div className="p-6 sm:p-7">
            <Suspense fallback={null}><LoginForm /></Suspense>
          </div>
        </section>
      </div>
    </main>
  );
}
