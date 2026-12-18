import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const MainLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Subtle top-right SaaS ambient tint */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)]" />

      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <Navbar onOpenMenu={() => setMobileMenuOpen(true)} />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200/70 bg-white/60 px-4 py-3 text-xs text-slate-400 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <span>StockWise Inventory Management</span>
            <span>Real-time stock &amp; sales workspace</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
