import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex  text-white">

      {/* Mobile sidebar overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-[#141414] lg:hidden z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Main Content */}
      <div className="flex-1 p-2 sm:px-16 lg:ml-64 transition-all duration-300">


        <Topbar setOpen={setOpen} />

        {/* Page Content */}
        <div className="mt-6 ">{children}</div>
        {/* Topbar */}
      </div>
    </div>
  );
}
