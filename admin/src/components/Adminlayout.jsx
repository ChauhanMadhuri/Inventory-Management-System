
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#181818]">
      <Sidebar />

      <main className="flex-1 min-w-0 bg-[#181818]">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
