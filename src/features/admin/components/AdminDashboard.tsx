"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2 } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/features/catalog/api/mock-products";
import type { Product } from "@/features/catalog/types";
import {
  useSharedOrders,
  type OrderStatus,
} from "@/features/orders/store/orders-store";
import { OrderTrackerAndChat } from "@/features/orders/components/OrderTrackerAndChat";

type AdminTab = "products" | "post" | "orders";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [products, setProducts] = useState<Product[]>(CATALOG_PRODUCTS);
  const { orders, updateOrderStatus, sendMessage } = useSharedOrders();

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    discountPercent: "",
    category: "t-shirts",
    dressStyle: "casual" as Product["dressStyle"],
    imageUrl: "/images/products/one-life-front.png",
  });

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handlePostProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.title.trim() || !newProduct.price) return;

    const created: Product = {
      id: `prod-${Date.now()}`,
      slug: newProduct.title.toLowerCase().replace(/\s+/g, "-"),
      title: newProduct.title.trim(),
      price: Number(newProduct.price),
      discountPercent: newProduct.discountPercent
        ? Number(newProduct.discountPercent)
        : undefined,
      rating: 5.0,
      imageUrl: newProduct.imageUrl || "/images/products/one-life-front.png",
      category: newProduct.category,
      dressStyle: newProduct.dressStyle,
    };

    setProducts((prev) => [created, ...prev]);
    setNewProduct({
      title: "",
      price: "",
      discountPercent: "",
      category: "t-shirts",
      dressStyle: "casual",
      imageUrl: "/images/products/one-life-front.png",
    });
    setActiveTab("products");
  };

  const pendingCount = orders.filter(
    (o) => o.status === "Pending" || o.status === "Packing"
  ).length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-8">
      {/* Overview KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}` },
          { label: "Total Orders", value: orders.length },
          { label: "Active Products", value: products.length },
          { label: "Pending Shipments", value: pendingCount },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[20px] border border-black/10 bg-white p-5 space-y-1"
          >
            <p className="text-xs sm:text-sm text-black/60">{kpi.label}</p>
            <p className="text-2xl sm:text-3xl font-bold text-black tabular-nums">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-3">
        {[
          { key: "products" as const, label: "Manage Products" },
          { key: "post" as const, label: "Post New Product" },
          { key: "orders" as const, label: "Manage Orders" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              activeTab === tab.key
                ? "bg-black text-white"
                : "bg-surface-muted text-black/70 hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "products" && (
        <div className="rounded-[20px] border border-black/10 bg-white overflow-hidden">
          <div className="p-5 sm:p-6 flex items-center justify-between border-b border-black/10">
            <h2 className="text-lg sm:text-xl font-bold text-black">
              Posted Products ({products.length})
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab("post")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Post Product</span>
            </button>
          </div>

          <div className="divide-y divide-black/10">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-4 sm:px-6 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative w-14 h-14 rounded-xl bg-surface-card overflow-hidden shrink-0">
                    <Image
                      src={product.imageUrl}
                      alt={product.title}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-black truncate">
                      {product.title}
                    </p>
                    <p className="text-xs text-black/60 capitalize">
                      {product.category} &middot; {product.dressStyle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 shrink-0">
                  <span className="font-bold text-black tabular-nums">
                    ${product.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(product.id)}
                    aria-label={`Delete ${product.title}`}
                    className="p-2 text-accent-discount hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "post" && (
        <form
          onSubmit={handlePostProduct}
          className="rounded-[20px] border border-black/10 bg-white p-6 sm:p-8 space-y-5 max-w-2xl"
        >
          <h2 className="text-xl font-bold text-black">Post a New Product</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Product Title
              </label>
              <input
                type="text"
                required
                value={newProduct.title}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, title: e.target.value })
                }
                placeholder="e.g. Oversized Vintage Hoodie"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Price ($)
              </label>
              <input
                type="number"
                required
                min={1}
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                placeholder="180"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Discount % (Optional)
              </label>
              <input
                type="number"
                min={0}
                max={90}
                value={newProduct.discountPercent}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    discountPercent: e.target.value,
                  })
                }
                placeholder="20"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Category
              </label>
              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none bg-white"
              >
                <option value="t-shirts">T-shirts</option>
                <option value="shirts">Shirts</option>
                <option value="jeans">Jeans</option>
                <option value="shorts">Shorts</option>
                <option value="hoodie">Hoodie</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Dress Style
              </label>
              <select
                value={newProduct.dressStyle}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    dressStyle: e.target.value as Product["dressStyle"],
                  })
                }
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none bg-white"
              >
                <option value="casual">Casual</option>
                <option value="formal">Formal</option>
                <option value="party">Party</option>
                <option value="gym">Gym</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="px-8 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
          >
            Publish Product
          </button>
        </form>
      )}

      {activeTab === "orders" && (
        <div className="rounded-[20px] border border-black/10 bg-white overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-black/10">
            <h2 className="text-lg sm:text-xl font-bold text-black">
              Customer Orders ({orders.length})
            </h2>
          </div>

          <div className="divide-y divide-black/10">
            {orders.map((order) => (
              <div key={order.id} className="p-5 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-black">{order.id}</span>
                      <span className="text-sm text-black/70">
                        {order.customer}
                      </span>
                      <span className="text-xs text-black/45">
                        {order.date}
                      </span>
                    </div>
                    <p className="text-sm text-black/60">{order.items}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-bold text-black tabular-nums">
                      ${order.total}
                    </span>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(
                          order.id,
                          e.target.value as OrderStatus
                        )
                      }
                      aria-label={`Order ${order.id} status`}
                      className="rounded-full bg-surface-muted px-4 py-2 text-xs sm:text-sm font-medium text-black focus:outline-none cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Packing">Packing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <OrderTrackerAndChat
                  orderId={order.id}
                  status={order.status}
                  messages={order.messages}
                  viewerRole="SELLER"
                  onSendMessage={(id, text) => sendMessage(id, "SELLER", text)}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
