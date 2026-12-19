"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Gift,
  CheckCircle2,
  Utensils,
  Sofa,
  Home,
  Zap,
  Plane,
  ArrowDown,
  Upload,
  Send,
  MessageCircle,
} from "lucide-react";
import BankTransferCard from "@/components/BankTransferCard";
import { siteConfig } from "@/config/site-config";

type RegistryCategory =
  | "All"
  | "Honeymoon"
  | "Kitchen & Dining"
  | "Living Room"
  | "Cleaning & Laundry"
  | "Electronics & Appliances";

interface RegistryItem {
  name: string;
  qty: number;
  price: string;
  category: Exclude<RegistryCategory, "All">;
  image: string;
}

const registryItems: RegistryItem[] = [
  // Honeymoon
  {
    name: "Honeymoon Trip",
    qty: 1,
    price: "₦1,500,000",
    category: "Honeymoon",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  },

  // Kitchen & Dining (12)
  {
    name: "Dinner set",
    qty: 1,
    price: "₦60,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Cutlery set (Golden and silver)",
    qty: 1,
    price: "₦20,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Cooking pots",
    qty: 1,
    price: "₦50,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1584990347449-a6f6c2e2b6b0?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Frying pans",
    qty: 1,
    price: "₦18,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Ceramic cookware",
    qty: 1,
    price: "₦60,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Air fryer",
    qty: 1,
    price: "₦90,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Microwave with oven",
    qty: 1,
    price: "₦100,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Toaster / sandwich maker",
    qty: 1,
    price: "₦25,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Electric cooker / hot plate",
    qty: 1,
    price: "₦35,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dish rack",
    qty: 1,
    price: "₦20,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Drinking glasses",
    qty: 1,
    price: "₦12,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Flask / thermos",
    qty: 1,
    price: "₦15,000",
    category: "Kitchen & Dining",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
  },

  // Living Room (3)
  {
    name: "Curtains",
    qty: 1,
    price: "₦45,000",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Center Rug",
    qty: 1,
    price: "₦60,000",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Television",
    qty: 1,
    price: "₦250,000",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80",
  },

  // Cleaning & Laundry (3)
  {
    name: "Iron",
    qty: 1,
    price: "₦30,000",
    category: "Cleaning & Laundry",
    image:
      "https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Ironing board",
    qty: 1,
    price: "₦25,000",
    category: "Cleaning & Laundry",
    image:
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Washing machine",
    qty: 1,
    price: "₦200,000",
    category: "Cleaning & Laundry",
    image:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
  },

  // Electronics & Appliances (4)
  {
    name: "Refrigerator / freezer",
    qty: 1,
    price: "₦150,000",
    category: "Electronics & Appliances",
    image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Standing fan (DC & AC)",
    qty: 1,
    price: "₦70,000",
    category: "Electronics & Appliances",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Solar and inverter",
    qty: 1,
    price: "₦1,500,000",
    category: "Electronics & Appliances",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Blender",
    qty: 1,
    price: "₦55,000",
    category: "Electronics & Appliances",
    image:
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80",
  },
];

const categories: RegistryCategory[] = [
  "All",
  "Honeymoon",
  "Kitchen & Dining",
  "Living Room",
  "Cleaning & Laundry",
  "Electronics & Appliances",
];

function getCategoryIcon(category: RegistryItem["category"]) {
  switch (category) {
    case "Honeymoon":
      return <Plane className="w-3.5 h-3.5 text-primary" />;
    case "Kitchen & Dining":
      return <Utensils className="w-3.5 h-3.5 text-primary" />;
    case "Living Room":
      return <Sofa className="w-3.5 h-3.5 text-primary" />;
    case "Cleaning & Laundry":
      return <Home className="w-3.5 h-3.5 text-primary" />;
    case "Electronics & Appliances":
      return <Zap className="w-3.5 h-3.5 text-primary" />;
  }
}

export default function Registry() {
  const [selectedCategory, setSelectedCategory] = useState<RegistryCategory>("All");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [itemGifted, setItemGifted] = useState("Cash Gift");
  const [amountPaid, setAmountPaid] = useState("");
  const [note, setNote] = useState("");
  const [receiptFileName, setReceiptFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const visibleItems =
    selectedCategory === "All"
      ? registryItems
      : registryItems.filter((item) => item.category === selectedCategory);

  const handleGiftClick = (item: RegistryItem) => {
    setItemGifted(item.name);
    setAmountPaid(item.price.replace(/[^\d,]/g, ""));
    const el = document.getElementById("cash-gift-accounts");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleReceiptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/receipt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          itemGifted,
          amountPaid,
          note,
          fileName: receiptFileName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappReceiptLink = `https://wa.me/${siteConfig.rsvpContacts[0].wa}?text=${encodeURIComponent(
    `Hello! I just made a wedding gift transfer for Ololade & Oluwadunsin (#Eden'27).\n\nName: ${fullName || "(Your Name)"}\nItem: ${itemGifted}\nAmount: ₦${amountPaid || "0"}\nNote: ${note || "Wishing you a blessed marriage!"}\n\nI am attaching my payment receipt here.`
  )}`;

  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-6xl mx-auto text-center w-full">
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
            Your love, presence, and prayers are the greatest gifts we could ever ask for. If you would like to bless our new home or honeymoon, browse our curated wishlist below.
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

        {/* Registry Items Grid with Photos */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 text-left"
        >
          {visibleItems.map((item) => (
            <div
              key={item.name}
              className="glass-card rounded-2xl overflow-hidden border border-foreground/10 hover:border-primary/40 transition-all flex flex-col justify-between shadow-sm group"
            >
              <div>
                <div className="relative w-full h-48 overflow-hidden bg-[#ebe3d5]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-sans font-semibold text-foreground bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
                    {getCategoryIcon(item.category)}
                    {item.category}
                  </span>
                </div>

                <div className="p-5 pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  </div>
                  <p className="text-xs text-foreground/60 mt-1">
                    Quantity Needed: {item.qty}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 mt-2 border-t border-foreground/10 flex items-center justify-between">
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
                  onClick={() => handleGiftClick(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-foreground/5 hover:bg-primary hover:text-white text-foreground transition-colors cursor-pointer"
                >
                  <span>Gift Item</span>
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Cash Gift / Bank Transfer Card */}
        <div id="cash-gift-accounts" className="max-w-3xl mx-auto mb-12">
          <BankTransferCard
            accounts={[
              {
                label: "Naira Account (Primary)",
                bankName: "Access Bank",
                accountName: "Oluwadunsin Olufolaju",
                accountNumber: "0099629282",
                currency: "NGN",
                flag: "NGN",
                note: 'Please include "EDEN27" or the registry item name in your transfer narration.',
              },
            ]}
          />
        </div>

        {/* Payment Receipt Submission Form */}
        <div id="receipt-form" className="max-w-3xl mx-auto text-left">
          <div className="glass-card rounded-3xl p-8 md:p-10 shadow-xl border border-primary/20">
            <div className="text-center mb-8">
              <Upload className="w-10 h-10 text-primary mx-auto mb-3" />
              <h2 className="text-3xl font-serif text-foreground mb-2">
                Send Payment Receipt
              </h2>
              <p className="text-sm text-foreground/75 max-w-lg mx-auto">
                After making your transfer to Access Bank (<strong>0099629282</strong>), kindly fill out the form below to notify us and send your receipt.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-2xl">
                  ✓
                </div>
                <h3 className="text-2xl font-serif text-foreground">
                  Thank You for Your Generous Gift!
                </h3>
                <p className="text-sm text-foreground/80 max-w-md mx-auto">
                  We have recorded your transfer details for <strong>{itemGifted}</strong> (₦{amountPaid}). Tap below to attach and send your receipt image directly via WhatsApp.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappReceiptLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#20bd5a] transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Attach Receipt on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full border border-foreground/20 text-sm font-medium text-foreground hover:border-primary cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReceiptSubmit} className="space-y-5">
                {submitError && (
                  <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
                    {submitError}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rcpt-name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rcpt-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-background border border-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rcpt-phone"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="rcpt-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0803 123 4567"
                      className="w-full bg-background border border-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rcpt-item"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Item Gifted / Cash Gift *
                    </label>
                    <select
                      id="rcpt-item"
                      value={itemGifted}
                      onChange={(e) => setItemGifted(e.target.value)}
                      className="w-full bg-background border border-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    >
                      <option value="Cash Gift">Cash Gift (General)</option>
                      {registryItems.map((i) => (
                        <option key={i.name} value={i.name}>
                          {i.name} ({i.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="rcpt-amount"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Amount Paid (₦) *
                    </label>
                    <input
                      id="rcpt-amount"
                      type="text"
                      required
                      value={amountPaid}
                      onChange={(e) => setAmountPaid(e.target.value)}
                      placeholder="e.g. 60,000"
                      className="w-full bg-background border border-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rcpt-email"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Email Address (optional)
                    </label>
                    <input
                      id="rcpt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-background border border-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rcpt-file"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Attach Receipt (Image or PDF)
                    </label>
                    <input
                      id="rcpt-file"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) =>
                        setReceiptFileName(e.target.files?.[0]?.name || "")
                      }
                      className="w-full bg-background border border-foreground/20 rounded-lg px-3 py-2.5 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:bg-primary/15 file:text-primary file:font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rcpt-note"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Note / Blessing for the Couple (optional)
                  </label>
                  <textarea
                    id="rcpt-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Wishing Ololade & Oluwadunsin a blessed home!"
                    className="w-full bg-background border border-foreground/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting ? "Submitting..." : "Submit Gift Confirmation"}
                    </span>
                  </button>
                  <a
                    href={whatsappReceiptLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-medium hover:bg-[#20bd5a] transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
