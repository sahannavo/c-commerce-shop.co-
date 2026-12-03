"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import type { Product } from "@/features/catalog/types";
import {
  useSharedOrders,
  type OrderStatus,
  type SharedOrder,
} from "@/features/orders/store/orders-store";
import { OrderTrackerAndChat } from "@/features/orders/components/OrderTrackerAndChat";
import { ConfirmModal } from "@/components/ui/ConfirmModal";

type AdminTab = "products" | "post" | "orders";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [products, setProducts] = useState<Product[]>([]);
  const { orders, updateOrderStatus, sendMessage } = useSharedOrders();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.content) {
          setProducts(data.content);
        }
      })
      .catch(() => {});
  }, []);

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    discountPercent: "",
    category: "t-shirts",
    dressStyle: "casual" as Product["dressStyle"],
    imageUrl: "/images/products/one-life-front.png",
  });

  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [pendingStatusChange, setPendingStatusChange] = useState<{
    orderId: string;
    status: OrderStatus;
  } | null>(null);
  const [openStatusOrderId, setOpenStatusOrderId] = useState<string | null>(
    null
  );
  const [confirmSeed, setConfirmSeed] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [selectedOrderDetails, setSelectedOrderDetails] =
    useState<SharedOrder | null>(null);

  const handleSeedProducts = async () => {
    setConfirmSeed(false);
    setSeeding(true);
    const demoProducts = [
      { title: "Gradient Graphic T-shirt", price: 145, discountPercent: 0, category: "t-shirts", dressStyle: "casual", imageUrl: "/images/products/gradient-graphic-t-shirt.png" },
      { title: "Polo with Tipping Details", price: 180, discountPercent: 0, category: "shirts", dressStyle: "casual", imageUrl: "/images/products/polo-with-tipping-details.png" },
      { title: "Black Striped T-shirt", price: 120, discountPercent: 30, category: "t-shirts", dressStyle: "casual", imageUrl: "/images/products/black-striped-t-shirt.png" },
      { title: "Skinny Fit Jeans", price: 240, discountPercent: 20, category: "jeans", dressStyle: "casual", imageUrl: "/images/products/skinny-fit-jeans.png" },
      { title: "Checkered Shirt", price: 180, discountPercent: 0, category: "shirts", dressStyle: "casual", imageUrl: "/images/products/checkered-shirt.png" },
      { title: "Sleeve Striped T-shirt", price: 130, discountPercent: 30, category: "t-shirts", dressStyle: "casual", imageUrl: "/images/products/sleeve-striped-t-shirt.png" },
      { title: "Vertical Striped Shirt", price: 212, discountPercent: 20, category: "shirts", dressStyle: "formal", imageUrl: "/images/products/vertical-striped-shirt.png" },
      { title: "Courage Graphic T-shirt", price: 145, discountPercent: 0, category: "t-shirts", dressStyle: "casual", imageUrl: "/images/products/courage-graphic-t-shirt.png" },
      { title: "Loose Fit Bermuda Shorts", price: 80, discountPercent: 0, category: "shorts", dressStyle: "casual", imageUrl: "/images/products/loose-fit-bermuda-shorts.png" },
    ];
    try {
      const created: Product[] = [];
      for (const item of demoProducts) {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });
        if (res.ok) {
          created.push((await res.json()) as Product);
        }
      }
      if (created.length > 0) {
        setProducts((prev) => [...created, ...prev]);
      }
    } finally {
      setSeeding(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const target = products.find((p) => p.id === id);
    setPendingDeleteId(null);
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (target?.imageUrl?.startsWith("/images/uploads/")) {
        await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: target.imageUrl }),
        }).catch(() => {});
      }
    }
  };

  const handlePostProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.title.trim() || !newProduct.price) return;

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newProduct.title.trim(),
        price: Number(newProduct.price),
        discountPercent: newProduct.discountPercent
          ? Number(newProduct.discountPercent)
          : null,
        category: newProduct.category,
        dressStyle: newProduct.dressStyle,
        imageUrl: newProduct.imageUrl,
      }),
    });

    if (res.ok) {
      const created = (await res.json()) as Product;
      setProducts((prev) => [created, ...prev]);
      setNewProduct({
        title: "",
        price: "",
        discountPercent: "",
        category: "t-shirts",
        dressStyle: "casual",
        imageUrl: "",
      });
      setActiveTab("products");
    }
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
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={seeding}
                onClick={() => setConfirmSeed(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 text-black text-xs sm:text-sm font-medium hover:bg-black/5 transition-colors cursor-pointer disabled:opacity-50"
              >
                {seeding ? "Seeding..." : "Seed Demo Products"}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("post")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Post Product</span>
              </button>
            </div>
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
                    onClick={() => setPendingDeleteId(product.id)}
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

            <div className="sm:col-span-2 space-y-3">
              <label className="block text-sm font-medium text-black">
                Product Image
              </label>

              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={async (e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (!file) return;
                  const formData = new FormData();
                  formData.append("file", file);
                  const res = await fetch("/api/upload", {
                    method: "POST",
                    body: formData,
                  });
                  if (res.ok) {
                    const data = await res.json();
                    if (data.url) {
                      setNewProduct((prev) => ({ ...prev, imageUrl: data.url }));
                    }
                  }
                }}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-black/20 bg-black/[0.02] px-4 py-6 text-center cursor-pointer hover:border-black/40 hover:bg-black/[0.04] transition-colors"
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const formData = new FormData();
                    formData.append("file", file);
                    const res = await fetch("/api/upload", {
                      method: "POST",
                      body: formData,
                    });
                    if (res.ok) {
                      const data = await res.json();
                      if (data.url) {
                        setNewProduct((prev) => ({ ...prev, imageUrl: data.url }));
                      }
                    }
                  }}
                />
                {newProduct.imageUrl ? (
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-black/15 shrink-0">
                      <Image
                        src={newProduct.imageUrl}
                        alt="Selected product"
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-black">
                        Click or drag &amp; drop to upload a new image
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-black/60">
                    Click or drag &amp; drop an image file here
                  </p>
                )}
              </label>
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
                    {(order.phone || order.address) && (
                      <p className="text-xs text-black/55">
                        {order.phone && <span>Phone: {order.phone}</span>}
                        {order.phone && order.address && <span> &middot; </span>}
                        {order.address && <span>Address: {order.address}</span>}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderDetails(order)}
                      className="rounded-full border border-black/15 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-black hover:bg-black/5 transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    <span className="font-bold text-black tabular-nums">
                      ${order.total}
                    </span>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenStatusOrderId((prev) =>
                            prev === order.id ? null : order.id
                          )
                        }
                        onBlur={() =>
                          setTimeout(() => setOpenStatusOrderId(null), 150)
                        }
                        aria-label={`Order ${order.id} status`}
                        aria-expanded={openStatusOrderId === order.id}
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-surface-muted px-4 py-1.5 text-xs sm:text-sm font-medium text-black hover:border-black/40 transition-colors cursor-pointer"
                      >
                        <span>{order.status}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-black transition-transform ${
                            openStatusOrderId === order.id ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {openStatusOrderId === order.id && (
                        <div className="absolute right-0 mt-2 w-40 rounded-2xl border border-black/10 bg-white p-1.5 shadow-lg z-30">
                          {(
                            [
                              "Pending",
                              "Packing",
                              "Shipped",
                              "Delivered",
                              "Cancelled",
                            ] as OrderStatus[]
                          ).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setOpenStatusOrderId(null);
                                if (st !== order.status) {
                                  setPendingStatusChange({
                                    orderId: order.id,
                                    status: st,
                                  });
                                }
                              }}
                              className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer ${
                                order.status === st
                                  ? "bg-black text-white font-medium"
                                  : st === "Cancelled"
                                  ? "text-red-600 hover:bg-red-50"
                                  : "text-black/75 hover:bg-black/5 hover:text-black"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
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
      <ConfirmModal
        open={pendingDeleteId !== null}
        title="Delete Product"
        description={`Are you sure you want to delete "${
          products.find((p) => p.id === pendingDeleteId)?.title ?? "this product"
        }"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (pendingDeleteId) handleDeleteProduct(pendingDeleteId);
        }}
        onCancel={() => setPendingDeleteId(null)}
      />

      <ConfirmModal
        open={pendingStatusChange !== null}
        title="Update Order Status"
        description={`Are you sure you want to change order ${
          pendingStatusChange?.orderId ?? ""
        } status to "${pendingStatusChange?.status ?? ""}"?`}
        confirmLabel="Update Status"
        destructive={pendingStatusChange?.status === "Cancelled"}
        onConfirm={() => {
          if (pendingStatusChange) {
            updateOrderStatus(
              pendingStatusChange.orderId,
              pendingStatusChange.status
            );
            setPendingStatusChange(null);
          }
        }}
        onCancel={() => setPendingStatusChange(null)}
      />
      <ConfirmModal
        open={confirmSeed}
        title="Seed Demo Products"
        description="Do you want to add 9 sample products to your store?"
        confirmLabel="Seed Products"
        destructive={false}
        onConfirm={handleSeedProducts}
        onCancel={() => setConfirmSeed(false)}
      />

      {selectedOrderDetails && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
          onClick={() => setSelectedOrderDetails(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-black/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-black">
                Order {selectedOrderDetails.id}
              </h3>
              <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-black">
                {selectedOrderDetails.status}
              </span>
            </div>

            <div className="space-y-2.5 text-sm border-t border-b border-black/10 py-4">
              <div className="flex justify-between gap-4">
                <span className="text-black/55">Customer</span>
                <span className="font-medium text-black text-right">
                  {selectedOrderDetails.customer}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-black/55">Phone</span>
                <span className="font-medium text-black text-right">
                  {selectedOrderDetails.phone || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-black/55">Address</span>
                <span className="font-medium text-black text-right max-w-[240px]">
                  {selectedOrderDetails.address || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-black/55">Date</span>
                <span className="font-medium text-black text-right">
                  {selectedOrderDetails.date}
                </span>
              </div>
              <div className="pt-1">
                <span className="text-black/55 block mb-1">Items</span>
                <p className="font-medium text-black">
                  {selectedOrderDetails.items}
                </p>
              </div>
              <div className="flex justify-between gap-4 pt-1">
                <span className="text-black/55">Total</span>
                <span className="font-bold text-black tabular-nums">
                  ${selectedOrderDetails.total}
                </span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedOrderDetails(null)}
                className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
