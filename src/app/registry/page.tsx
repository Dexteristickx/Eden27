"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, CheckCircle2, Utensils, Sofa, Sparkles, Zap, ArrowDown } from "lucide-react";
import BankTransferCard from "@/components/BankTransferCard";

type RegistryCategory =
  | "All"
  | "Kitchen & Dining"
  | "Living Room"
  | "Cleaning & Laundry"
  | "Electronics & Appliances";

interface RegistryItem {
  name: string;
  qty: number;
  price: string;
  category: Exclude<RegistryCategory, "All">;
}

const registryItems: RegistryItem[] = [
  // Kitchen & Dining (12)
  { name: "Dinner set", qty: 1, price: "₦60,000", category: "Kitchen & Dining" },
  { name: "Cutlery set (Golden and silver)", qty: 1, price: "₦20,000", category: "Kitchen & Dining" },
  { name: "Cooking pots", qty: 1, price: "₦50,000", category: "Kitchen & Dining" },
  { name: "Frying pans", qty: 1, price: "₦18,000", category: "Kitchen & Dining" },
  { name: "Ceramic cookware", qty: 1, price: "₦60,000", category: "Kitchen & Dining" },
  { name: "Air fryer", qty: 1, price: "₦90,000", category: "Kitchen & Dining" },
  { name: "Microwave with oven", qty: 1, price: "₦100,000", category: "Kitchen & Dining" },
  { name: "Toaster / sandwich maker", qty: 1, price: "₦25,000", category: "Kitchen & Dining" },
  { name: "Electric cooker / hot plate", qty: 1, price: "₦35,000", category: "Kitchen & Dining" },
  { name: "Dish rack", qty: 1, price: "₦20,000", category: "Kitchen & Dining" },
  { name: "Drinking glasses", qty: 1, price: "₦12,000", category: "Kitchen & Dining" },
  { name: "Flask / thermos", qty: 1, price: "₦15,000", category: "Kitchen & Dining" },

  // Living Room (3)
  { name: "Curtains", qty: 1, price: "₦45,000", category: "Living Room" },
  { name: "Center Rug", qty: 1, price: "₦60,000", category: "Living Room" },
  { name: "Television", qty: 1, price: "₦250,000", category: "Living Room" },

  // Cleaning & Laundry (3)
  { name: "Iron", qty: 1, price: "₦30,000", category: "Cleaning & Laundry" },
  { name: "Ironing board", qty: 1, price: "₦25,000", category: "Cleaning & Laundry" },
  { name: "Washing machine", qty: 1, price: "₦200,000", category: "Cleaning & Laundry" },

  // Electronics & Appliances (4)
  { name: "Refrigerator / freezer", qty: 1, price: "₦150,000", category: "Electronics & Appliances" },
  { name: "Standing fan (DC & AC)", qty: 1, price: "₦70,000", category: "Electronics & Appliances" },
  { name: "Solar and inverter", qty: 1, price: "₦1,500,000", category: "Electronics & Appliances" },
  { name: "Blender", qty: 1, price: "₦55,000", category: "Electronics & Appliances" },
];

const categories: RegistryCategory[] = [
  "All",
  "Kitchen & Dining",
  "Living Room",
  "Cleaning & Laundry",
  "Electronics & Appliances",
];

function getCategoryIcon(category: RegistryItem["category"]) {
  switch (category) {
    case "Kitchen & Dining":
      return <Utensils className="w-4 h-4 text-primary" />;
    case "Living Room":
      return <Sofa className="w-4 h-4 text-primary" />;
    case "Cleaning & Laundry":
      return <Sparkles className="w-4 h-4 text-primary" />;
    case "Electronics & Appliances":
      return <Zap className="w-4 h-4 text-primary" />;
  }
}

export default function Registry() {
  const [selectedCategory, setSelectedCategory] = useState<RegistryCategory>("All");

  const visibleItems =
    selectedCategory === "All"
      ? registryItems
      : registryItems.filter((item) => item.category === selectedCategory);

  const scrollToAccounts = () => {
    const el = document.getElementById("cash-gift-accounts");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-5xl mx-auto text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <Gift className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
            Wedding Home Registry
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Your love, presence, and prayers are the greatest gifts we could ever ask for. If you would like to bless our new home, here is our curated wishlist of items and estimated values.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-md"
                  : "bg-white/70 text-foreground/75 hover:bg-white border border-foreground/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Registry Items Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14 text-left"
        >
          {visibleItems.map((item) => (
            <div
              key={item.name}
              className="glass-card rounded-2xl p-5 border border-foreground/10 hover:border-primary/40 transition-all flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-sans font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {getCategoryIcon(item.category)}
                    {item.category}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                  {item.name}
                </h3>
                <p className="text-xs text-foreground/60">
                  Quantity Needed: {item.qty}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-foreground/10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-foreground/50 block">
                    Est. Price
                  </span>
                  <span className="text-lg font-serif font-bold text-primary">
                    {item.price}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={scrollToAccounts}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-full bg-foreground/5 hover:bg-primary hover:text-white text-foreground transition-colors cursor-pointer"
                >
                  <span>Gift Item</span>
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Cash Gift / Bank Transfer Card */}
        <div id="cash-gift-accounts" className="max-w-3xl mx-auto">
          <BankTransferCard
            accounts={[
              {
                label: "Naira Account",
                bankName: "Guaranty Trust Bank (GTBank)",
                accountName: "Ololade & Oluwadunsin Wedding",
                accountNumber: "0123456789",
                currency: "NGN",
                flag: "🇳🇬",
                note: 'Please include "EDEN27" or the registry item name in your transfer narration.',
              },
              {
                label: "USD Account (Diaspora)",
                bankName: "Chase Bank",
                accountName: "Ololade & Oluwadunsin",
                accountNumber: "9876543210",
                currency: "USD",
                flag: "🇺🇸",
                note: "For international wire transfers. SWIFT code available on request via WhatsApp.",
              },
              {
                label: "GBP Account (Diaspora)",
                bankName: "Barclays Bank",
                accountName: "Ololade & Oluwadunsin",
                accountNumber: "1234567890",
                currency: "GBP",
                flag: "🇬🇧",
                note: 'Sort code: 20-00-00. Please include "EDEN27" as reference.',
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
