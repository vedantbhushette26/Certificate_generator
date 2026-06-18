import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { findUserByEmail } from "@/lib/users";
import SignOutButton from "@/app/components/SignOutButton";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  const user = session.user?.email ? findUserByEmail(session.user.email) : null;

  return (
    <div className="min-h-screen bg-[#f6f5f4] dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 transition-colors duration-200">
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
                User Profile
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              Back to Dashboard
            </Link>
            <SignOutButton className="px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors" />
          </div>
        </div>
      </header>

      <main className="max-w-[800px] mx-auto px-4 md:px-8 py-12">
        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/60 dark:border-neutral-800/60 shadow-sm overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-[#0075de] to-blue-600 px-8 py-12">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl font-bold border-4 border-white/30">
                {session.user?.name?.charAt(0)?.toUpperCase() || session.user?.email?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <div className="text-white">
                <h1 className="text-2xl font-bold">{session.user?.name || "User"}</h1>
                <p className="text-blue-100 mt-1">{session.user?.email}</p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="p-8">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
              Account Information
            </h2>

            <div className="space-y-6">
              {/* User ID */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                <div className="flex items-center gap-3 min-w-[140px]">
                  <svg className="w-5 h-5 text-neutral-500 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                  </svg>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">User ID</span>
                </div>
                <span className="font-mono text-sm text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-lg">
                  {session.user?.id || "N/A"}
                </span>
              </div>

              {/* Full Name */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                <div className="flex items-center gap-3 min-w-[140px]">
                  <svg className="w-5 h-5 text-neutral-500 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Full Name</span>
                </div>
                <span className="text-sm text-neutral-900 dark:text-neutral-100">
                  {session.user?.name || "Not set"}
                </span>
              </div>

              {/* Email */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                <div className="flex items-center gap-3 min-w-[140px]">
                  <svg className="w-5 h-5 text-neutral-500 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Email</span>
                </div>
                <span className="text-sm text-neutral-900 dark:text-neutral-100">
                  {session.user?.email}
                </span>
              </div>

              {/* Account Type */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                <div className="flex items-center gap-3 min-w-[140px]">
                  <svg className="w-5 h-5 text-neutral-500 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Account Type</span>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                  {user ? "Credentials" : "Google OAuth"}
                </span>
              </div>

              {/* Member Since */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                <div className="flex items-center gap-3 min-w-[140px]">
                  <svg className="w-5 h-5 text-neutral-500 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Member Since</span>
                </div>
                <span className="text-sm text-neutral-900 dark:text-neutral-100">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }) : "N/A"}
                </span>
              </div>

              {/* Profile Picture */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                <div className="flex items-center gap-3 min-w-[140px]">
                  <svg className="w-5 h-5 text-neutral-500 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Profile Picture</span>
                </div>
                {session.user?.image ? (
                  <div
                    className="w-12 h-12 rounded-full border-2 border-neutral-200 dark:border-neutral-700 bg-cover bg-center"
                    style={{ backgroundImage: `url(${session.user.image})` }}
                  />
                ) : (
                  <span className="text-sm text-neutral-500 dark:text-neutral-400 italic">
                    No profile picture
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/dashboard"
                  className="flex-1 px-6 py-3 text-center text-sm font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                >
                  Back to Dashboard
                </Link>
                <SignOutButton className="flex-1 px-6 py-3 text-center text-sm font-medium bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
