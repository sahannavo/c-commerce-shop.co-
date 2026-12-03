"use client";

import { useEffect, useState } from "react";

export type OrderStatus =
  | "Pending"
  | "Packing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface OrderMessage {
  id: string;
  sender: "CUSTOMER" | "SELLER";
  text: string;
  timestamp: string;
}

export interface SharedOrder {
  id: string;
  customer: string;
  items: string;
  total: number;
  date: string;
  status: OrderStatus;
  messages: OrderMessage[];
}

const INITIAL_ORDERS: SharedOrder[] = [
  {
    id: "ORD-1045",
    customer: "Samantha D.",
    items: "One Life Graphic T-shirt (Large, Olive)",
    total: 260,
    date: "Dec 03, 2026",
    status: "Packing",
    messages: [
      {
        id: "m-1",
        sender: "SELLER",
        text: "Hi Samantha! Your order is currently being packed and will ship today.",
        timestamp: "10:15 AM",
      },
    ],
  },
  {
    id: "ORD-1044",
    customer: "Alex M.",
    items: "Skinny Fit Jeans (Large, Blue), Checkered Shirt (Medium)",
    total: 420,
    date: "Dec 02, 2026",
    status: "Shipped",
    messages: [
      {
        id: "m-2",
        sender: "CUSTOMER",
        text: "Please leave the package at the front desk.",
        timestamp: "Yesterday",
      },
      {
        id: "m-3",
        sender: "SELLER",
        text: "Noted! Added delivery instructions for the courier.",
        timestamp: "Yesterday",
      },
    ],
  },
  {
    id: "ORD-1042",
    customer: "Liam K.",
    items: "Vertical Striped Shirt (Large)",
    total: 212,
    date: "Nov 29, 2026",
    status: "Delivered",
    messages: [],
  },
];

const STORAGE_KEY = "shopco_orders_v1";
const SYNC_EVENT = "shopco_orders_updated";

function loadOrders(): SharedOrder[] {
  if (typeof window === "undefined") return INITIAL_ORDERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SharedOrder[]) : INITIAL_ORDERS;
  } catch {
    return INITIAL_ORDERS;
  }
}

function saveOrders(orders: SharedOrder[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  window.dispatchEvent(new Event(SYNC_EVENT));
}

export function useSharedOrders() {
  const [orders, setOrders] = useState<SharedOrder[]>(INITIAL_ORDERS);

  useEffect(() => {
    setOrders(loadOrders());
    const onSync = () => setOrders(loadOrders());
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onSync);
    };
  }, []);

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    const next = loadOrders().map((o) =>
      o.id === id ? { ...o, status } : o
    );
    saveOrders(next);
    setOrders(next);
  };

  const sendMessage = (
    orderId: string,
    sender: "CUSTOMER" | "SELLER",
    text: string
  ) => {
    if (!text.trim()) return;
    const msg: OrderMessage = {
      id: `msg-${Date.now()}`,
      sender,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    const next = loadOrders().map((o) =>
      o.id === orderId ? { ...o, messages: [...o.messages, msg] } : o
    );
    saveOrders(next);
    setOrders(next);
  };

  return { orders, updateOrderStatus, sendMessage };
}
