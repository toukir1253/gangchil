/* ============================================================
   গাংচিল — সাইটের সব সংখ্যা এক জায়গায়
   ------------------------------------------------------------
   মালিক/পার্টনাররা শুধু এই ফাইলটা বদলালেই পুরো সাইট
   আপডেট হয়ে যাবে — আর কোথাও হাত দিতে হবে না।
   নিচের সব সংখ্যা ডেমো/শুরুর মান; আসল সংখ্যা বসিয়ে নিন।
   ============================================================ */

/* ---------- Supabase (ফর্মের ডেটা) ---------- */
// ফর্ম জমা দেওয়ার তথ্য Supabase-এ যায়। URL আর anon key বসানো
// হলে ফর্ম কাজ করবে; খালি থাকলে ফর্ম জমা নেবে না —
// ব্যবহারকারীকে সরাসরি যোগাযোগ করতে বলা হবে।
const SUPABASE_URL = "https://bbgeliusgmpdjaezoljh.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJiZ2VsaXVzZ21wZGphZXpvbGpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NTg3ODcsImV4cCI6MjExMTQzNDc4N30.urQhZzSbzXx45q6bfV9Y1y_T1U_CW-sU8HdWbk3luXM";

const GANGCHIL_DATA = {
  // ---------- স্বচ্ছতা ড্যাশবোর্ড ----------
  dashboard: {
    farmers: 0,        // খামারীর সংখ্যা
    investors: 0,      // ইনভেস্টরের সংখ্যা
    totalInvested: 0,  // মোট ইনভেস্ট (টাকা)
    projects: 6,       // প্রজেক্টের সংখ্যা
    // হাতে বদলানো সংখ্যা (override): কোনো মান null না হলে
    // সেটাই দেখাবে — Supabase-এর live সংখ্যার উপরেও জিতবে।
    // null থাকলে Supabase-এর সংখ্যা (বা তার অভাবে উপরের সংখ্যা) দেখাবে।
    override: { farmers: null, investors: null, totalInvested: null }
  },

  // ---------- ৬টি প্রজেক্ট (সবগুলো শুরু: জানুয়ারি ২০২৭) ----------
  // budgetLakh = বাজেট (লাখ টাকা), months = মেয়াদ (মাস),
  // ret = আনুমানিক লাভের রেঞ্জ (%) — এটা নির্দিষ্ট রিটার্ন নয়,
  //       প্রজেক্টের আসল লাভের উপর নির্ভর করে।
  projects: [
    {
      id: "shrimp", img: "assets/project-shrimp-2.jpg",
      budgetLakh: 20, months: 6, ret: [20, 30],
      name: { bn: "চিংড়ির ঘের", en: "Shrimp Gher" },
      desc: {
        bn: "সাতক্ষীরার ঘেরে চিংড়ি চাষ — গাংচিলের প্রথম প্রজেক্ট।",
        en: "Shrimp farming in Satkhira ghers — Gangchil's first project."
      }
    },
    {
      id: "cow-goat", img: "assets/project-cow-goat-2.jpg",
      budgetLakh: 15, months: 12, ret: [20, 25],
      name: { bn: "গরু ও ছাগলের খামার", en: "Cow & Goat Farm" },
      desc: {
        bn: "গরু ও ছাগল পালন — দুধ, মাংস আর বাচ্চা বিক্রির আয়।",
        en: "Cattle and goat rearing — income from milk, meat and livestock sales."
      }
    },
    {
      id: "mango", img: "assets/project-mango-2.jpg",
      budgetLakh: 10, months: 12, ret: [18, 25],
      name: { bn: "আম বাগান", en: "Mango Orchard" },
      desc: {
        bn: "সাতক্ষীরার হিমসাগর ও অন্যান্য জনপ্রিয় আমের বাগান।",
        en: "Himsagar and other popular mangoes from Satkhira."
      }
    },
    {
      id: "chicken", img: "assets/project-chicken-2.jpg",
      budgetLakh: 8, months: 6, ret: [20, 30],
      name: { bn: "মুরগির ফার্ম", en: "Chicken Farm" },
      desc: {
        bn: "ডিম ও মাংসের মুরগি পালন — নিয়মিত আয়ের খামার।",
        en: "Layer and broiler farming — a steady-income farm."
      }
    },
    {
      id: "agriculture", img: "assets/project-agriculture.jpg",
      budgetLakh: 5, months: 6, ret: [18, 25],
      name: { bn: "কৃষি", en: "Agriculture" },
      desc: {
        bn: "ধান, গম, পাট ও ভুট্টা চাষ — মৌসুমি ফসলের প্রজেক্ট।",
        en: "Paddy, wheat, jute and maize — seasonal crop projects."
      }
    },
    {
      id: "vegetables", img: "assets/project-vegetables.jpg",
      budgetLakh: 3, months: 4, ret: [20, 30],
      name: { bn: "সবজি", en: "Vegetables" },
      desc: {
        bn: "মৌসুমি সবজি চাষ — অল্প সময়ে ফলন, দ্রুত লাভ।",
        en: "Seasonal vegetable farming — quick harvest, fast returns."
      }
    }
  ]
};
