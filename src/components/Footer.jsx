import React from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Briefcase, Handset, Envelope, CircleQuestion } from "@gravity-ui/icons";

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <Briefcase className="size-4" />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                <span className="text-white">Nex</span>
                <span className="text-emerald-400">ora</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Bangladesh's modern career & recruitment platform connecting skilled talent with trusted employers.
            </p>
            <ul className="space-y-1.5 pt-1 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-emerald-400">
                  About Nexora
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald-400">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-400">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-sm font-bold uppercase tracking-wider text-white">
              Job Seekers
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/get-started" className="hover:text-emerald-400">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/browse-jobs" className="hover:text-emerald-400">
                  Browse All Jobs
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-emerald-400">
                  Top Companies
                </Link>
              </li>
              <li>
                <Link href="/career-guide" className="hover:text-emerald-400">
                  Career & Resume Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-emerald-400">
                  Job Seeker FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-sm font-bold uppercase tracking-wider text-white">
              Employers
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/get-started" className="hover:text-emerald-400">
                  Create Employer Account
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-emerald-400">
                  Products & Pricing
                </Link>
              </li>
              <li>
                <Link href="/signin" className="hover:text-emerald-400">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link href="/talent-search" className="hover:text-emerald-400">
                  CV Bank Access
                </Link>
              </li>
              <li>
                <Link href="/employer-faq" className="hover:text-emerald-400">
                  Employer FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Help & Support
            </h3>
            <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Handset className="size-4 text-emerald-400" />
                <span>Need any help? Call us:</span>
              </div>
              <p className="text-lg font-bold text-emerald-400">
                +880 9612-444888
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Envelope className="size-3.5 text-emerald-400" />
                <span>support@nexora.jobs</span>
              </div>
              <div className="pt-1">
                <Link href="/contact">
                  <Button
                    size="sm"
                    className="w-full bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    <CircleQuestion className="size-4" />
                    Contact Support
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Quick Meta Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Nexora Job Portal. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/browse-jobs" className="hover:text-emerald-400">
              Browse Jobs
            </Link>
            <span>•</span>
            <Link href="/companies" className="hover:text-emerald-400">
              Companies
            </Link>
            <span>•</span>
            <Link href="/pricing" className="hover:text-emerald-400">
              Pricing
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;