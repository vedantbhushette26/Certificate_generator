"use client";

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AlertTriangle, ShieldCheck, ArrowLeft, Calendar, Building, Award, User } from 'lucide-react';
import ThemeToggle from '../../components/ThemeToggle';
import type { Certificate } from '@/types/certificate';

const STORAGE_KEY = 'certify.local.data.v1';

export default function VerifyPage() {
  const params = useParams<{ id: string }>();
  const id = useMemo(() => params?.id ?? '', [params]);

  const cert = useMemo(() => {
    if (!id || typeof window === 'undefined') {
      return null;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw) as { certificates?: Certificate[] };
      const certificates = Array.isArray(parsed.certificates) ? parsed.certificates : [];
      return certificates.find((item) => item.id === id) ?? null;
    } catch (error) {
      console.error('Failed to load verification data from local workspace.', error);
      return null;
    }
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f5f4] dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 transition-colors duration-200">
      
      {/* Basic Navigation Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200/60 dark:border-neutral-800/60">
        <div className="max-w-[1000px] mx-auto px-4 h-14 flex items-center justify-between">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-zinc-100 text-xs font-semibold"
          >
            <ArrowLeft size={14} /> Back to Dashboard
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded font-mono font-bold tracking-wider">
              SECURE VERIFY
            </span>
          </div>
        </div>
      </header>

      {/* Main Validation Content */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-[550px] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 md:p-8 shadow-md flex flex-col gap-6">
          
          {cert ? (
            /* CASE 1: Certificate Found (SUCCESS) */
            <>
              <div className="flex flex-col items-center text-center gap-3 border-b border-neutral-150 dark:border-neutral-800/80 pb-6">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 flex items-center justify-center shadow-sm">
                  <ShieldCheck size={36} />
                </div>
                <h1 className="text-xl font-bold text-neutral-900 dark:text-zinc-50 tracking-tight leading-none mt-1">
                  Certificate Verified
                </h1>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                  Official Authentic Credential
                </p>
                <div className="mt-2 text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-950 px-3 py-1 rounded border border-neutral-200/40 dark:border-neutral-800/40">
                  ID: {cert.id}
                </div>
              </div>

              {/* Verified Certificate Metadata */}
              <div className="flex flex-col gap-4 text-sm bg-neutral-50/50 dark:bg-neutral-950/20 p-4 rounded-lg border border-neutral-150 dark:border-neutral-800/50">
                
                {/* Recipient */}
                <div className="flex gap-3">
                  <User className="text-neutral-400 mt-0.5 flex-shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Recipient Name</span>
                    <span className="text-neutral-900 dark:text-zinc-50 font-bold text-base mt-0.5">{cert.recipientName}</span>
                  </div>
                </div>

                {/* Event / Rank */}
                <div className="flex gap-3 border-t border-neutral-100 dark:border-neutral-800/60 pt-3">
                  <Award className="text-neutral-400 mt-0.5 flex-shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Event / Honors</span>
                    <span className="text-neutral-900 dark:text-zinc-50 font-semibold mt-0.5">
                      {cert.eventName}
                      {cert.rank && <span className="ml-2 px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase">{cert.rank}</span>}
                    </span>
                  </div>
                </div>

                {/* Organization */}
                <div className="flex gap-3 border-t border-neutral-100 dark:border-neutral-800/60 pt-3">
                  <Building className="text-neutral-400 mt-0.5 flex-shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Issuing Institution</span>
                    <span className="text-neutral-950 dark:text-neutral-200 font-semibold mt-0.5">{cert.organizationName}</span>
                  </div>
                </div>

                {/* Issue Date */}
                <div className="flex gap-3 border-t border-neutral-100 dark:border-neutral-800/60 pt-3">
                  <Calendar className="text-neutral-400 mt-0.5 flex-shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Issue Date</span>
                    <span className="text-neutral-900 dark:text-zinc-50 font-semibold mt-0.5">
                      {new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                  </div>
                </div>

              </div>

              {/* Verification Context */}
              <div className="text-xs text-neutral-400 dark:text-neutral-500 text-center px-4 leading-relaxed bg-emerald-500/5 dark:bg-emerald-500/10 p-3.5 rounded border border-emerald-500/10 dark:border-emerald-500/20">
                This credential is available in the local browser workspace of this device. Share exported files for distribution, and verify IDs on the same device profile.
              </div>
            </>
          ) : (
            /* CASE 2: Certificate Not Found (FAIL) */
            <>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-red-500/10 dark:bg-red-500/20 text-red-500 flex items-center justify-center shadow-sm">
                  <AlertTriangle size={36} />
                </div>
                <h1 className="text-xl font-bold text-neutral-900 dark:text-zinc-50 tracking-tight mt-1">
                  Verification Failed
                </h1>
                <p className="text-xs text-red-600 dark:text-red-400 font-semibold uppercase tracking-wider">
                  Invalid Credential
                </p>
                <div className="mt-2 text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-950 px-3 py-1 rounded border border-neutral-200/40 dark:border-neutral-800/40">
                  Requested ID: {id}
                </div>
              </div>

              <div className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed bg-red-500/5 p-4 rounded-lg border border-red-500/10 text-center">
                The certificate ID could not be found in this browser workspace. It may have been deleted or created on a different machine/profile.
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <Link
                  href="/"
                  className="w-full text-center py-2.5 rounded-full bg-[#0075de] hover:bg-[#005bab] text-white text-xs font-semibold shadow-sm transition-all"
                >
                  Return to Home
                </Link>
              </div>
            </>
          )}

        </div>
      </main>

      <footer className="py-6 text-center text-[10px] text-neutral-400 dark:text-neutral-600 border-t border-neutral-200/30 dark:border-neutral-800/30">
        Local Verification Mode &bull; No server database.
      </footer>
    </div>
  );
}
