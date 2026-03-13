"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORY_ICONS: Record<string, string> = {
  Appetizers: "🥗",
  Mains: "🍽️",
  Drinks: "🥤",
  Desserts: "🍰",
};

function ThermalPrintText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-0">
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.03, duration: 0.15 }}
        >
          {line || " "}
        </motion.div>
      ))}
    </div>
  );
}

const MENU_ITEMS = [
  { id: "1", name: "Caesar Salad", price: 8.99, category: "Appetizers" },
  { id: "2", name: "Bruschetta", price: 6.50, category: "Appetizers" },
  { id: "3", name: "Grilled Salmon", price: 18.99, category: "Mains" },
  { id: "4", name: "Ribeye Steak", price: 24.99, category: "Mains" },
  { id: "5", name: "Margherita Pizza", price: 12.99, category: "Mains" },
  { id: "6", name: "Pasta Carbonara", price: 14.50, category: "Mains" },
  { id: "7", name: "Iced Tea", price: 2.99, category: "Drinks" },
  { id: "8", name: "Fresh Lemonade", price: 3.50, category: "Drinks" },
  { id: "9", name: "Espresso", price: 2.50, category: "Drinks" },
  { id: "10", name: "Tiramisu", price: 7.99, category: "Desserts" },
  { id: "11", name: "Chocolate Cake", price: 6.50, category: "Desserts" },
];

type OrderItem = { id: string; name: string; price: number; qty: number };

export function LiveProductDemo() {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [kitchenTicket, setKitchenTicket] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<string | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("Appetizers");
  const orderNumberRef = useRef(1001);

  const addItem = (item: (typeof MENU_ITEMS)[0]) => {
    const existing = orderItems.find((o) => o.id === item.id);
    if (existing) {
      setOrderItems(
        orderItems.map((o) =>
          o.id === item.id ? { ...o, qty: o.qty + 1 } : o
        )
      );
    } else {
      setOrderItems([...orderItems, { ...item, qty: 1 }]);
    }
    setLastAddedItem(item.name);
    setTimeout(() => setLastAddedItem(null), 400);
  };

  const removeItem = (id: string) => {
    const item = orderItems.find((o) => o.id === id);
    if (!item) return;
    if (item.qty > 1) {
      setOrderItems(
        orderItems.map((o) => (o.id === id ? { ...o, qty: o.qty - 1 } : o))
      );
    } else {
      setOrderItems(orderItems.filter((o) => o.id !== id));
    }
  };

  const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const sendToKitchen = () => {
    if (orderItems.length === 0) return;
    setIsPrinting(true);
    const ticket = generateKitchenTicket();
    setKitchenTicket(ticket);
    setTimeout(() => {
      setIsPrinting(false);
      setKitchenTicket(null);
    }, 3500);
  };

  const printTicket = () => {
    if (orderItems.length === 0) return;
    setIsPrinting(true);
    const ticket = generateReceipt();
    setReceipt(ticket);
    setTimeout(() => {
      setIsPrinting(false);
      setReceipt(null);
    }, 4000);
  };

  const orderNumber = orderNumberRef.current;

  const generateKitchenTicket = () => {
    const tableStr = selectedTable ? `Table ${selectedTable}` : "Takeout";
    const items = orderItems
      .map((i) => `  ${i.qty}x ${i.name}`)
      .join("\n");
    return `========================
      KITCHEN TICKET
========================
Order #${orderNumber}
${tableStr}
${new Date().toLocaleTimeString()}
------------------------
${items}
========================`;
  };

  const generateReceipt = () => {
    const tableStr = selectedTable ? `Table: ${selectedTable}` : "Takeout";
    const items = orderItems
      .map((i) => `${i.name} x${i.qty}    $${(i.price * i.qty).toFixed(2)}`)
      .join("\n");
    return `========================
      RESTAURANT POS
========================
Order #${orderNumber}
${tableStr}
${new Date().toLocaleString()}
------------------------
${items}
------------------------
SUBTOTAL:    $${total.toFixed(2)}
TAX:         $${(total * 0.08).toFixed(2)}
------------------------
TOTAL:       $${(total * 1.08).toFixed(2)}
========================
     Thank you!
========================`;
  };

  const clearOrder = () => {
    setOrderItems([]);
  };

  const completeOrder = () => {
    if (orderItems.length === 0) return;
    orderNumberRef.current += 1;
    setOrderItems([]);
    setSelectedTable(null);
  };

  const totalItems = orderItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <section id="live-demo" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Live Product <span className="gradient-text">Demo</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-4">
            Try it yourself — this is a real, interactive preview of the POS
            system
          </p>
          <p className="text-sm text-slate-500">
            Click through the workflow: Create Order → Add Items → Send to
            Kitchen → Print Ticket
          </p>
        </motion.div>

        {/* Problem / Solution */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="glass rounded-2xl p-6 border border-red-500/20">
            <h3 className="text-lg font-semibold text-red-400 mb-2 flex items-center gap-2">
              <span className="text-xl">⚠️</span> Problem
            </h3>
            <p className="text-slate-300">
              Restaurants lose time managing orders manually. Paper tickets get
              lost, kitchen communication breaks down, and order mistakes cost
              money and customer trust.
            </p>
          </div>
          <div className="glass rounded-2xl p-6 border border-green-500/20">
            <h3 className="text-lg font-semibold text-green-400 mb-2 flex items-center gap-2">
              <span className="text-xl">✓</span> Solution
            </h3>
            <p className="text-slate-300">
              This POS automates the workflow end-to-end. Orders flow instantly
              to the kitchen, thermal printers produce clear tickets, and table
              management keeps everything organized. Real product, real results.
            </p>
          </div>
        </motion.div>

        {/* Interactive POS Demo */}
        <motion.div
          className="glass rounded-3xl overflow-hidden border border-slate-700/50"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-slate-900/50 px-6 py-4 border-b border-slate-700/50 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-xl font-bold text-white">
                Restaurant POS System — Interactive Preview
              </h3>
              <p className="text-slate-500 text-sm">
                Bilbao POS • Order #{orderNumber}
              </p>
            </div>
            {totalItems > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/50"
              >
                <span className="text-blue-400 font-semibold">{totalItems}</span>
                <span className="text-slate-400 text-sm">items in order</span>
              </motion.div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-0 min-h-[520px]">
            {/* Table Management */}
            <div className="border-r border-slate-700/50 p-6 bg-slate-900/30">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Table Management
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <motion.button
                    key={num}
                    onClick={() => setSelectedTable(num)}
                    whileTap={{ scale: 0.95 }}
                    className={`cursor-hover aspect-square rounded-xl flex items-center justify-center font-bold text-lg transition-all relative ${
                      selectedTable === num
                        ? "bg-blue-500 text-white ring-2 ring-blue-400 shadow-lg shadow-blue-500/20"
                        : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 hover:text-white"
                    }`}
                  >
                    {num}
                    {selectedTable === num && orderItems.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-[10px] flex items-center justify-center text-white">
                        {totalItems}
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Selected: {selectedTable ? `Table ${selectedTable}` : "Takeout"}
              </p>
            </div>

            {/* Menu & Order */}
            <div className="p-6 flex flex-col">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Create Order • Add Items
              </h4>
              {/* Category tabs */}
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {["Appetizers", "Mains", "Drinks", "Desserts"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-hover px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      activeCategory === cat
                        ? "bg-blue-500/30 text-blue-400 border border-blue-500/50"
                        : "bg-slate-800/50 text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {CATEGORY_ICONS[cat]} {cat}
                  </button>
                ))}
              </div>
              <div className="flex-1 overflow-y-auto max-h-[280px]">
                <div className="flex flex-wrap gap-2">
                  {MENU_ITEMS.filter((m) => m.category === activeCategory).map(
                    (item) => (
                      <motion.button
                        key={item.id}
                        onClick={() => addItem(item)}
                        whileTap={{ scale: 0.92 }}
                        className={`cursor-hover px-3 py-2.5 rounded-lg border transition-all text-sm relative ${
                          lastAddedItem === item.name
                            ? "bg-green-500/20 border-green-500/50 text-green-400"
                            : "bg-slate-800/50 text-slate-300 hover:bg-blue-500/20 hover:text-blue-400 hover:border-blue-500/50 border-transparent"
                        }`}
                      >
                        {item.name}
                        <span className="text-slate-500 ml-1">${item.price}</span>
                        <AnimatePresence>
                          {lastAddedItem === item.name && (
                            <motion.span
                              initial={{ opacity: 0, y: 0, scale: 0.5 }}
                              animate={{ opacity: 1, y: -8, scale: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute -top-1 -right-1 text-green-400 text-xs font-bold"
                            >
                              +1
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    )
                  )}
                </div>
              </div>

              {/* Current Order */}
              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <h4 className="text-sm font-semibold text-slate-400 mb-2 flex items-center justify-between">
                  <span>Current Order</span>
                  {orderItems.length > 0 && (
                    <span className="text-blue-400 font-mono">
                      ${total.toFixed(2)}
                    </span>
                  )}
                </h4>
                <div className="max-h-28 overflow-y-auto space-y-1.5 text-sm">
                  {orderItems.length === 0 ? (
                    <p className="text-slate-500 italic py-2">Tap items above to add</p>
                  ) : (
                    orderItems.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex justify-between items-center py-1 px-2 rounded-lg bg-slate-800/30 hover:bg-slate-800/50"
                      >
                        <span className="text-slate-300">
                          {item.qty}x {item.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-blue-400 font-mono text-xs">
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="cursor-hover w-6 h-6 rounded flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:text-red-300 text-sm font-bold transition-colors"
                          >
                            −
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-l border-slate-700/50 p-6 bg-slate-900/30 flex flex-col justify-between">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Actions
              </h4>
              <div className="space-y-3">
                <motion.button
                  onClick={clearOrder}
                  disabled={orderItems.length === 0}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-hover w-full py-3 px-4 rounded-xl bg-slate-700/50 text-slate-400 hover:bg-slate-600/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
                >
                  Clear Order
                </motion.button>
                <motion.button
                  onClick={sendToKitchen}
                  disabled={orderItems.length === 0 || isPrinting}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-hover w-full py-3 px-4 rounded-xl bg-blue-500/20 border border-blue-500/50 text-blue-400 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  {isPrinting ? (
                    <>
                      <span className="animate-pulse">⏳</span> Sending...
                    </>
                  ) : (
                    <>
                      <span>🍳</span> Send to Kitchen
                    </>
                  )}
                </motion.button>
                <motion.button
                  onClick={printTicket}
                  disabled={orderItems.length === 0 || isPrinting}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-hover w-full py-3 px-4 rounded-xl bg-orange-500/20 border border-orange-500/50 text-orange-400 hover:bg-orange-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  {isPrinting ? (
                    <>
                      <span className="animate-pulse">🖨️</span> Printing...
                    </>
                  ) : (
                    <>
                      <span>🖨️</span> Print Receipt
                    </>
                  )}
                </motion.button>
                <motion.button
                  onClick={completeOrder}
                  disabled={orderItems.length === 0 || isPrinting}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-hover w-full py-3 px-4 rounded-xl bg-green-500/20 border border-green-500/50 text-green-400 hover:bg-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  ✓ Complete Order
                </motion.button>
              </div>
              <p className="text-xs text-slate-500 mt-6">
                Simulated demo. In production, thermal printers output instantly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Kitchen Ticket / Receipt Animation */}
        <AnimatePresence>
          {(kitchenTicket || receipt) && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setKitchenTicket(null);
                setReceipt(null);
              }}
            >
              <motion.div
                className="glass rounded-2xl p-8 max-w-md w-full"
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    {kitchenTicket ? (
                      <>🍳 Kitchen Ticket — Sent</>
                    ) : (
                      <>🖨️ Customer Receipt — Printed</>
                    )}
                  </h4>
                  <button
                    onClick={() => {
                      setKitchenTicket(null);
                      setReceipt(null);
                    }}
                    className="cursor-hover w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-700/50 hover:text-white transition-colors"
                  >
                    ×
                  </button>
                </div>
                <div className="bg-slate-950 rounded-xl p-6 font-mono text-sm text-slate-300 whitespace-pre-wrap border border-slate-700 overflow-hidden">
                  <ThermalPrintText text={kitchenTicket || receipt || ""} />
                </div>
                <p className="text-slate-500 text-xs mt-4">
                  {kitchenTicket
                    ? "In production: thermal printer outputs to kitchen instantly."
                    : "In production: thermal printer outputs receipt for customer."}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-400 mb-4">
            This is a real product. Want the full system for your restaurant?
          </p>
          <a
            href="#contact"
            className="cursor-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium hover:from-orange-600 hover:to-orange-700 transition-all"
          >
            Get in Touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
