/* ============================================================
   গাংচিল — সাইটের সব সংখ্যা এক জায়গায়
   ------------------------------------------------------------
   মালিক/পার্টনাররা শুধু এই ফাইলটা বদলালেই পুরো সাইট
   আপডেট হয়ে যাবে — আর কোথাও হাত দিতে হবে না।
   নিচের সব সংখ্যা ডেমো/শুরুর মান; আসল সংখ্যা বসিয়ে নিন।
   প্রজেক্টের details-ও ডেমো বিবরণ — লঞ্চের আগে আসল
   বিবরণ বসিয়ে নিতে হবে।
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
    override: { farmers: 750, investors: 200, totalInvested: 13000000 }
  },

  // ---------- ৬টি প্রজেক্ট (সবগুলো শুরু: জানুয়ারি ২০২৭) ----------
  // budgetLakh = বাজেট (লাখ টাকা), months = মেয়াদ (মাস),
  // ret = আনুমানিক লাভের রেঞ্জ (%) — এটা নির্দিষ্ট রিটার্ন নয়,
  //       প্রজেক্টের আসল লাভের উপর নির্ভর করে।
  // details = প্রজেক্টের বিস্তারিত (ডেমো) — what / spend / steps / farmer
  projects: [
    {
      id: "shrimp", img: "assets/project-shrimp-2.webp",
      budgetLakh: 20, months: 6, ret: [20, 30],
      name: { bn: "চিংড়ির ঘের", en: "Shrimp Gher" },
      desc: {
        bn: "সাতক্ষীরার ঘেরে চিংড়ি চাষ — গাংচিলের প্রথম প্রজেক্ট।",
        en: "Shrimp farming in Satkhira ghers — Gangchil's first project."
      },
      details: {
        bn: {
          what: "সাতক্ষীরার ঘেরে বাগদা ও গলদা চিংড়ি চাষ করা হবে। ঘেরের পানি ও মাটি প্রস্তুত করে পোনা ছাড়া হবে, তারপর নিয়মিত খাবার ও পরিচর্যা চলবে।",
          spend: ["ঘের তৈরি ও মেরামত", "পোনা কেনা", "খাবার ও ওষুধ", "শ্রমিকের মজুরি"],
          steps: ["ঘের প্রস্তুত করা", "পোনা ছাড়া", "পরিচর্যা ও খাবার দেওয়া", "হারভেস্ট ও বিক্রি"],
          farmer: "স্থানীয় খামারি ঘেরের কাজ করবেন — পোনা ছাড়া থেকে হারভেস্ট পর্যন্ত।"
        },
        en: {
          what: "Bagda and golda shrimp will be farmed in a gher in Satkhira. The pond water and soil will be prepared, fry will be released, and regular feeding and care will follow.",
          spend: ["Gher preparation and repair", "Buying shrimp fry", "Feed and medicine", "Workers' wages"],
          steps: ["Prepare the gher", "Release the fry", "Care and feeding", "Harvest and sell"],
          farmer: "A local farmer will run the gher — from releasing fry to harvest."
        }
      }
    },
    {
      id: "cow-goat", img: "assets/project-cow-goat-2.webp",
      budgetLakh: 15, months: 12, ret: [20, 25],
      name: { bn: "গরু ও ছাগলের খামার", en: "Cow & Goat Farm" },
      desc: {
        bn: "গরু ও ছাগল পালন — দুধ, মাংস আর বাচ্চা বিক্রির আয়।",
        en: "Cattle and goat rearing — income from milk, meat and livestock sales."
      },
      details: {
        bn: {
          what: "গরু ও ছাগল পালন করা হবে — দুধ, মাংস ও বাচ্চা বিক্রি করে আয় হবে।",
          spend: ["গরু ও ছাগল কেনা", "খামারের ঘর তৈরি", "খাবার — খড়, ভুসি ও ঘাস", "চিকিৎসা ও টিকা"],
          steps: ["খামার তৈরি করা", "পশু কেনা", "লালন-পালন করা", "দুধ ও বাচ্চা বিক্রি"],
          farmer: "স্থানীয় খামারি পশুর দেখভাল করবেন — খাবার, চিকিৎসা ও বিক্রি পর্যন্ত।"
        },
        en: {
          what: "Cattle and goats will be reared — income will come from selling milk, meat and young animals.",
          spend: ["Buying cattle and goats", "Building the farm shed", "Feed — straw, bran and grass", "Treatment and vaccination"],
          steps: ["Build the farm", "Buy the animals", "Rear and care for them", "Sell milk and young animals"],
          farmer: "A local farmer will look after the animals — feeding, treatment and sales."
        }
      }
    },
    {
      id: "mango", img: "assets/project-mango-3.webp",
      budgetLakh: 10, months: 12, ret: [18, 25],
      name: { bn: "আম বাগান", en: "Mango Orchard" },
      desc: {
        bn: "সাতক্ষীরার হিমসাগর ও অন্যান্য জনপ্রিয় আমের বাগান।",
        en: "Himsagar and other popular mangoes from Satkhira."
      },
      details: {
        bn: {
          what: "সাতক্ষীরায় হিমসাগরসহ জনপ্রিয় জাতের আমের বাগান করা হবে।",
          spend: ["জমি লিজ", "চারা কেনা", "সার ও সেচ", "পরিচর্যা ও শ্রমিক"],
          steps: ["জমি প্রস্তুত করা", "চারা লাগানো", "পরিচর্যা করা", "আম পাকলে হারভেস্ট ও বিক্রি"],
          farmer: "স্থানীয় খামারি বাগানের পরিচর্যা করবেন।"
        },
        en: {
          what: "An orchard of Himsagar and other popular mango varieties will be grown in Satkhira.",
          spend: ["Land lease", "Buying saplings", "Fertiliser and irrigation", "Care and workers"],
          steps: ["Prepare the land", "Plant the saplings", "Care for the trees", "Harvest and sell when the mangoes ripen"],
          farmer: "A local farmer will care for the orchard."
        }
      }
    },
    {
      id: "chicken", img: "assets/project-chicken-2.webp",
      budgetLakh: 8, months: 6, ret: [20, 30],
      name: { bn: "মুরগির ফার্ম", en: "Chicken Farm" },
      desc: {
        bn: "ডিম ও মাংসের মুরগি পালন — নিয়মিত আয়ের খামার।",
        en: "Layer and broiler farming — a steady-income farm."
      },
      details: {
        bn: {
          what: "ডিম ও মাংসের জন্য লেয়ার ও ব্রয়লার মুরগি পালন করা হবে।",
          spend: ["খামারের ঘর তৈরি", "বাচ্চা কেনা", "খাবার", "টিকা ও ওষুধ"],
          steps: ["ঘর তৈরি করা", "বাচ্চা আনা", "লালন-পালন করা", "ডিম ও মুরগি বিক্রি"],
          farmer: "স্থানীয় খামারি মুরগির দেখভাল করবেন।"
        },
        en: {
          what: "Layer and broiler chickens will be reared for eggs and meat.",
          spend: ["Building the farm shed", "Buying chicks", "Feed", "Vaccination and medicine"],
          steps: ["Build the shed", "Bring in the chicks", "Rear them", "Sell eggs and chickens"],
          farmer: "A local farmer will look after the chickens."
        }
      }
    },
    {
      id: "agriculture", img: "assets/project-agriculture.webp",
      budgetLakh: 5, months: 6, ret: [18, 25],
      name: { bn: "কৃষি", en: "Agriculture" },
      desc: {
        bn: "ধান, গম, পাট ও ভুট্টা চাষ — মৌসুমি ফসলের প্রজেক্ট।",
        en: "Paddy, wheat, jute and maize — seasonal crop projects."
      },
      details: {
        bn: {
          what: "ধান, গম, পাট ও ভুট্টা চাষ করা হবে — মৌসুমি ফসলের প্রজেক্ট।",
          spend: ["জমি লিজ", "বীজ কেনা", "সার ও সেচ", "শ্রমিকের মজুরি"],
          steps: ["জমি প্রস্তুত করা", "বীজ বোনা", "পরিচর্যা করা", "ফসল কাটা ও বিক্রি"],
          farmer: "স্থানীয় খামারি চাষের কাজ করবেন।"
        },
        en: {
          what: "Paddy, wheat, jute and maize will be grown — a seasonal crop project.",
          spend: ["Land lease", "Buying seeds", "Fertiliser and irrigation", "Workers' wages"],
          steps: ["Prepare the land", "Sow the seeds", "Care for the crops", "Harvest and sell"],
          farmer: "A local farmer will do the farming."
        }
      }
    },
    {
      id: "vegetables", img: "assets/project-vegetables.webp",
      budgetLakh: 3, months: 4, ret: [20, 30],
      name: { bn: "সবজি", en: "Vegetables" },
      desc: {
        bn: "মৌসুমি সবজি চাষ — অল্প সময়ে ফলন, দ্রুত লাভ।",
        en: "Seasonal vegetable farming — quick harvest, fast returns."
      },
      details: {
        bn: {
          what: "মৌসুমি সবজি চাষ করা হবে — শসা, টমেটো, বেগুন, লাউসহ নানা সবজি।",
          spend: ["জমি লিজ", "বীজ কেনা", "সার ও সেচ", "শ্রমিকের মজুরি"],
          steps: ["জমি প্রস্তুত করা", "বীজ বোনা", "পরিচর্যা করা", "সবজি তুলে বিক্রি"],
          farmer: "স্থানীয় খামারি সবজির কাজ করবেন।"
        },
        en: {
          what: "Seasonal vegetables will be grown — cucumber, tomato, brinjal, gourd and more.",
          spend: ["Land lease", "Buying seeds", "Fertiliser and irrigation", "Workers' wages"],
          steps: ["Prepare the land", "Sow the seeds", "Care for the crops", "Pick and sell the vegetables"],
          farmer: "A local farmer will grow the vegetables."
        }
      }
    }
  ],

  // ---------- বাজার — ডেমো তালিকা ----------
  // Supabase-এর listings টেবিলে আসল পণ্য না থাকলে
  // (বা লোড না হলে) এই ডেমো তালিকাই দেখাবে।
  // প্রতিটা পণ্যের দাম/পরিমাণ ডেমো — আসল দাম পরে বসবে।
  marketDemo: [
    {
      id: "demo-shrimp",
      title: { bn: "টাটকা চিংড়ি — ৫০ কেজি", en: "Fresh shrimp — 50 kg" },
      cat: { bn: "চিংড়ি", en: "Shrimp" },
      qty: { bn: "৫০ কেজি", en: "50 kg" },
      price: { bn: "৯৫০ টাকা/কেজি", en: "৳950/kg" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "ডেমো খামারি", en: "Demo farmer" }
    },
    {
      id: "demo-fry",
      image: "assets/market-shrimp-fry.webp",
      title: { bn: "বাগদা চিংড়ির পোনা", en: "Bagda shrimp fry" },
      cat: { bn: "চিংড়ি", en: "Shrimp" },
      qty: { bn: "১০,০০০ পোনা", en: "10,000 fry" },
      price: { bn: "২ টাকা/পোনা", en: "৳2 per fry" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "ডেমো খামারি", en: "Demo farmer" }
    },
    {
      id: "demo-chicken",
      title: { bn: "দেশি মুরগি — ১০টি", en: "Native chickens — 10" },
      cat: { bn: "মুরগি", en: "Chicken" },
      qty: { bn: "১০টি", en: "10" },
      price: { bn: "৫০০ টাকা/টি", en: "৳500 each" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "ডেমো খামারি", en: "Demo farmer" }
    },
    {
      id: "demo-cow",
      image: "assets/market-cow.webp",
      title: { bn: "গাভী গরু — ১টি", en: "Dairy cow — 1" },
      cat: { bn: "গরু", en: "Cattle" },
      qty: { bn: "১টি", en: "1" },
      price: { bn: "৮০,০০০ টাকা", en: "৳80,000" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "ডেমো খামারি", en: "Demo farmer" }
    },
    {
      id: "demo-mango",
      title: { bn: "হিমসাগর আম — ১০০ কেজি", en: "Himsagar mango — 100 kg" },
      cat: { bn: "আম", en: "Mango" },
      qty: { bn: "১০০ কেজি", en: "100 kg" },
      price: { bn: "১৫০ টাকা/কেজি", en: "৳150/kg" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "ডেমো খামারি", en: "Demo farmer" }
    }
  ]
};
