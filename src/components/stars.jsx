import React from "react";
import Image from "next/image";

const StarsPage = () => {
  return (
    <section className="relative w-full overflow-hidden bg-slate-950 text-white">
      <Image
        src="/assetes/jobhero.jpg"
        alt="Nexora job platform background"
        fill
        className="object-cover object-center opacity-35"
        priority
      />

      <div className="relative z-10 bg-slate-950/70">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4">
              <p className="text-2xl font-extrabold text-emerald-400">12,500+</p>
              <p className="mt-1 text-xs text-slate-300">Active Jobs</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4">
              <p className="text-2xl font-extrabold text-emerald-400">1,850+</p>
              <p className="mt-1 text-xs text-slate-300">Companies</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4">
              <p className="text-2xl font-extrabold text-emerald-400">48,000+</p>
              <p className="mt-1 text-xs text-slate-300">Hired Candidates</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4">
              <p className="text-2xl font-extrabold text-emerald-400">72 hrs</p>
              <p className="mt-1 text-xs text-slate-300">Avg. Response</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StarsPage;