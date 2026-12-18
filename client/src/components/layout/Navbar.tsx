import { LogOut, Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  onOpenMenu?: () => void;
}

const Navbar = ({ onOpenMenu }: NavbarProps) => {
  const { user, logout } = useAuth();

  const userName = user?.name || "User";
  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md md:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-xs transition hover:bg-slate-50 md:hidden"
          aria-label="Open menu"
        >
          <Menu size={19} />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <h2 className="truncate text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
              Inventory Management
            </h2>
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200/80 lg:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
          <p className="hidden truncate text-xs text-slate-500 sm:block">
            Manage stock, suppliers, purchases, and daily sales
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-slate-50/80 py-1 pl-1.5 pr-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white shadow-xs">
            {initials || "U"}
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="text-xs font-semibold text-slate-800">{userName}</p>
            <p className="text-[11px] capitalize text-slate-500">
              {user?.role?.replace("_", " ") || "Staff"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:text-sm"
          title="Logout"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
