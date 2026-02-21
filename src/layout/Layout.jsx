import React from "react";
import Sidebar from "../layout/Sidebar.jsx";
import Header from "../layout/Header.jsx";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex h-screen bg-[#F9FAFC]">
      <div className="hidden md:flex">
      <Sidebar />
     </div>
      <div className="flex flex-col flex-1">
        <Header />

        {/* <main className="flex-1 p-4 md:p-8 overflow-y-auto hide-scrollbar">
          <Outlet />
        </main> */}
      </div>
    </div>
  );
};


export default Layout;

