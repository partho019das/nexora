"use client";

import StateCard from "./Statcard";


export default function DashboardStats({ stats = [] }) {
  if (!stats.length) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ">
      {stats.map((item, index) => (
        <StateCard
          key={item.id ?? item.title ?? index}
          title={item.title}
          value={item.value}
          className={item.className}
        />
      ))}
    </div>
  );
}