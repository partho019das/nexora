
"use client";

import React from "react";
import Link from "next/link";

import {
  LayoutSideContentLeft,
  Envelope,
  Gear,
  House,
  Magnifier,
  Person,
  Briefcase,
} from "@gravity-ui/icons";

import { Button, Drawer } from "@heroui/react";

const DashboardSideber = () => {

  const navItems = [
    {
      icon: House,
      label: "Home",
      href: "/dashboard/recruiter",
    },
    {
      icon: Briefcase,
      label: "Jobs",
      href: "/dashboard/recruiter/jobs",
    },
    {
      icon: Magnifier,
      label: "Create a Job",
      href: "/dashboard/recruiter/jobs/new",
    },
    {
      icon: Envelope,
      label: "Messages",
      href: "/dashboard/recruiter/messages",
    },
    {
      icon: Person,
      label: "Company Profile",
      href: "/dashboard/recruiter/company",
    },
    {
      icon: Gear,
      label: "Settings",
      href: "/dashboard/recruiter/settings",
    },
  ];

  const Sideber = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-slate-800/80 hover:text-white"
        >
          <item.icon className="size-5 text-slate-400 transition-colors group-hover:text-white" />
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <aside className="hidden w-64 border-r border-slate-800/80 p-4 text-slate-200 lg:block">
        {Sideber}
      </aside>

      <div>
        <Drawer>
          <Button
            className="text-slate-200 lg:hidden"
            variant="secondary"
          >
            <LayoutSideContentLeft className="text-slate-300" />
            Sidebar
          </Button>

          <Drawer.Backdrop>
            <Drawer.Content
              placement="left"
              className="bg-[#0b1021] text-slate-100"
            >
              <Drawer.Dialog>
                <Drawer.CloseTrigger />

                <Drawer.Header>
                  <Drawer.Heading className="text-white">
                    Navigation
                  </Drawer.Heading>
                </Drawer.Header>

                <Drawer.Body>
                  {Sideber}
                </Drawer.Body>
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>
      </div>
    </>
  );
};

export default DashboardSideber;
