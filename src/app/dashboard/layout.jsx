import React from "react";
import DashboardSideber from "./Dashboard";

const DashbordLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-[#070b18] text-slate-100">
      <DashboardSideber />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
};

export default DashbordLayout;