import { Suspense } from "react";
import Image from "next/image";
import domeImg from "@/assets/brand/dome.png";
import { redirect } from "next/navigation";
import { requireVerifiedUser } from "@/lib/auth/guard";
import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in · Client Directory · FilePino" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  // A signed-in account still on a temporary password can't sign in again until it sets one.
  const user = await requireVerifiedUser().catch(() => null);
  if (user?.mustChangePassword) {
    const { next } = await searchParams;
    redirect(next ? `/change-password?next=${encodeURIComponent(next)}` : "/change-password");
  }
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#DFF0F8] p-6 dark:bg-[#141313]">
      {/* Atmospheric Dome-Blue sky & subtle breathing cloud blooms */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#8CCCE8_0%,#CBE9F6_42%,#F2F8FC_78%,#FFFFFF_100%)] dark:bg-[linear-gradient(180deg,#14303D_0%,#192228_55%,#141313_100%)]" />
      <div aria-hidden className="fp-bg-breathe pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(24,142,194,0.28)_0%,transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(24,142,194,0.22)_0%,transparent_70%)]" />
      <div aria-hidden className="fp-bg-breathe-slow pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[620px] rounded-full bg-white/80 blur-3xl dark:bg-[#188EC2]/10" />
      <div aria-hidden className="fp-bg-breathe pointer-events-none absolute -right-24 -bottom-24 h-[420px] w-[620px] rounded-full bg-white/85 blur-3xl dark:bg-[#188EC2]/10" />

      {/* Subtle concentric orbital arc + slowly rotating outer ring behind the card */}
      <svg aria-hidden viewBox="0 0 800 800" fill="none" className="fp-orbit pointer-events-none absolute top-1/2 left-1/2 size-[680px] -translate-x-1/2 -translate-y-1/2 text-white/55 sm:size-[820px] dark:text-white/[0.06]">
        <circle cx="400" cy="400" r="290" stroke="currentColor" strokeWidth="1" />
        <g className="fp-orbit-spin">
          <circle cx="400" cy="400" r="375" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="400,62 414,88 386,88" fill="currentColor" opacity="0.55" />
        </g>
      </svg>

      {/* Top-left brand lockup */}
      <header className="fp-enter absolute top-6 left-6 z-10 flex items-center gap-2.5 sm:top-8 sm:left-8">
        <span className="flex size-8 items-center justify-center rounded-lg bg-white shadow-xs ring-1 ring-black/[0.06] dark:bg-[#242323] dark:ring-white/10">
          <Image src={domeImg} alt="" width={24} height={16} unoptimized priority />
        </span>
        <span className="text-sm font-semibold tracking-[-0.01em] text-(--fp-ink) dark:text-white">FilePino</span>
      </header>

      {/* Centered luminous card */}
      <section className="fp-enter-delay relative z-10 w-full max-w-[410px] rounded-3xl border border-white/85 bg-gradient-to-b from-[#E7F5FB] via-white to-white p-7 shadow-[0_24px_64px_-16px_rgba(14,106,150,0.22),0_4px_16px_rgba(31,30,30,0.06)] sm:p-9 dark:border-white/10 dark:from-[#1B303B] dark:via-[#242323] dark:to-[#242323] dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.6)]">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex size-12 items-center justify-center rounded-2xl border border-black/[0.05] bg-white shadow-[0_6px_20px_rgba(14,106,150,0.12),0_1px_3px_rgba(31,30,30,0.06)] dark:border-white/10 dark:bg-[#2E2D2D]">
            <Image src={domeImg} alt="FilePino" width={36} height={24} unoptimized priority />
          </div>
          <h1 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-foreground">Client Directory</h1>
          <p className="mt-1 text-xs font-medium text-muted-foreground">Sign in to continue</p>
        </div>
        <Suspense fallback={null}><LoginForm /></Suspense>
      </section>
    </main>
  );
}
