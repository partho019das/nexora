"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { Briefcase } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import { div } from "framer-motion/client";

const NavberPage = () => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/auth/signin");
          router.refresh();
        },
      },
    });
  };

  return (
    <header className="w-full border-b border-slate-800 bg-slate-950 text-slate-200">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        {/* Two-Color Nexora Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
            <Briefcase className="size-4" />
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-white">Nex</span>
            <span className="text-emerald-400">ora</span>
          </span>
        </Link>

        {/* Links */}
        <div className="order-3 flex w-full justify-center gap-6 border-t border-slate-800 pt-2.5 text-sm font-medium text-slate-300 sm:order-2 sm:w-auto sm:border-none sm:pt-0">
          <Link href="/browse-jobs" className="transition-colors hover:text-emerald-400">
            Browse Jobs
          </Link>
          <Link href="/companies" className="transition-colors hover:text-emerald-400">
            Companies
          </Link>
          <Link href="/pricing" className="transition-colors hover:text-emerald-400">
            Pricing
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="order-2 flex items-center gap-2.5 sm:order-3">
          {user ? (
            <div className="flex items-center gap-3">
              <h1 className="text-sm font-medium text-slate-200">
                Hi {user.name || user.email}
              </h1>
              <Button
                type="button"
                size="sm"
                onClick={handleSignOut}
                className="border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
              >
                Sign Out
              </Button>
            </div>
          ) : ( 
            <>
            <Link href="/auth/signin">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
              >
                Sign In
              </Button>
            </Link>
              <Link href="/auth/signup">
            <Button
              size="sm"
              className="bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Get Started
            </Button>
          </Link>
          </>
          )}


        </div>
      </nav>
    </header>
  );
};

export default NavberPage;