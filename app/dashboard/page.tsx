import Dashboard from "@/app/components/Dashboard";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import SignOutButton from "@/app/components/SignOutButton";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f5f4] dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 transition-colors duration-200">
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200/60 dark:border-neutral-800/60 transition-colors">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 min-h-16 flex flex-wrap items-center justify-between gap-3 py-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-[#0075de] flex items-center justify-center text-white font-bold text-sm shadow-sm select-none">
              C
            </div>
            <div>
              <span className="block font-bold tracking-tight text-neutral-900 dark:text-zinc-50 select-none">
                Certify
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0075de]">
                Dashboard
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {session.user?.name || "User"}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {session.user?.email}
              </p>
            </div>
            <Link
              href="/dashboard/profile"
              className="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              Profile
            </Link>
            <SignOutButton className="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <Dashboard />
      </main>

      <footer className="w-full bg-[#f6f5f4] dark:bg-neutral-950 border-t border-neutral-200/50 dark:border-neutral-800/50 transition-colors">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400 dark:text-neutral-600">
          <span>&copy; {new Date().getFullYear()} Certify Studio. Built with Next.js 16 &amp; Tailwind v4.</span>
          <div className="flex gap-4">
            <span>Authenticated User</span>
            <span>&bull;</span>
            <span>Client-side local data</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
