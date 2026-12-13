"use client";

import React from "react";
import {
  LayoutSideContentLeft,
  Bell,
  Envelope,
  Gear,
  House,
  Magnifier,
  Person,
} from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";

const DashboardSideber = () => {
  const navItems = [
    { icon: House, label: "Home" },
    { icon: Magnifier, label: "Search" },
    { icon: Bell, label: "Notifications" },
    { icon: Envelope, label: "Messages" },
    { icon: Person, label: "Profile" },
    { icon: Gear, label: "Settings" },
  ];

  const Sideber = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <button
          key={item.label}
          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-slate-800/80 hover:text-white"
          type="button"
        >
          <item.icon className="size-5 text-slate-400 transition-colors group-hover:text-white" />
          {item.label}
        </button>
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
            Sideber
          </Button>
          <Drawer.Backdrop>
            <Drawer.Content placement="left" className="bg-[#0b1021] text-slate-100">
              <Drawer.Dialog>
                <Drawer.CloseTrigger />
                <Drawer.Header>
                  <Drawer.Heading className="text-white">
                    Navigation
                  </Drawer.Heading>
                </Drawer.Header>
                <Drawer.Body>{Sideber}</Drawer.Body>
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>
      </div>
    </>
  );
};

export default DashboardSideber;