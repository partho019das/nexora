"use client";

import React from "react";
import { useSession } from "@/lib/auth-client";
import DashboardStats from "../Dasboardstat";


const recruiterStatsData = [
  {
    id: "total-jobs-post",
    title: "Total Jobs Post",
    value: 0,
    className: "",
  },
  {
    id: "total-application",
    title: "Total Application",
    value: 0,
    className: "",
  },
  {
    id: "active-jobs",
    title: "Active Jobs",
    value: 0,
    className: "",
  },
  {
    id: "jobs-close",
    title: "Jobs Close",
    value: 0,
    className: "",
  },
];

const recruiterDashboardPage = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  const user = session?.user;

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="text-center">
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Welcome back{user?.name ? `, ${user.name}` : ""}
        </h1>
      </div>

      <section className="mt-6">
        <DashboardStats stats={recruiterStatsData} />
      </section>
    </div>
  );
};

export default recruiterDashboardPage;