import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Truck,
  ShoppingCart,
  Receipt,
  AlertTriangle,
  ArrowUpRight,
  IndianRupee,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { getDashboardStats } from "../../services/dashboardService";
import PageHeader from "../../components/common/PageHeader";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const DashboardPage = () => {
  const [stats, setStats] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats()
      .then((response) => setStats(response.data || response))
      .catch(() => setError("Unable to load dashboard information."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const summary = stats.statistics || stats;

  const totalProducts = summary.totalProducts ?? 0;
  const totalSuppliers = summary.totalSuppliers ?? 0;
  const totalPurchases = summary.totalPurchases ?? 0;
  const totalSales = summary.totalSales ?? 0;
  const inventoryValuation =
    summary.inventoryValuation ??
    summary.stockValue ??
    summary.stockValuation ??
    0;
  const lowStockCount =
    summary.lowStockProducts ??
    summary.lowStockCount ??
    stats.lowStock?.length ??
    0;

  const currency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value || 0);

  const metricCards = [
    {
      title: "Total Products",
      value: totalProducts,
      subtitle: "Active catalog items",
      icon: Package,
      to: "/products",
      iconBg: "bg-blue-50 text-blue-600",
      borderHover: "hover:border-blue-200",
    },
    {
      title: "Total Suppliers",
      value: totalSuppliers,
      subtitle: "Connected vendors",
      icon: Truck,
      to: "/suppliers",
      iconBg: "bg-emerald-50 text-emerald-600",
      borderHover: "hover:border-emerald-200",
    },
    {
      title: "Total Purchases",
      value: totalPurchases,
      subtitle: "Stock-in orders",
      icon: ShoppingCart,
      to: "/purchases",
      iconBg: "bg-violet-50 text-violet-600",
      borderHover: "hover:border-violet-200",
    },
    {
      title: "Total Sales",
      value: totalSales,
      subtitle: "Completed orders",
      icon: Receipt,
      to: "/sales",
      iconBg: "bg-amber-50 text-amber-600",
      borderHover: "hover:border-amber-200",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header with Quick Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Dashboard"
          description="Monitor your stock health, valuation, and daily operations."
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
          <Link
            to="/sales"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Record Sale
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className={`group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${card.borderHover}`}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-slate-500" />
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {card.title}
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Main Highlights Row */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Hero Valuation Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 text-white shadow-md lg:col-span-2">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-500/20 blur-2xl" />
          <div className="relative flex h-full flex-col justify-between gap-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-200">
                  <IndianRupee className="h-3.5 w-3.5" />
                  Live Valuation
                </span>
                <h2 className="mt-4 text-sm font-medium text-slate-300">
                  Total Inventory Value
                </h2>
                <p className="mt-1 text-4xl font-bold tracking-tight text-white">
                  {currency(inventoryValuation)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <p className="text-xs text-slate-300">
                Calculated automatically from your available stock across{" "}
                <span className="font-semibold text-white">
                  {totalProducts} products
                </span>
                .
              </p>
              <Link
                to="/analytics"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-300 transition hover:text-white"
              >
                View Analytics
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Low Stock Alert Card */}
        <div
          className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
            lowStockCount > 0
              ? "border-amber-200/80 bg-amber-50/40"
              : "border-emerald-200/80 bg-emerald-50/40"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  lowStockCount > 0
                    ? "bg-amber-100 text-amber-600"
                    : "bg-emerald-100 text-emerald-600"
                }`}
              >
                {lowStockCount > 0 ? (
                  <AlertTriangle className="h-5 w-5" />
                ) : (
                  <CheckCircle2 className="h-5 w-5" />
                )}
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  lowStockCount > 0
                    ? "bg-amber-100 text-amber-800"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {lowStockCount > 0 ? "Action Needed" : "Healthy"}
              </span>
            </div>

            <h2 className="mt-4 text-sm font-medium text-slate-600">
              Low Stock Alerts
            </h2>
            <p
              className={`mt-1 text-4xl font-bold tracking-tight ${
                lowStockCount > 0 ? "text-amber-600" : "text-emerald-600"
              }`}
            >
              {lowStockCount}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              {lowStockCount > 0
                ? "Some items are running low and may need restocking soon."
                : "All products are well stocked and ready for sales."}
            </p>
          </div>

          <Link
            to="/products"
            className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              lowStockCount > 0
                ? "bg-amber-600 text-white hover:bg-amber-700"
                : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {lowStockCount > 0 ? "Restock Items" : "View Inventory"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
