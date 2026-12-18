import { useEffect, useState, type FormEvent } from "react";
import {
  getProducts,
  createProduct,
  deleteProduct,
} from "../../services/productService";
import { useAuth } from "../../context/AuthContext";
import PageHeader from "../../components/common/PageHeader";

interface ProductItem {
  _id: string;
  name: string;
  category?: string;
  costPrice?: number;
  sellingPrice?: number;
  price?: number;
  stock?: number;
  quantity?: number;
  isActive?: boolean;
}

const ProductsPage = () => {
  const { user } = useAuth();
  const canManageProducts =
    user?.role === "admin" || user?.role === "inventory_manager";
  const canDeleteProducts = user?.role === "admin";

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [stock, setStock] = useState("");

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      const list = res.products || res.data || (Array.isArray(res) ? res : []);
      setProducts(list);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not load products.");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleNumericChange = (
    value: string,
    setter: (val: string) => void
  ) => {
    // Allows only digits and optional decimal point for clean typing
    if (/^\d*\.?\d*$/.test(value)) {
      setter(value);
    }
  };

  const handleIntegerChange = (
    value: string,
    setter: (val: string) => void
  ) => {
    // Allows only whole numbers for stock count
    if (/^\d*$/.test(value)) {
      setter(value);
    }
  };

  const handleCreateProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!canManageProducts) return;

    setError("");
    setSubmitting(true);
    try {
      // Auto-generates a silent SKU in the background in case the backend requires it
      const autoSku = `SW-${Date.now().toString().slice(-6)}`;

      await createProduct({
        name: name.trim(),
        SKU: autoSku,
        category: category.trim(),
        costPrice: Number(costPrice || 0),
        price: Number(sellingPrice || 0),
        stock: Number(stock || 0),
        minStock: 0,
      });

      setName("");
      setCategory("");
      setCostPrice("");
      setSellingPrice("");
      setStock("");
      setShowForm(false);
      await loadProducts();
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not create product.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!canDeleteProducts) return;

    setError("");
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not delete product.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Products"
          description="Manage your catalog, pricing, and live inventory levels."
        />

        {canManageProducts && (
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-150 ${
              showForm
                ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md"
            }`}
          >
            {showForm ? "Cancel" : "+ Add Product"}
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Add Product Form Card */}
      {canManageProducts && showForm && (
        <form
          onSubmit={handleCreateProduct}
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-900">
              Add New Product
            </h2>
            <p className="text-xs text-slate-500">
              Enter the product details and opening stock quantity below.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Product Name
              </label>
              <input
                required
                placeholder="e.g. Wireless Mouse"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Category
              </label>
              <input
                placeholder="e.g. Accessories"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Cost Price (₹)
              </label>
              <input
                required
                type="text"
                inputMode="decimal"
                placeholder="0"
                value={costPrice}
                onChange={(e) =>
                  handleNumericChange(e.target.value, setCostPrice)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Selling Price (₹)
              </label>
              <input
                required
                type="text"
                inputMode="decimal"
                placeholder="0"
                value={sellingPrice}
                onChange={(e) =>
                  handleNumericChange(e.target.value, setSellingPrice)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Opening Stock
              </label>
              <input
                required
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={stock}
                onChange={(e) => handleIntegerChange(e.target.value, setStock)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-emerald-600 px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      )}

      {/* Products Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Cost Price</th>
                <th className="px-6 py-4">Selling Price</th>
                <th className="px-6 py-4">Stock</th>
                {canDeleteProducts && (
                  <th className="px-6 py-4 text-right">Action</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product) => {
                const displayPrice = product.sellingPrice ?? product.price ?? 0;
                const displayStock = product.stock ?? product.quantity ?? 0;

                const stockBadgeStyle =
                  displayStock === 0
                    ? "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200"
                    : displayStock <= 5
                    ? "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
                    : "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200";

                return (
                  <tr
                    key={product._id}
                    className="transition-colors duration-150 hover:bg-slate-50/80"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-4">
                      {product.category ? (
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {product.category}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      ₹{product.costPrice ?? 0}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      ₹{displayPrice}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${stockBadgeStyle}`}
                      >
                        {displayStock} in stock
                      </span>
                    </td>
                    {canDeleteProducts && (
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product._id)}
                          className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
              {products.length === 0 && (
                <tr>
                  <td
                    colSpan={canDeleteProducts ? 6 : 5}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    No products found. Click{" "}
                    <span className="font-semibold text-slate-700">
                      + Add Product
                    </span>{" "}
                    to add your first item.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
