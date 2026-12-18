import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Truck,
  ShoppingCart,
  Receipt,
  ChartNoAxesCombined,
  Boxes,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const links = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Suppliers", path: "/suppliers", icon: Truck },
  { name: "Purchases", path: "/purchases", icon: ShoppingCart },
  { name: "Sales", path: "/sales", icon: Receipt },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
];

const Sidebar = ({ isOpen = false, onClose }: SidebarProps) => {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs md:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950 text-white transition-transform duration-200 ease-out md:sticky md:top-0 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-900/40">
              <Boxes size={20} className="text-white" />
            </div>
            <div className="leading-tight">
              <h1 className="text-base font-bold tracking-tight text-white">
                StockWise
              </h1>
              <p className="text-[11px] font-medium text-slate-400">
                Inventory Suite
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          <div className="space-y-1">
            {links.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-900/50"
                      : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span>{name}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Bottom Workspace Card */}
        <div className="border-t border-slate-800/80 p-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <p className="text-xs font-semibold text-slate-200">
                System Online
              </p>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">
              Real-time stock sync active
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
