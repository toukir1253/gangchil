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
      image: "assets/market-shrimp.webp",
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
      image: "assets/market-chicken.webp",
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
      image: "assets/market-mango.webp",
      title: { bn: "হিমসাগর আম — ১০০ কেজি", en: "Himsagar mango — 100 kg" },
      cat: { bn: "আম", en: "Mango" },
      qty: { bn: "১০০ কেজি", en: "100 kg" },
      price: { bn: "১৫০ টাকা/কেজি", en: "৳150/kg" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "ডেমো খামারি", en: "Demo farmer" }
    },
    {
      id: "demo-mustard-oil",
      image: "assets/market-mustard-oil.webp",
      title: { bn: "ঘানি ভাঙ্গানো সরিষার তেল — ১ লিটার", en: "Ghani-pressed mustard oil — 1 litre" },
      cat: { bn: "তেল", en: "Oil" },
      qty: { bn: "১ লিটার", en: "1 litre" },
      price: { bn: "দাম জানতে মেসেজ করুন", en: "Message for price" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "গাংচিল খামার", en: "Gangchil farm" }
    },
    {
      id: "demo-honey-sundarbans",
      image: "assets/market-honey-sundarbans.webp",
      title: { bn: "সুন্দরবনের মধু — ৫০০ গ্রাম", en: "Sundarbans honey — 500 g" },
      cat: { bn: "মধু", en: "Honey" },
      qty: { bn: "৫০০ গ্রাম", en: "500 g" },
      price: { bn: "দাম জানতে মেসেজ করুন", en: "Message for price" },
      loc: { bn: "সুন্দরবন", en: "Sundarbans" },
      seller: { bn: "গাংচিল খামার", en: "Gangchil farm" }
    },
    {
      id: "demo-honey-mustard",
      image: "assets/market-honey-mustard.webp",
      title: { bn: "সরিষা ফুলের মধু — ৫০০ গ্রাম", en: "Mustard flower honey — 500 g" },
      cat: { bn: "মধু", en: "Honey" },
      qty: { bn: "৫০০ গ্রাম", en: "500 g" },
      price: { bn: "দাম জানতে মেসেজ করুন", en: "Message for price" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "গাংচিল খামার", en: "Gangchil farm" }
    },
    {
      id: "demo-coconut-oil",
      image: "assets/market-coconut-oil.webp",
      title: { bn: "নারিকেল তেল — ১ লিটার", en: "Coconut oil — 1 litre" },
      cat: { bn: "তেল", en: "Oil" },
      qty: { bn: "১ লিটার", en: "1 litre" },
      price: { bn: "দাম জানতে মেসেজ করুন", en: "Message for price" },
      loc: { bn: "সাতক্ষীরা", en: "Satkhira" },
      seller: { bn: "গাংচিল খামার", en: "Gangchil farm" }
    }
  ],

  // ---------- বাজার — টাটকা মাছের স্টক (আসল তালিকা) ----------
  // গাংচিলের নিজের স্টক — বাজারের প্রথম সারিতে দেখাবে।
  // status: "now" = এখন পাওয়া যাচ্ছে, "soon" = শীঘ্রই আসছে।
  fishStock: [
    {
      id: "stock-hilsa", img: "assets/stock-hilsa.webp", status: "now",
      name: { bn: "সামুদ্রিক ইলিশ", en: "Sea hilsa" },
      origin: { bn: "পদ্মা-মেঘনা মোহনা", en: "Padma–Meghna estuary" },
      price: { bn: "৯৫০ টাকা/কেজি", en: "৳950/kg" }
    },
    {
      id: "stock-rui", img: "assets/stock-rui.webp", status: "now",
      name: { bn: "রুই মাছ", en: "Rui fish" },
      origin: { bn: "ময়মনসিংহ", en: "Mymensingh" },
      price: { bn: "৩৬০ টাকা/কেজি", en: "৳360/kg" }
    },
    {
      id: "stock-driedfish", img: "assets/stock-driedfish.webp", status: "now",
      name: { bn: "জৈব শুঁটকি — লইট্টা ও রূপচাঁদা", en: "Organic dried fish — loitta & rupchanda" },
      origin: { bn: "কক্সবাজার", en: "Cox's Bazar" },
      price: { bn: "৮৫০ টাকা/কেজি", en: "৳850/kg" }
    },
    {
      id: "stock-golda", img: "assets/stock-golda.webp", status: "soon",
      name: { bn: "গলদা চিংড়ি (স্বাদু পানির)", en: "Golda shrimp (freshwater)" },
      origin: { bn: "যশোর", en: "Jessore" },
      price: { bn: "১,১০০ টাকা/কেজি", en: "৳1,100/kg" }
    },
    {
      id: "stock-shingkoi", img: "assets/stock-shingkoi.webp", status: "now",
      name: { bn: "জ্যান্ত শিং ও কই", en: "Live shing & koi" },
      origin: { bn: "সিলেট / সুনামগঞ্জ", en: "Sylhet / Sunamganj" },
      price: { bn: "৬৮০ টাকা/কেজি", en: "৳680/kg" }
    },
    {
      id: "stock-pabda", img: "assets/stock-pabda.webp", status: "now",
      name: { bn: "পাবদা", en: "Pabda" },
      origin: { bn: "চলন বিল, নাটোর", en: "Chalan Beel, Natore" },
      price: { bn: "৪৮০ টাকা/কেজি", en: "৳480/kg" }
    }
  ],

  // ---------- আসন্ন ধরা (জোয়ার-ভাটা অনুযায়ী) ----------
  // সতর্কতা: নিচের তারিখ ও বুকিংয়ের হার মালিকের যাচাই করা হয়নি —
  // লঞ্চের আগে আসল তারিখ/হার বসিয়ে নিতে হবে।
  // বিশেষ করে হিলসার "১২ সেপ্টেম্বর ২০২৬" তারিখটি পুরনো।
  upcoming: [
    {
      id: "up-bagda", img: "assets/upcoming-bagda.webp",
      name: { bn: "বাগদা চিংড়ি", en: "Bagda shrimp" },
      tide: { bn: "ভরা জোয়ার (পূর্ণিমা)", en: "Full-moon tide" },
      origin: { bn: "পাইকগাছা, খুলনা", en: "Paikgacha, Khulna" },
      arrives: { bn: "আজকের ধরা", en: "Today's catch" },
      expected: { bn: "৮৫০ কেজি", en: "850 kg" },
      minOrder: { bn: "৫০ কেজি", en: "50 kg" },
      bookedPct: 60,
      price: { bn: "৯২০ টাকা/কেজি (আনুমানিক)", en: "৳920/kg (expected)" }
    },
    {
      id: "up-hilsa", img: "assets/upcoming-hilsa.webp",
      name: { bn: "নদীর ইলিশ", en: "River hilsa" },
      tide: { bn: "অমাবস্যার জোয়ার", en: "New-moon tide" },
      origin: { bn: "পোর্ট রোড ঘাট, বরিশাল", en: "Port Road Ghat, Barishal" },
      arrives: { bn: "১২ সেপ্টেম্বর ২০২৬", en: "12 Sep 2026" },
      expected: { bn: "২ মেট্রিক টন", en: "2 MT" },
      minOrder: { bn: "১০০ কেজি", en: "100 kg" },
      bookedPct: 75,
      price: { bn: "১,৩৫০ টাকা/কেজি (আনুমানিক)", en: "৳1,350/kg (expected)" }
    },
    {
      id: "up-mango", img: "assets/upcoming-mango.webp",
      name: { bn: "হিমসাগর আম (মৌসুমি হারভেস্ট)", en: "Himsagar mango (season harvest)" },
      tide: { bn: "আমের মৌসুম", en: "Mango season" },
      origin: { bn: "সাতক্ষীরা", en: "Satkhira" },
      arrives: { bn: "জুন ২০২৭", en: "June 2027" },
      expected: { bn: "৫ মেট্রিক টন", en: "5 MT" },
      minOrder: { bn: "৫০ কেজি", en: "50 kg" },
      bookedPct: 25,
      price: { bn: "১৫০ টাকা/কেজি (আনুমানিক)", en: "৳150/kg (expected)" }
    },
    {
      id: "up-veg", img: "assets/upcoming-veg.webp",
      name: { bn: "শীতের সবজি (বাঁধাকপি ও ফুলকপি)", en: "Winter vegetables (cabbage & cauliflower)" },
      tide: { bn: "শীতের মৌসুম", en: "Winter season" },
      origin: { bn: "সাতক্ষীরা", en: "Satkhira" },
      arrives: { bn: "ডিসেম্বর ২০২৬", en: "December 2026" },
      expected: { bn: "৩ মেট্রিক টন", en: "3 MT" },
      minOrder: { bn: "২০ কেজি", en: "20 kg" },
      bookedPct: 15,
      price: { bn: "৩০ টাকা/কেজি (আনুমানিক)", en: "৳30/kg (expected)" }
    }
  ],

  // ---------- আমাদের কাজ — খামার থেকে ভোক্তা পর্যন্ত (৬ ধাপ) ----------
  // বার্তা: সবকিছু আমরাই করি — মাছ, চিংড়ি, আম, সবজি, মুরগি, গরু, ধান।
  opsSteps: [
    {
      id: "op-farmer", img: "assets/chain-farmer.webp",
      title: { bn: "খামারী", en: "The farmer" },
      text: { bn: "খামারী জমিতে চাষ করেন — মাছ, চিংড়ি, আম, সবজি, মুরগি, গরু।", en: "The farmer grows it — fish, shrimp, mango, vegetables, chicken, cattle." }
    },
    {
      id: "op-collect", img: "assets/chain-collect.webp",
      title: { bn: "খামারী থেকে সংগ্রহ", en: "Collection from the farmer" },
      text: { bn: "ঘের আর খামার থেকে সরাসরি সংগ্রহ করি — মাঝখানে কেউ নেই।", en: "We collect directly from the gher and the farm — no one in between." }
    },
    {
      id: "op-grade", img: "assets/chain-grade.webp",
      title: { bn: "যাচাই ও গ্রেডিং", en: "Checking & grading" },
      text: { bn: "প্রতিটা পণ্য দেখে যাচাই করি — সাইজ আর তাজা ভাব অনুযায়ী গ্রেড দিই।", en: "Every item is checked — graded by size and freshness." }
    },
    {
      id: "op-pack", img: "assets/ops-drying.webp",
      title: { bn: "প্রসেসিং ও প্যাকেজিং", en: "Processing & packaging" },
      text: { bn: "পরিষ্কার করে, শুকিয়ে বা বরফে প্যাক করি — পণ্য অনুযায়ী।", en: "Cleaned, dried or packed on ice — as each product needs." }
    },
    {
      id: "op-cold", img: "assets/ops-coldchain.webp",
      title: { bn: "কোল্ড চেইন", en: "Cold chain" },
      text: { bn: "বরফ আর ঠান্ডা গাড়িতে পণ্য যায় — তাজা ভাব অটুট থাকে।", en: "On ice and in chilled transport — freshness stays intact." }
    },
    {
      id: "op-deliver", img: "assets/chain-deliver.webp",
      title: { bn: "ভোক্তার কাছে ডেলিভারি", en: "Delivery to the consumer" },
      text: { bn: "ক্রেতার দরজায় পৌঁছে দিই — রেস্তোরাঁ, বাজার, বাড়ি।", en: "Delivered to the buyer's door — restaurants, markets, homes." }
    }
  ],

  // ---------- আমাদের কাজের ক্ষেত্র (৪টি) ----------
  opsAreas: [
    {
      id: "area-gher", img: "assets/ops-gher.webp",
      title: { bn: "চিংড়ির ঘের ও মাছ চাষ", en: "Shrimp gher & fish farming" },
      text: { bn: "আমাদের ঘেরে বাগদা-গলদা চিংড়ি আর মাছ চাষ হয় — খামারীর হাতে, আমাদের দেখভালে।", en: "Bagda and golda shrimp and fish are farmed in our ghers — by the farmer's hands, under our care." }
    },
    {
      id: "area-cold", img: "assets/ops-coldchain2.webp",
      title: { bn: "কোল্ড চেইন ও ডেলিভারি", en: "Cold chain & delivery" },
      text: { bn: "বরফ আর ঠান্ডা পরিবহনে মাছ-সবজি তাজা থাকে — ঘাট থেকে ক্রেতা পর্যন্ত।", en: "Ice and chilled transport keep fish and vegetables fresh — from the ghat to the buyer." }
    },
    {
      id: "area-market", img: "assets/ops-market.webp",
      title: { bn: "বাজার — বেচা-কেনা", en: "Marketplace trading" },
      text: { bn: "আমাদের বাজারে খামারী পণ্য দেন, ক্রেতা কিনেন — দাম খোলাখুলি, হিসাব পরিষ্কার।", en: "On our market, farmers list and buyers buy — open prices, clear accounts." }
    },
    {
      id: "area-acct", img: "assets/ops-accounts.webp",
      title: { bn: "খামার দেখভাল ও হিসাব", en: "Farm oversight & accounts" },
      text: { bn: "প্রতিটা খামারের হিসাব রাখি, খামারীকে আপডেট দিই, লাভের ভাগ ঠিকমতো বুঝিয়ে দিই।", en: "We keep every farm's accounts, update the farmer, and hand over the profit share properly." }
    }
  ],

  // ---------- প্রশ্নোত্তর (FAQ) ----------
  faqs: [
    {
      q: { bn: "গাংচিল কীভাবে কাজ করে?", en: "How does Gangchil work?" },
      a: { bn: "তিন পক্ষ — আপনি ইনভেস্ট করবেন, খামারী খামার করবেন, আর গাংচিল মাঝখানে থেকে সবকিছু দেখভাল করবে। টাকা খামারীর কাছে পৌঁছে দেওয়া, হিসাব রাখা, আপডেট দেওয়া, লাভ ভাগ করে দেওয়া — সব গাংচিলের কাজ।", en: "Three parties — you invest, the farmer farms, and Gangchil sits in the middle and looks after everything: delivering the money to the farmer, keeping the accounts, sending updates, and sharing out the profit." }
    },
    {
      q: { bn: "পাইকারি মাছ কীভাবে কিনবো?", en: "How do I buy wholesale fish?" },
      a: { bn: "বাজারে পছন্দের পণ্য বেছে 'কিনতে চাই' বোতামে চাপ দিন, নাম-ফোন আর পরিমাণ লিখে আবেদন করুন — বিক্রেতা আপনার সাথে যোগাযোগ করবেন। বড় অর্ডার বা রেস্তোরাঁর জন্য যোগাযোগের ফর্মে লিখে জানাতে পারেন।", en: "Pick a product in the marketplace, tap 'I want to buy', and send your name, phone and quantity — the seller will contact you. For big orders or restaurants, write to us through the contact form." }
    },
    {
      q: { bn: "মাছ তাজা থাকে কীভাবে?", en: "How is freshness ensured?" },
      a: { bn: "ধরার পরপরই বরফ দেওয়া হয়, ঠান্ডা পরিবহনে পাঠানো হয়, আর আমরা কোনো ক্ষতিকর প্রিজারভেটিভ ব্যবহার করি না — ১০০% প্রিজারভেটিভমুক্ত।", en: "Fish is iced right after the catch, moved in chilled transport, and we use no harmful preservatives — 100% preservative-free." }
    },
    {
      q: { bn: "খামারী বা জেলে হিসেবে কীভাবে বিক্রি করবো?", en: "How can farmers and fishers sell?" },
      a: { bn: "'যোগ দিন' ফর্মে খামারী হিসেবে নাম, ফোন, খামারের ধরন আর জমির বিবরণ লিখুন — গাংচিল টিম যোগাযোগ করবে। বাজারে পণ্য দিলে ক্রেতারা সরাসরি আপনার কাছে আসবে।", en: "Fill in the Join form as a farmer — name, phone, farm type and land details — and the Gangchil team will contact you. List a product on the market and buyers will come to you directly." }
    },
    {
      q: { bn: "ন্যূনতম অর্ডার কত, আর ডেলিভারি কোথায় হয়?", en: "What is the minimum order, and where do you deliver?" },
      a: { bn: "ইনভেস্টের সর্বনিম্ন ৫,০০০ টাকা। মাছের পাইকারি অর্ডারের সর্বনিম্ন পরিমাণ পণ্য অনুযায়ী আলাদা — প্রতিটা তালিকায় তা লেখা থাকে। ডেলিভারির এলাকা আর খরচ অর্ডারের পরিমাণ আর গন্তব্য অনুযায়ী ঠিক হয় — আবেদন করলেই জানিয়ে দেওয়া হবে।", en: "The minimum investment is ৳5,000. Wholesale fish orders have their own minimums — each listing shows its minimum quantity. Delivery area and cost depend on the order size and destination — you will be told when you apply." }
    }
  ],

  // ---------- ব্লগ (ছোট গাইড) ----------
  // cat: coldchain | hilsa | guide | logistics | dried
  blogPosts: [
    {
      id: "blog-coldchain", img: "assets/blog-coldchain.webp", cat: "coldchain",
      title: { bn: "কোল্ড চেইন কী — আর কেন মাছের জন্য এটা জরুরি", en: "What is a cold chain — and why fish need it" },
      excerpt: { bn: "ধরার পর থেকে রান্না পর্যন্ত মাছ ঠান্ডা রাখার শৃঙ্খলটাই কোল্ড চেইন।", en: "The unbroken chain of cold from catch to kitchen — that is the cold chain." },
      body: {
        bn: [
          "মাছ ধরার পরপরই তার শরীরের তাপমাত্রা বাড়তে থাকে। যত দ্রুত বরফ দেওয়া যায়, তত দেরিতে মাছ নষ্ট হয়। কোল্ড চেইন মানে — ধরা থেকে বরফ, বরফ থেকে ঠান্ডা গাড়ি, গাড়ি থেকে ঠান্ডা দোকান — কোনো ধাপেই যেন ঠান্ডা ভেঙে না যায়।",
          "একবার ঠান্ডা ভেঙে গেলে মাছের গন্ধ আর স্বাদ বদলে যায়, আর ব্যাকটেরিয়া দ্রুত বাড়ে। তাই শুধু বরফ দিলেই হয় না — বরফ যেন গলে শেষ না হয়, সেটাও দেখতে হয়।",
          "গাংচিলে আমরা ধরা থেকে ডেলিভারি পর্যন্ত বরফ আর ঠান্ডা পরিবহন ধরে রাখি। মাছে কোনো ক্ষতিকর প্রিজারভেটিভ দেওয়া হয় না — তাজা ভাব আসে ঠান্ডা থেকেই, কেমিক্যাল থেকে নয়।"
        ],
        en: [
          "As soon as a fish is caught, its body temperature starts rising. The faster it is put on ice, the slower it spoils. A cold chain means — ice from the catch, a chilled vehicle from the ice, a chilled shop from the vehicle — the cold must not break at any step.",
          "Once the cold breaks, the fish's smell and taste change, and bacteria grow fast. So ice alone is not enough — the ice must not be allowed to melt away either.",
          "At Gangchil we keep ice and chilled transport from the catch all the way to delivery. No harmful preservatives are used on the fish — freshness comes from the cold, not from chemicals."
        ]
      }
    },
    {
      id: "blog-shrimp", img: "assets/blog-shrimp.webp", cat: "guide",
      title: { bn: "টাটকা চিংড়ি চিনবেন কীভাবে", en: "How to tell fresh shrimp" },
      excerpt: { bn: "খোসা, গন্ধ আর স্পর্শ — তিনটে জিনিস দেখলেই বোঝা যায় চিংড়ি টাটকা কি না।", en: "Shell, smell and touch — three things tell you whether shrimp is fresh." },
      body: {
        bn: [
          "প্রথমে খোসা দেখুন — টাটকা চিংড়ির খোসা শক্ত আর শরীরের সঙ্গে লেগে থাকে। খোসা আলগা হয়ে গেলে বুঝবেন চিংড়ি পুরনো।",
          "তারপর গন্ধ নিন — টাটকা চিংড়িতে হালকা সমুদ্রের গন্ধ থাকে, বাজে গন্ধ নয়। জোরালো দুর্গন্ধ মানেই চিংড়ি নষ্টের পথে।",
          "শেষে ছুঁয়ে দেখুন — মাংস শক্ত আর স্প্রিংয়ের মতো ফিরে আসা উচিত। নরম, পিচ্ছিল বা পানি ছাড়া মাংস ভালো নয়। মাথা কালো হয়ে গেলেও সেটা পুরনো চিংড়ির লক্ষণ।"
        ],
        en: [
          "First look at the shell — a fresh shrimp's shell is firm and clings to the body. If the shell has come loose, the shrimp is old.",
          "Then smell it — fresh shrimp smells faintly of the sea, not bad. A strong foul smell means the shrimp is on its way to spoiling.",
          "Finally touch it — the flesh should be firm and spring back like a spring. Soft, slimy or watery flesh is not good. A blackened head is also a sign of old shrimp."
        ]
      }
    },
    {
      id: "blog-hilsa", img: "assets/blog-hilsa.webp", cat: "hilsa",
      title: { bn: "ইলিশ কেনার গাইড — সাইজ, চোখ আর গন্ধ", en: "Hilsa buying guide — size, eyes and smell" },
      excerpt: { bn: "বড় ইলিশ মানেই ভালো ইলিশ নয় — চোখ, গন্ধ আর শরীরের চাপ দেখে কিনুন।", en: "Bigger hilsa does not always mean better hilsa — buy by the eyes, the smell and the body." },
      body: {
        bn: [
          "চোখ দেখুন — টাটকা ইলিশের চোখ উজ্জ্বল আর ফুলে থাকা। চোখ ঘোলা বা বসে গেলে মাছ পুরনো।",
          "গন্ধ নিন — টাটকা ইলিশে হালকা নদীর গন্ধ থাকে। তেলতেলে ভাব ভালো লক্ষণ — ইলিশের আসল স্বাদ তার তেলেই।",
          "শরীর চাপ দিয়ে দেখুন — মাংস শক্ত হলে মাছ টাটকা। নরম হয়ে গেলে কিনবেন না। আর পেট ফুলে গেলে বুঝবেন মাছ ভেতরে নষ্ট হতে শুরু করেছে।"
        ],
        en: [
          "Look at the eyes — a fresh hilsa's eyes are bright and bulging. Cloudy or sunken eyes mean the fish is old.",
          "Smell it — fresh hilsa smells faintly of the river. An oily feel is a good sign — the real taste of hilsa is in its oil.",
          "Press the body — firm flesh means a fresh fish. Do not buy it if it is soft. And if the belly is swollen, the fish has started spoiling inside."
        ]
      }
    },
    {
      id: "blog-driedfish", img: "assets/blog-driedfish.webp", cat: "dried",
      title: { bn: "শুঁটকি মাছ সংরক্ষণ করবেন কীভাবে", en: "How to store dried fish" },
      excerpt: { bn: "শুকনো, বাতাস চলাচল করা জায়গায় রাখলেই শুঁটকি মাসের পর মাস ভালো থাকে।", en: "Kept dry, where air can move, dried fish stays good for months." },
      body: {
        bn: [
          "শুঁটকি সবচেয়ে বেশি নষ্ট হয় ভেজা ভাব থেকে। তাই কখনো ভেজা হাতে ধরবেন না, আর ভেজা জায়গায় রাখবেন না। বাতাস চলাচল করে এমন শুকনো জায়গায়, কাপড়ের ব্যাগে বা কাগজে মুড়ে রাখাই ভালো।",
          "রোদে মাঝে মাঝে শুকিয়ে নিলে শুঁটকি অনেকদিন ভালো থাকে। প্লাস্টিকের ব্যাগে বন্ধ করে রাখলে ভেতরে ঘাম জমে — সেটা এড়িয়ে চলুন।",
          "ফ্রিজে রাখতে চাইলে শুঁটকি কাগজে মুড়ে তারপর পলিথিনে রাখুন। রান্নার আগে হালকা গরম পানিতে ধুয়ে নিলেই হবে।"
        ],
        en: [
          "Dried fish spoils fastest from dampness. So never handle it with wet hands, and never keep it somewhere damp. A dry place with moving air is best — in a cloth bag or wrapped in paper.",
          "Drying it in the sun now and then keeps it good for a long time. Avoid sealing it in a plastic bag — moisture builds up inside.",
          "If you want to keep it in the fridge, wrap it in paper first, then in polythene. Before cooking, just wash it in lightly warm water."
        ]
      }
    },
    {
      id: "blog-logistics", img: "assets/blog-logistics.webp", cat: "logistics",
      title: { bn: "মাছের ডেলিভারি — ঘাট থেকে দরজা পর্যন্ত", en: "Fish delivery — from the ghat to your door" },
      excerpt: { bn: "ঘাটে ধরা, বরফে প্যাক, ঠান্ডা গাড়িতে চলা — ডেলিভারির প্রতিটা ধাপ।", en: "Caught at the ghat, packed on ice, moved in a chilled vehicle — every step of delivery." },
      body: {
        bn: [
          "মাছের ডেলিভারি শুরু হয় ঘাটেই — ধরা পড়ার সঙ্গে সঙ্গে বরফ দেওয়া হয়। তারপর গ্রেডিং হয়, আর প্যাক করা হয় বরফের বাক্সে।",
          "গাড়ি চলে ঠান্ডা অবস্থায় — রাস্তায় যেন বরফ না গলে, সেটা দেখা হয়। বড় অর্ডারে আলাদা গাড়ি যায়, ছোট অর্ডারে একসঙ্গে পাঠানো হয়।",
          "ক্রেতার কাছে পৌঁছেই মাছ আবার পরীক্ষা করা হয় — ঠান্ডা ঠিক আছে কি না, গন্ধ ঠিক আছে কি না। ঠিক থাকলেই হস্তান্তর হয়।"
        ],
        en: [
          "Fish delivery starts at the ghat — ice goes on the moment the fish is caught. Then it is graded and packed in ice boxes.",
          "The vehicle runs chilled — the ice must not melt on the road. Big orders get their own vehicle; small orders travel together.",
          "On arrival the fish is checked again — is the cold right, is the smell right. Only then is it handed over."
        ]
      }
    },
    {
      id: "blog-honey", img: "assets/blog-honey.webp", cat: "guide",
      title: { bn: "খাঁটি মধু চিনবেন কীভাবে", en: "How to tell pure honey" },
      excerpt: { bn: "পানির গ্লাস, আঙুল আর গন্ধ — তিনটে সহজ পরীক্ষায় বোঝা যায় মধু খাঁটি কি না।", en: "A glass of water, a finger and a smell — three simple tests tell you whether honey is pure." },
      body: {
        bn: [
          "প্রথমে পানির পরীক্ষা — এক চামচ মধু এক গ্লাস পানিতে ছেড়ে দিন। খাঁটি মধু তলায় গিয়ে জমাট বাঁধবে, পানিতে মিশে যাবে না। চিনির সিরাপ মেশানো মধু সঙ্গে সঙ্গে পানিতে গলে যায়।",
          "তারপর আঙুলের পরীক্ষা — এক ফোঁটা মধু আঙুলে নিয়ে উল্টো করুন। খাঁটি মধু আঙুলে লেগে থাকবে, সহজে ঝরে পড়বে না। আর গন্ধ নিন — খাঁটি মধুতে ফুলের হালকা গন্ধ থাকে, চিনির মিষ্টি গন্ধ নয়।",
          "শেষে জমাট বাঁধা দেখুন — খাঁটি মধু ঠান্ডায় জমাট বেঁধে দানা দানা হয়ে যায়, এটাই স্বাভাবিক। জমাট বাঁধলেই মধু ভেজাল — এই ধারণাটা ভুল। গাংচিলের মধু আসে সরাসরি সুন্দরবন আর সরিষার ক্ষেত থেকে — কোনো মেশানো নেই।"
        ],
        en: [
          "First, the water test — drop a spoonful of honey into a glass of water. Pure honey sinks to the bottom and stays together; it does not dissolve. Honey mixed with sugar syrup dissolves in the water right away.",
          "Then the finger test — put a drop on your finger and turn it over. Pure honey clings to the finger and does not drip off easily. And smell it — pure honey carries a faint floral scent, not the smell of sugar.",
          "Finally, look at crystallisation — pure honey crystallises and turns grainy in the cold, and that is normal. The idea that crystallised honey is adulterated is wrong. Gangchil's honey comes straight from the Sundarbans and the mustard fields — nothing mixed in."
        ]
      }
    }
  ],

  // ---------- কোম্পানির যোগাযোগ (ফুটার + যোগাযোগ সেকশন) ----------
  contact: {
    email: "info@gangchill.com",
    hotline: "+880 9612-000003",
    emergency: "01700-000022",
    office: { bn: "হাউস ১২, রোড ৯, ব্লক-সি, গুলশান-১, ঢাকা ১২১২", en: "House 12, Road 9, Block-C, Gulshan-1, Dhaka 1212" },
    hubs: { bn: "চাঁদপুর ঘাট, খুলনা, সাতক্ষীরা, বরিশাল, কক্সবাজার, ময়মনসিংহ", en: "Chandpur Ghat, Khulna, Satkhira, Barishal, Cox's Bazar, Mymensingh" },
    hours: { bn: "শনি–বৃহ: সকাল ৮টা – রাত ১০টা", en: "Sat–Thu: 8am – 10pm" }
  }
};
