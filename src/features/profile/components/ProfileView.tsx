"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Package, User } from "lucide-react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { useSharedOrders } from "@/features/orders/store/orders-store";
import { OrderTrackerAndChat } from "@/features/orders/components/OrderTrackerAndChat";

type UserRole = "CUSTOMER" | "SELLER";
type ProfileTab = "profile" | "orders";

export function ProfileView() {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("CUSTOMER");
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
  const [saved, setSaved] = useState(false);
  const [loadingUser, setLoadingUser] = useState(true);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const { orders, sendMessage } = useSharedOrders();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          setRole(data.user.role);
          setForm({
            name: data.user.name ?? "",
            email: data.user.email ?? "",
            phone: data.user.phone ?? "",
            address: data.user.address ?? "",
          });
        }
      })
      .finally(() => setLoadingUser(false));
  }, []);

  const handleLogout = async () => {
    setConfirmSignOut(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  const initials = form.name
    ? form.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "SC";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        phone: form.phone,
        address: form.address,
      }),
    });
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left Sidebar */}
      <aside className="lg:col-span-4 rounded-[20px] border border-black/10 bg-white p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center font-display text-xl">
            {initials}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-black truncate">
              {loadingUser ? "Loading..." : form.name || "Guest User"}
            </h2>
            <p className="text-sm text-black/60 truncate">{form.email}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-surface-muted text-xs font-medium text-black">
              {role === "SELLER" ? "Seller Account" : "Customer"}
            </span>
          </div>
        </div>

        <nav className="space-y-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "profile"
                ? "bg-black text-white"
                : "text-black/70 hover:bg-surface-muted hover:text-black"
            }`}
          >
            <User className="w-4 h-4" />
            <span>My Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "orders"
                ? "bg-black text-white"
                : "text-black/70 hover:bg-surface-muted hover:text-black"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{role === "SELLER" ? "Manage Orders" : "My Orders"}</span>
          </button>

          {role === "SELLER" && (
            <Link
              href="/admin"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium border border-black/15 text-black hover:bg-black hover:text-white transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Seller Admin Panel</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setConfirmSignOut(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-accent-discount hover:bg-accent-discount/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </nav>
      </aside>

      {/* Right Content */}
      <div className="lg:col-span-8 rounded-[20px] border border-black/10 bg-white p-6 sm:p-8">
        {activeTab === "profile" ? (
          <form onSubmit={handleSave} className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-black">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Shipping Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
              >
                Save Changes
              </button>
              {saved && (
                <span className="text-sm text-accent-verified font-medium">
                  Profile updated!
                </span>
              )}
            </div>
          </form>
        ) : (
          <div className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-black">
              Order History
            </h2>

            <div className="divide-y divide-black/10">
              {orders.map((order) => (
                <div key={order.id} className="py-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-bold text-black">{order.id}</span>
                        <span className="text-xs text-black/50">
                          {order.date}
                        </span>
                      </div>
                      <p className="text-sm text-black/60">{order.items}</p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="px-3 py-1 rounded-full bg-surface-muted text-xs font-medium text-black">
                        {order.status}
                      </span>
                      <span className="font-bold text-black tabular-nums">
                        ${order.total}
                      </span>
                    </div>
                  </div>

                  <OrderTrackerAndChat
                    orderId={order.id}
                    status={order.status}
                    messages={order.messages}
                    viewerRole={role}
                    onSendMessage={(id, text) =>
                      sendMessage(id, role, text)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <ConfirmModal
        open={confirmSignOut}
        title="Sign Out"
        description="Are you sure you want to sign out of your account?"
        confirmLabel="Sign Out"
        onConfirm={handleLogout}
        onCancel={() => setConfirmSignOut(false)}
      />
    </div>
  );
}
