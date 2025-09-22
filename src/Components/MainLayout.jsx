import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <div className="bg-gray-100 min-h-screen pt-5">
        <Outlet></Outlet>
      </div>
      <Footer />
    </>
  );
}
