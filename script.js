/* ============================================================
   গাংচিল — ভাষা বদল, প্রজেক্ট ও ড্যাশবোর্ড রেন্ডার, ফর্ম
   সব সংখ্যা data.js (GANGCHIL_DATA) থেকে আসে।
   ============================================================ */

/* ---------- ভাষা ---------- */
const I18N = {
  bn: {
    "nav.projects": "প্রজেক্ট",
    "nav.how": "কীভাবে কাজ করে",
    "nav.profit": "লাভের ভাগ",
    "nav.join": "যোগ দিন",
    "hero.eyebrow": "প্রজেক্ট আলফা — কৃষি ফিনটেক প্ল্যাটফর্ম",
    "hero.title": "খামার আর ইনভেস্ট — এক প্ল্যাটফর্মে",
    "hero.sub": "আপনি ইনভেস্ট করবেন, খামারী খামার করবেন, আর সবকিছু দেখভাল করবে গাংচিল। খামারের লাভে সবার ভাগ।",
    "hero.cta1": "প্রজেক্ট দেখুন",
    "hero.cta2": "ইনভেস্ট করতে চাই",
    "hero.chip1": "লিখিত চুক্তি ও স্ট্যাম্প",
    "hero.chip2": "সরাসরি এসে দেখতে পারবেন",
    "hero.chip3": "মাসিক WhatsApp আপডেট",
    "hero.start": "সব প্রজেক্ট শুরু: জানুয়ারি ২০২৭",
    "hero.tagline": "connecting farms / corporate trade",
    "stats.title": "সবকিছু খোলাখুলি — গাংচিল ড্যাশবোর্ড",
    "stats.sub": "কতজন খামারী, কতজন ইনভেস্টর, মোট কত ইনভেস্ট — সব সংখ্যা এখানেই দেখা যায়।",
    "stats.farmers": "খামারী",
    "stats.investors": "ইনভেস্টর",
    "stats.invested": "মোট ইনভেস্ট (টাকা)",
    "stats.projects": "প্রজেক্ট",
    "stats.note": "সংখ্যাগুলো নিয়মিত আপডেট করা হয়।",
    "how.eyebrow": "কীভাবে কাজ করে",
    "how.title": "তিন পক্ষ, একটাই প্ল্যাটফর্ম",
    "how.sub": "গাংচিল মাঝখানে থেকে সবকিছু সাজায় — ইনভেস্টর টাকা দেন, খামারী কাজ করেন, গাংচিল সব দেখভাল করে।",
    "how.1t": "ইনভেস্টর ইনভেস্ট করবেন",
    "how.1d": "পছন্দের প্রজেক্ট বেছে ইনভেস্ট করবেন। লিখিত চুক্তি ও স্ট্যাম্প থাকবে।",
    "how.2t": "খামারী খামার করবেন",
    "how.2d": "খামারী জমিতে কাজ করবেন — চিংড়ি, গরু, আম, মুরগি, ধান, সবজি। খামারের কাজ খামারীর হাতে।",
    "how.3t": "গাংচিল সব দেখবে",
    "how.3d": "প্ল্যাটফর্ম টাকা খামারীর কাছে পৌঁছে দেবে, হিসাব রাখবে, আপডেট দেবে, আর লাভ ভাগ করে দেবে।",
    "split.eyebrow": "লাভের ভাগ",
    "split.title": "লাভ হলে ভাগ হবে এভাবে",
    "split.sub": "প্রজেক্টের লাভ তিন ভাগে ভাগ হয় — সবচেয়ে বড় ভাগ খামারীর।",
    "split.farmer": "খামারী",
    "split.investor": "ইনভেস্টর",
    "split.platform": "গাংচিল",
    "split.note": "ইনভেস্টরের ২৫% মানে প্রজেক্টের আসল লাভের ২৫% — এটা নির্দিষ্ট কোনো রিটার্ন নয়। প্রজেক্টে যত লাভ হবে, তার ২৫% ইনভেস্টর পাবেন। লাভ কম হলে পাওনাও কম হবে।",
    "split.loss": "প্রজেক্টে লস হলে ইনভেস্টর আর গাংচিল বহন করবে — খামারী নয়।",
    "proj.eyebrow": "আমাদের প্রজেক্ট",
    "proj.title": "কোন প্রজেক্টে ইনভেস্ট করবেন?",
    "proj.sub": "প্রতিটা প্রজেক্ট আলাদা — পছন্দের প্রজেক্ট বেছে ইনভেস্ট করবেন। লাভের % আনুমানিক, নির্দিষ্ট নয়।",
    "proj.budget": "বাজেট",
    "proj.duration": "মেয়াদ",
    "proj.location": "জায়গা",
    "proj.return": "আনুমানিক লাভ",
    "proj.returnNote": "আনুমানিক — নির্দিষ্ট নয়",
    "proj.months": "মাস",
    "proj.lakh": "লাখ টাকা",
    "proj.invest": "এই প্রজেক্টে ইনভেস্ট করতে চাই",
    "proj.start": "শুরু: জানুয়ারি ২০২৭",
    "terms.eyebrow": "ইনভেস্টের নিয়ম",
    "terms.title": "ইনভেস্ট করার আগে জেনে নিন",
    "terms.1": "সর্বনিম্ন ইনভেস্ট ৫,০০০ টাকা — সর্বোচ্চ কোনো সীমা নেই।",
    "terms.2": "প্রতিটা প্রজেক্টে আলাদা করে ইনভেস্ট করবেন — পছন্দের প্রজেক্ট বেছে নিন।",
    "terms.3": "প্রজেক্ট শেষ হলে লাভ পাবেন — ৪ মাসের প্রজেক্ট হলে ৪ মাসে, ১২ মাসের হলে ১২ মাসে।",
    "terms.4": "লিখিত চুক্তি, কাগজপত্র ও স্ট্যাম্প থাকবে — সবকিছু কাগজে-কলমে।",
    "terms.5": "চাইলে সশরীরে এসে প্রজেক্ট দেখে যেতে পারবেন — নিজের চোখে দেখে তারপর ইনভেস্ট করবেন।",
    "terms.6": "আপডেট পাবেন প্রতি মাসে WhatsApp গ্রুপে, আর ওয়েবসাইটে প্রতিদিন।",
    "terms.pay": "লেনদেনের মাধ্যম:",
    "pay.bkash": "বিকাশ",
    "pay.nagad": "নগদ",
    "pay.bank": "ব্যাংক ট্রান্সফার",
    "terms.license": "কোম্পানি নিবন্ধন ও ট্রেড লাইসেন্স প্রক্রিয়াধীন — শীঘ্রই যুক্ত হবে।",
    "join.eyebrow": "যোগ দিন",
    "join.title": "ইনভেস্টর বা খামারী — ফর্ম পূরণ করুন",
    "join.sub": "ফর্ম পূরণ করলেই হবে — গাংচিল টিম আপনার সাথে যোগাযোগ করবে।",
    "join.tabInvestor": "ইনভেস্টর হিসেবে",
    "join.tabFarmer": "খামারী হিসেবে",
    "form.name": "আপনার নাম",
    "form.namePh": "নাম লিখুন",
    "form.phone": "ফোন নম্বর",
    "form.phonePh": "যেমন: 01XXXXXXXXX",
    "form.project": "কোন প্রজেক্টে ইনভেস্ট করবেন",
    "form.projectPh": "প্রজেক্ট বেছে নিন",
    "form.amount": "কত টাকা ইনভেস্ট করবেন",
    "form.amountPh": "যেমন: ৫০০০০",
    "form.farmType": "কীসের খামার",
    "form.farmTypePh": "খামারের ধরন বেছে নিন",
    "form.land": "জমির পরিমাণ ও ঠিকানা",
    "form.landPh": "যেমন: ২ বিঘা, সাতক্ষীরা",
    "form.submit": "জমা দিন",
    "form.sending": "পাঠানো হচ্ছে…",
    "form.ok": "ধন্যবাদ! আপনার তথ্য পেয়েছি। গাংচিল টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।",
    "form.error": "দুঃখিত, এখন ফর্ম জমা দেওয়া যাচ্ছে না। সরাসরি যোগাযোগ করুন — ফোন: 01909-787087।",
    "form.phoneError": "সঠিক ফোন নম্বর দিন — যেমন: 01XXXXXXXXX",
    "farmTypes": ["চিংড়ির ঘের", "গরু ও ছাগলের খামার", "আম বাগান", "মুরগির ফার্ম", "কৃষি", "সবজি", "অন্যান্য"],
    "ceo.eyebrow": "আমাদের সম্পর্কে",
    "ceo.title": "গাংচিলের পেছনের মানুষ",
    "ceo.name": "তৌকির আহমেদ",
    "ceo.role": "প্রতিষ্ঠাতা ও সিইও, গাংচিল",
    "ceo.quote": "“খামারীর পরিশ্রম আর ইনভেস্টরের আস্থা — এই দুইয়ের মাঝখানে দাঁড়িয়ে গাংচিল কাজ করে।”",
    "ceo.text": "গাংচিলের লক্ষ্য একটাই — গ্রামের খামারীর কাছে শহরের ইনভেস্টরের টাকা পৌঁছে দেওয়া, আর দুই পক্ষই যেন লাভের ভাগ পায় তা দেখভাল করা।",
    "ceo.contact": "যোগাযোগ:",
    "footer.about": "গাংচিল একটি কৃষি ফিনটেক প্ল্যাটফর্ম — ইনভেস্টর আর খামারীকে এক জায়গায় আনে।",
    "footer.contact": "যোগাযোগ",
    "footer.address": "সাতক্ষীরা, বাংলাদেশ",
    "footer.privacy": "গোপনীয়তা নীতি",
    "footer.terms": "শর্তাবলী",
    "footer.rights": "© ২০২৬ গাংচিল — সর্বস্বত্ব সংরক্ষিত",
    "brand.name": "গাংচিল",
    "nav.market": "বাজার",
    "modal.close": "বন্ধ করুন",
    "proj.details": "বিস্তারিত দেখুন",
    "proj.dWhat": "এই প্রজেক্ট সম্পর্কে",
    "proj.dSpend": "টাকা কীভাবে খরচ হবে",
    "proj.dSteps": "ধাপ",
    "proj.dFarmer": "খামারী",
    "proj.dSplit": "লাভের ভাগ: খামারী ৬০%, ইনভেস্টর ২৫%, গাংচিল ১৫% — প্রজেক্টের আসল লাভের উপর, নির্দিষ্ট কোনো রিটার্ন নয়।",
    "proj.dDemo": "ডেমো বিবরণ — লঞ্চের আগে মালিক আসল বিবরণ বসাবেন।",
    "market.eyebrow": "বেচা-কেনা",
    "market.title": "গাংচিল বাজার",
    "market.sub": "খামারীরা এখানে তাদের পণ্য রাখেন — চিংড়ি, মুরগি, গরু, আম। কিনতে চাইলে আবেদন করুন।",
    "market.sell": "বিক্রি করতে চাই",
    "market.buy": "কিনতে চাই",
    "market.seller": "বিক্রেতা",
    "market.quantity": "পরিমাণ",
    "market.price": "দাম",
    "market.location": "জায়গা",
    "market.demoNote": "ডেমো তালিকা — আসল পণ্যের তালিকা এখানে দেখা যাবে।",
    "market.empty": "এখনো কোনো পণ্য নেই — প্রথমে আপনিই বিক্রি করুন!",
    "buy.title": "এই পণ্যটি কিনতে চাই",
    "buy.qty": "কতটুকু নিতে চান",
    "buy.qtyPh": "যেমন: ১০ কেজি",
    "buy.msg": "বার্তা (ঐচ্ছিক)",
    "buy.msgPh": "বিক্রেতাকে কিছু বলতে চাইলে লিখুন",
    "buy.ok": "আপনার কেনার আবেদন পাঠানো হয়েছে। বিক্রেতা আপনার সাথে যোগাযোগ করবেন।",
    "sell.title": "বিক্রির জন্য পণ্য দিন",
    "sell.ptitle": "পণ্যের নাম",
    "sell.ptitlePh": "যেমন: টাটকা চিংড়ি",
    "sell.cat": "ধরন",
    "sell.qty": "পরিমাণ",
    "sell.qtyPh": "যেমন: ৫০ কেজি",
    "sell.price": "দাম",
    "sell.pricePh": "যেমন: ৯৫০ টাকা/কেজি",
    "sell.loc": "জায়গা",
    "sell.locPh": "যেমন: সাতক্ষীরা",
    "sell.desc": "বিবরণ",
    "sell.descPh": "পণ্য সম্পর্কে সংক্ষেপে লিখুন",
    "sell.ok": "আপনার পণ্য তালিকায় যোগ হয়েছে। ক্রেতারা আপনার সাথে যোগাযোগ করবেন।",
    "marketCats": ["চিংড়ি", "গরু-ছাগল", "মুরগি", "আম", "সবজি", "ধান", "অন্যান্য"],
    "auth.login": "লগইন",
    "auth.signup": "সাইন আপ",
    "auth.logout": "লগআউট",
    "auth.tabLogin": "লগইন",
    "auth.tabSignup": "সাইন আপ",
    "auth.email": "ইমেইল",
    "auth.emailPh": "আপনার ইমেইল লিখুন",
    "auth.password": "পাসওয়ার্ড",
    "auth.passwordPh": "পাসওয়ার্ড লিখুন",
    "auth.name": "আপনার নাম",
    "auth.namePh": "নাম লিখুন",
    "auth.role": "আমি…",
    "auth.roleMember": "মেম্বার",
    "auth.roleMemberD": "পণ্য কিনতে চাই",
    "auth.roleInvestor": "ইনভেস্টর",
    "auth.roleInvestorD": "প্রজেক্টে ইনভেস্ট করতে চাই",
    "auth.roleFarmer": "খামারী",
    "auth.roleFarmerD": "পণ্য বিক্রি ও খামার করতে চাই",
    "auth.checkEmail": "অ্যাকাউন্ট তৈরি হয়েছে! ইমেইল চেক করে কনফার্ম করুন, তারপর লগইন করুন।",
    "auth.errInvalid": "ভুল ইমেইল বা পাসওয়ার্ড। আবার চেষ্টা করুন।",
    "auth.errExists": "এই ইমেইলে ইতিমধ্যে অ্যাকাউন্ট আছে। লগইন করুন।",
    "auth.errShortPw": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth.errGeneric": "কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।",
    "auth.unavailable": "লগইন এখন করা যাচ্ছে না। পরে আবার চেষ্টা করুন।",
    "auth.needLogin": "কিনতে হলে লগইন করুন।",
    "auth.needLoginSell": "বিক্রি করতে হলে লগইন করুন।",
    "auth.farmerOnly": "বিক্রি শুধু খামারী অ্যাকাউন্টের জন্য। পণ্য দিতে খামারী হিসাবে সাইন আপ করুন।"
  },
  en: {
    "nav.projects": "Projects",
    "nav.how": "How it works",
    "nav.profit": "Profit share",
    "nav.join": "Join",
    "hero.eyebrow": "Project Alpha — Agri-Fintech Platform",
    "hero.title": "Farms and investment — on one platform",
    "hero.sub": "You invest, the farmer farms, and Gangchil takes care of everything. Everyone shares the farm's profit.",
    "hero.cta1": "See the projects",
    "hero.cta2": "I want to invest",
    "hero.chip1": "Written agreement & stamp",
    "hero.chip2": "Visit and see for yourself",
    "hero.chip3": "Monthly WhatsApp updates",
    "hero.start": "All projects start: January 2027",
    "hero.tagline": "Invest in farms — share the harvest",
    "stats.title": "Everything in the open — the Gangchil dashboard",
    "stats.sub": "How many farmers, how many investors, how much invested — every number is visible here.",
    "stats.farmers": "Farmers",
    "stats.investors": "Investors",
    "stats.invested": "Total invested (BDT)",
    "stats.projects": "Projects",
    "stats.note": "Numbers are updated regularly.",
    "how.eyebrow": "How it works",
    "how.title": "Three parties, one platform",
    "how.sub": "Gangchil sits in the middle and organises everything — the investor provides the money, the farmer does the work, Gangchil looks after it all.",
    "how.1t": "The investor invests",
    "how.1d": "Choose a project and invest. There is a written agreement with stamp.",
    "how.2t": "The farmer farms",
    "how.2d": "The farmer works the land — shrimp, cattle, mango, chicken, paddy, vegetables. The farming stays in the farmer's hands.",
    "how.3t": "Gangchil handles everything",
    "how.3d": "The platform delivers the money to the farmer, keeps the accounts, sends updates, and shares out the profit.",
    "split.eyebrow": "Profit share",
    "split.title": "When there is profit, it is shared like this",
    "split.sub": "A project's profit is split three ways — the biggest share goes to the farmer.",
    "split.farmer": "Farmer",
    "split.investor": "Investor",
    "split.platform": "Gangchil",
    "split.note": "The investor's 25% means 25% of the project's actual profit — it is not a fixed return. Whatever profit the project makes, the investor gets 25% of it. Less profit means a smaller payout.",
    "split.loss": "If a project makes a loss, the investor and Gangchil bear it — not the farmer.",
    "proj.eyebrow": "Our projects",
    "proj.title": "Which project will you invest in?",
    "proj.sub": "Every project is separate — pick the one you like and invest in it. The profit % is approximate, not fixed.",
    "proj.budget": "Budget",
    "proj.duration": "Duration",
    "proj.location": "Location",
    "proj.return": "Approx. profit",
    "proj.returnNote": "Approximate — not fixed",
    "proj.months": "months",
    "proj.lakh": "lakh BDT",
    "proj.invest": "I want to invest in this project",
    "proj.start": "Starts: January 2027",
    "terms.eyebrow": "Investment terms",
    "terms.title": "Know this before you invest",
    "terms.1": "Minimum investment is ৳5,000 — there is no maximum.",
    "terms.2": "Invest in each project separately — choose the project you like.",
    "terms.3": "Profit is paid when the project completes — a 4-month project pays in 4 months, a 12-month one in 12.",
    "terms.4": "Written agreement, paperwork and stamp — everything on paper.",
    "terms.5": "You can visit in person and see the project yourself — see it with your own eyes, then invest.",
    "terms.6": "Updates every month in a WhatsApp group, and daily on this website.",
    "terms.pay": "Payment methods:",
    "pay.bkash": "bKash",
    "pay.nagad": "Nagad",
    "pay.bank": "Bank transfer",
    "terms.license": "Company registration and trade licence are in progress — coming soon.",
    "join.eyebrow": "Join",
    "join.title": "Investor or farmer — fill in the form",
    "join.sub": "Just fill in the form — the Gangchil team will contact you.",
    "join.tabInvestor": "As an investor",
    "join.tabFarmer": "As a farmer",
    "form.name": "Your name",
    "form.namePh": "Enter your name",
    "form.phone": "Phone number",
    "form.phonePh": "e.g. 01XXXXXXXXX",
    "form.project": "Which project will you invest in",
    "form.projectPh": "Choose a project",
    "form.amount": "How much will you invest",
    "form.amountPh": "e.g. 50000",
    "form.farmType": "What kind of farm",
    "form.farmTypePh": "Choose a farm type",
    "form.land": "Land size and location",
    "form.landPh": "e.g. 2 bigha, Satkhira",
    "form.submit": "Submit",
    "form.sending": "Sending…",
    "form.ok": "Thank you! We received your details. The Gangchil team will contact you soon.",
    "form.error": "Sorry, the form cannot be submitted right now. Please contact us directly — phone: 01909-787087.",
    "form.phoneError": "Enter a valid phone number — e.g. 01XXXXXXXXX",
    "farmTypes": ["Shrimp gher", "Cow & goat farm", "Mango orchard", "Chicken farm", "Agriculture", "Vegetables", "Other"],
    "ceo.eyebrow": "About us",
    "ceo.title": "The person behind Gangchil",
    "ceo.name": "Toukir Ahmed",
    "ceo.role": "Founder & CEO, Gangchil",
    "ceo.quote": "“A farmer's hard work and an investor's trust — Gangchil stands between the two and makes it work.”",
    "ceo.text": "Gangchil has one goal — to carry the city investor's money to the village farmer, and to look after the profit share of both sides.",
    "ceo.contact": "Contact:",
    "footer.about": "Gangchil is an agri-fintech platform — it brings investors and farmers together in one place.",
    "footer.contact": "Contact",
    "footer.address": "Satkhira, Bangladesh",
    "footer.privacy": "Privacy policy",
    "footer.terms": "Terms",
    "footer.rights": "© 2026 Gangchil — All rights reserved",
    "brand.name": "Gangchil",
    "nav.market": "Marketplace",
    "modal.close": "Close",
    "proj.details": "View details",
    "proj.dWhat": "About this project",
    "proj.dSpend": "How the money is spent",
    "proj.dSteps": "Steps",
    "proj.dFarmer": "Farmer",
    "proj.dSplit": "Profit share: farmer 60%, investor 25%, Gangchil 15% — of the project's actual profit, not a fixed return.",
    "proj.dDemo": "Demo details — the owner will replace these with real project details before launch.",
    "market.eyebrow": "Buy & sell",
    "market.title": "Gangchil Marketplace",
    "market.sub": "Farmers list their products here — shrimp, chicken, cattle, mango. Apply to buy what you need.",
    "market.sell": "Sell a product",
    "market.buy": "I want to buy",
    "market.seller": "Seller",
    "market.quantity": "Quantity",
    "market.price": "Price",
    "market.location": "Location",
    "market.demoNote": "Demo listings — real products will appear here.",
    "market.empty": "No products listed yet — be the first to sell!",
    "buy.title": "Buy this product",
    "buy.qty": "How much do you want?",
    "buy.qtyPh": "e.g. 10 kg",
    "buy.msg": "Message (optional)",
    "buy.msgPh": "Write anything for the seller",
    "buy.ok": "Your buy request has been sent. The seller will contact you.",
    "sell.title": "List a product for sale",
    "sell.ptitle": "Product name",
    "sell.ptitlePh": "e.g. Fresh shrimp",
    "sell.cat": "Category",
    "sell.qty": "Quantity",
    "sell.qtyPh": "e.g. 50 kg",
    "sell.price": "Price",
    "sell.pricePh": "e.g. ৳950/kg",
    "sell.loc": "Location",
    "sell.locPh": "e.g. Satkhira",
    "sell.desc": "Description",
    "sell.descPh": "Describe the product briefly",
    "sell.ok": "Your product has been listed. Buyers will contact you.",
    "marketCats": ["Shrimp", "Cattle & goat", "Chicken", "Mango", "Vegetables", "Paddy", "Other"],
    "auth.login": "Login",
    "auth.signup": "Sign up",
    "auth.logout": "Logout",
    "auth.tabLogin": "Login",
    "auth.tabSignup": "Sign up",
    "auth.email": "Email",
    "auth.emailPh": "Enter your email",
    "auth.password": "Password",
    "auth.passwordPh": "Enter your password",
    "auth.name": "Your name",
    "auth.namePh": "Enter your name",
    "auth.role": "I am a…",
    "auth.roleMember": "Member",
    "auth.roleMemberD": "I want to buy products",
    "auth.roleInvestor": "Investor",
    "auth.roleInvestorD": "I want to invest in projects",
    "auth.roleFarmer": "Farmer",
    "auth.roleFarmerD": "I want to sell products and farm",
    "auth.checkEmail": "Account created! Please check your email to confirm, then log in.",
    "auth.errInvalid": "Wrong email or password. Please try again.",
    "auth.errExists": "This email already has an account. Please log in.",
    "auth.errShortPw": "Password must be at least 6 characters.",
    "auth.errGeneric": "Something went wrong. Please try again.",
    "auth.unavailable": "Login is unavailable right now. Please try again later.",
    "auth.needLogin": "Please log in to buy.",
    "auth.needLoginSell": "Please log in to sell.",
    "auth.farmerOnly": "Selling is for farmer accounts only. Sign up as a farmer to list products."
  }
};

let lang = "en";
try { lang = localStorage.getItem("gangchil-lang") || "en"; } catch (e) { lang = "en"; }

/* বাংলা সংখ্যা */
function bnDigits(s) {
  return String(s).replace(/[0-9]/g, d => "০১২৩৪৫৬৭৮৯"[+d]);
}
function fmtNum(n) { return lang === "bn" ? bnDigits(n) : String(n); }
function fmtMoney(n) {
  if (lang === "bn") return bnDigits(n.toLocaleString("en-IN"));
  return n.toLocaleString("en-IN");
}
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

/* ---------- ভাষা প্রয়োগ ---------- */
function applyLang() {
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  // লাভের ভাগের % আর ধাপের নম্বর ভাষা অনুযায়ী (বাংলা সংখ্যা/ইংরেজি সংখ্যা)
  document.querySelectorAll("[data-pct]").forEach(el => {
    el.textContent = fmtNum(el.dataset.pct) + "%";
  });
  document.querySelectorAll(".step .num").forEach(el => {
    if (el.dataset.num) el.textContent = fmtNum(el.dataset.num);
  });
  // ভাষা বদলের বোতামে সবসময় অন্য ভাষার নাম দেখাবে
  // (ইংরেজি মোডে "বাংলা", বাংলা মোডে "English")
  const langBtn = document.getElementById("lang-btn");
  if (langBtn) langBtn.textContent = lang === "en" ? "বাংলা" : "English";
  renderStats();
  renderProjects();
  renderFormOptions();
  renderListings();
  // প্রজেক্টের বিস্তারিত মোডাল খোলা থাকলে নতুন ভাষায় আবার দেখাবে
  if (openProjectId) renderProjectModal(openProjectId);
  try { localStorage.setItem("gangchil-lang", lang); } catch (e) {}
}

/* ---------- ড্যাশবোর্ড (হাইব্রিড) ---------- */
// অগ্রাধিকার: data.js-এর override (null নয় এমন মান) >
// Supabase public_stats ভিউয়ের live সংখ্যা > data.js-এর সংখ্যা।
function renderStats() {
  const d = GANGCHIL_DATA.dashboard;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const ov = d.override || {};
  const show = (farmers, investors, invested) => {
    set("stat-farmers", fmtNum(ov.farmers ?? farmers));
    set("stat-investors", fmtNum(ov.investors ?? investors));
    set("stat-invested", fmtMoney(ov.totalInvested ?? invested));
    set("stat-projects", fmtNum(d.projects));
  };
  show(d.farmers, d.investors, d.totalInvested);
  if (typeof SUPABASE_URL === "undefined" || !SUPABASE_URL || !SUPABASE_ANON_KEY) return;
  fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/public_stats?select=*&limit=1", {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + SUPABASE_ANON_KEY }
  })
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      const row = Array.isArray(data) ? data[0] : data;
      if (!row) return;
      show(
        row.farmers ?? row.total_farmers ?? d.farmers,
        row.investors ?? row.total_investors ?? d.investors,
        row.total_invested ?? row.totalInvested ?? d.totalInvested
      );
    })
    .catch(() => { /* live সংখ্যা না এলে data.js-এর সংখ্যাই থাকবে */ });
}

/* ---------- প্রজেক্ট কার্ড ---------- */
function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  grid.innerHTML = GANGCHIL_DATA.projects.map(p => {
    const name = p.name[lang];
    const desc = p.desc[lang];
    const ret = fmtNum(p.ret[0]) + "–" + fmtNum(p.ret[1]) + "%";
    return `
    <article class="card">
      <img src="${p.img}" alt="${name}" loading="lazy">
      <div class="card-body">
        <h3>${name}</h3>
        <p class="desc">${desc}</p>
        <div class="facts">
          <div class="fact"><small>${t("proj.budget")}</small><b>${fmtNum(p.budgetLakh)} ${t("proj.lakh")}</b></div>
          <div class="fact"><small>${t("proj.duration")}</small><b>${fmtNum(p.months)} ${t("proj.months")}</b></div>
        </div>
        <div class="return-pill">${ret}<small>${t("proj.returnNote")}</small></div>
        <button class="btn btn-ghost" data-details="${p.id}">${t("proj.details")}</button>
        <button class="btn btn-green" data-invest="${p.id}">${t("proj.invest")}</button>
        <p class="start">${t("proj.start")}</p>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-details]").forEach(btn => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.details));
  });
  grid.querySelectorAll("[data-invest]").forEach(btn => {
    btn.addEventListener("click", () => {
      showTab("investor");
      const sel = document.getElementById("inv-project");
      if (sel) sel.value = btn.dataset.invest;
      document.getElementById("join").scrollIntoView?.({ behavior: "smooth" });
    });
  });
}

/* ---------- ফর্মের অপশন ---------- */
function renderFormOptions() {
  const sel = document.getElementById("inv-project");
  if (sel) {
    const cur = sel.value;
    sel.innerHTML = `<option value="" disabled ${cur ? "" : "selected"}>${t("form.projectPh")}</option>` +
      GANGCHIL_DATA.projects.map(p => `<option value="${p.id}">${p.name[lang]}</option>`).join("");
    if (cur) sel.value = cur;
  }
  const fsel = document.getElementById("farmer-type");
  if (fsel) {
    const cur = fsel.value;
    fsel.innerHTML = `<option value="" disabled ${cur ? "" : "selected"}>${t("form.farmTypePh")}</option>` +
      I18N[lang].farmTypes.map(ft => `<option value="${ft}">${ft}</option>`).join("");
    if (cur) fsel.value = cur;
  }
  const scat = document.getElementById("sell-cat");
  if (scat) {
    const cur = scat.value;
    scat.innerHTML = I18N[lang].marketCats.map(c => `<option value="${c}">${c}</option>`).join("");
    if (cur) scat.value = cur;
  }
}

/* ---------- মোডাল (সাধারণ) ---------- */
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
  if (id === "project-modal") openProjectId = null;
  if (!document.querySelector(".modal-backdrop.open")) document.body.style.overflow = "";
}
function closeAllModals() {
  document.querySelectorAll(".modal-backdrop.open").forEach(m => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

/* ---------- প্রজেক্টের বিস্তারিত মোডাল ---------- */
let openProjectId = null;
function renderProjectModal(id) {
  const p = GANGCHIL_DATA.projects.find(x => x.id === id);
  const body = document.getElementById("project-modal-body");
  if (!p || !body || !p.details) return;
  const d = p.details[lang] || p.details.en;
  const ret = fmtNum(p.ret[0]) + "–" + fmtNum(p.ret[1]) + "%";
  body.innerHTML = `
    <img class="modal-img" src="${p.img}" alt="${p.name[lang]}">
    <h3>${p.name[lang]}</h3>
    <p class="desc">${p.desc[lang]}</p>
    <p><span class="demo-badge">${t("proj.dDemo")}</span></p>
    <div class="facts">
      <div class="fact"><small>${t("proj.budget")}</small><b>${fmtNum(p.budgetLakh)} ${t("proj.lakh")}</b></div>
      <div class="fact"><small>${t("proj.duration")}</small><b>${fmtNum(p.months)} ${t("proj.months")}</b></div>
      <div class="fact"><small>${t("proj.return")}</small><b>${ret}</b></div>
    </div>
    <h4>${t("proj.dWhat")}</h4>
    <p>${d.what}</p>
    <h4>${t("proj.dSpend")}</h4>
    <ul class="modal-list">${d.spend.map(s => `<li>${s}</li>`).join("")}</ul>
    <h4>${t("proj.dSteps")}</h4>
    <ol class="modal-list">${d.steps.map(s => `<li>${s}</li>`).join("")}</ol>
    <h4>${t("proj.dFarmer")}</h4>
    <p>${d.farmer}</p>
    <div class="note-box">${t("proj.dSplit")}</div>
    <button class="btn btn-green" style="width:100%; margin-top:16px;" data-invest="${p.id}">${t("proj.invest")}</button>`;
  body.querySelector("[data-invest]").addEventListener("click", () => {
    closeAllModals();
    showTab("investor");
    const sel = document.getElementById("inv-project");
    if (sel) sel.value = p.id;
    document.getElementById("join").scrollIntoView?.({ behavior: "smooth" });
  });
}
function openProjectModal(id) {
  openProjectId = id;
  renderProjectModal(id);
  openModal("project-modal");
}

/* ---------- বাজার (মার্কেটপ্লেস) ---------- */
// live তালিকা আগে দেখাবে; না থাকলে/না এলে data.js-এর ডেমো তালিকা।
let currentListings = [];
let buyListing = null;
function pickLang(v) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[lang] || v.en || v.bn || "";
}
function normalizeListing(row) {
  // Supabase সারি (সব স্ট্রিং) বা data.js ডেমো (bn/en অবজেক্ট) — দুটোই চলবে
  return {
    id: row.id,
    title: pickLang(row.title),
    cat: pickLang(row.category || row.cat),
    qty: pickLang(row.quantity || row.qty),
    price: pickLang(row.price),
    loc: pickLang(row.location || row.loc),
    seller: pickLang(row.seller_name || row.seller)
  };
}
function renderListings() {
  const grid = document.getElementById("listing-grid");
  const note = document.getElementById("market-demo-note");
  if (!grid) return;
  const list = currentListings.length ? currentListings : GANGCHIL_DATA.marketDemo.map(normalizeListing);
  const isDemo = !currentListings.length;
  if (note) note.style.display = isDemo ? "" : "none";
  if (!list.length) {
    grid.innerHTML = `<p class="lead">${t("market.empty")}</p>`;
    return;
  }
  grid.innerHTML = list.map(l => `
    <article class="card listing-card">
      <div class="card-body">
        <span class="chip listing-cat">${l.cat}</span>
        <h3>${l.title}</h3>
        <div class="listing-meta">
          <div><small>${t("market.quantity")}</small><b>${l.qty}</b></div>
          <div><small>${t("market.price")}</small><b>${l.price}</b></div>
          <div><small>${t("market.location")}</small><b>${l.loc}</b></div>
          <div><small>${t("market.seller")}</small><b>${l.seller}</b></div>
        </div>
        <button class="btn btn-green" data-buy="${l.id}">${t("market.buy")}</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-buy]").forEach(btn => {
    btn.addEventListener("click", () => {
      const l = list.find(x => String(x.id) === String(btn.dataset.buy));
      if (l) onBuy(l);
    });
  });
}
async function loadListings() {
  renderListings(); // আগে ডেমো দেখাবে, live এলে বদলে যাবে
  if (typeof SUPABASE_URL === "undefined" || !SUPABASE_URL || !SUPABASE_ANON_KEY) return;
  try {
    const res = await fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/listings?select=*&order=created_at.desc", {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + SUPABASE_ANON_KEY }
    });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length) {
      currentListings = rows.map(normalizeListing);
      renderListings();
    }
  } catch (e) { /* live তালিকা না এলে ডেমোই থাকবে */ }
}

/* ---------- লগইন / সাইন আপ (Supabase Auth) ---------- */
const supa = (typeof window !== "undefined" && window.supabase && typeof SUPABASE_URL !== "undefined" && SUPABASE_URL && SUPABASE_ANON_KEY)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;
let currentUser = null; // { id, email, name, role }
function roleLabel(role) {
  if (role === "investor") return t("auth.roleInvestor");
  if (role === "farmer") return t("auth.roleFarmer");
  return t("auth.roleMember");
}
function setUser(u) {
  currentUser = u ? {
    id: u.id,
    email: u.email,
    name: (u.user_metadata && u.user_metadata.name) || "",
    role: (u.user_metadata && u.user_metadata.role) || "member"
  } : null;
  renderAuthArea();
}
function renderAuthArea() {
  const out = document.getElementById("auth-logged-out");
  const inn = document.getElementById("auth-logged-in");
  const chip = document.getElementById("user-chip");
  if (!out || !inn) return;
  out.style.display = currentUser ? "none" : "";
  inn.style.display = currentUser ? "" : "none";
  if (currentUser && chip) {
    chip.textContent = (currentUser.name || currentUser.email) + " · " + roleLabel(currentUser.role);
  }
}
function showAuthTab(which) {
  document.querySelectorAll("[data-authtab]").forEach(b => {
    b.classList.toggle("active", b.dataset.authtab === which);
  });
  const lf = document.getElementById("form-login");
  const sf = document.getElementById("form-signup");
  if (lf) lf.classList.toggle("hidden", which !== "login");
  if (sf) sf.classList.toggle("hidden", which !== "signup");
}
function openAuth(tab, note) {
  showAuthTab(tab || "login");
  const n = document.getElementById("auth-note");
  if (n) { n.textContent = note || ""; n.classList.toggle("show", !!note); }
  openModal("auth-modal");
}
function authErrorMsg(err) {
  const msg = String((err && err.message) || "");
  if (/invalid login credentials/i.test(msg)) return t("auth.errInvalid");
  if (/user already registered/i.test(msg)) return t("auth.errExists");
  if (/password should be at least 6/i.test(msg)) return t("auth.errShortPw");
  return t("auth.errGeneric");
}
async function refreshAuth() {
  if (!supa) return;
  try {
    const { data } = await supa.auth.getSession();
    setUser(data && data.session ? data.session.user : null);
  } catch (e) { /* সেশন না মিললে লগআউট অবস্থাই থাকবে */ }
}

/* ---------- কেনা / বিক্রি (লগইন লাগবে) ---------- */
function onBuy(listing) {
  if (!currentUser) { openAuth("login", t("auth.needLogin")); return; }
  buyListing = listing;
  const info = document.getElementById("buy-product");
  if (info) info.textContent = listing.title + " — " + listing.price;
  const nameEl = document.getElementById("buy-name");
  const phoneEl = document.getElementById("buy-phone");
  if (nameEl && currentUser.name) nameEl.value = currentUser.name;
  if (phoneEl) phoneEl.value = "";
  openModal("buy-modal");
}
function onSellClick() {
  if (!currentUser) { openAuth("login", t("auth.needLoginSell")); return; }
  if (currentUser.role !== "farmer") {
    const n = document.getElementById("sell-note");
    if (n) { n.textContent = t("auth.farmerOnly"); n.classList.add("show"); }
    document.getElementById("marketplace").scrollIntoView?.({ behavior: "smooth" });
    return;
  }
  const n = document.getElementById("sell-note");
  if (n) n.classList.remove("show");
  const nameEl = document.getElementById("sell-name");
  if (nameEl && currentUser.name) nameEl.value = currentUser.name;
  openModal("sell-modal");
}

/* ---------- ট্যাব ---------- */
function showTab(which) {
  document.querySelectorAll(".tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === which);
  });
  document.getElementById("form-investor").classList.toggle("hidden", which !== "investor");
  document.getElementById("form-farmer").classList.toggle("hidden", which !== "farmer");
}

/* ---------- শুরু ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("lang-btn");
  if (langBtn) langBtn.addEventListener("click", () => { lang = lang === "en" ? "bn" : "en"; applyLang(); });
  document.querySelectorAll(".tabs button").forEach(b => {
    b.addEventListener("click", () => showTab(b.dataset.tab));
  });
  // ---------- ফর্ম জমা: Supabase ----------
  // বাংলাদেশি ফোন: 01XXXXXXXXX (১১ সংখ্যা, 01 দিয়ে শুরু),
  // +880 প্রিফিক্সও চলবে। স্পেস/ড্যাশ উপেক্ষা করা হয়।
  const BD_PHONE = /^(?:\+880|880|0)1[3-9]\d{8}$/;
  function validPhone(raw) {
    return BD_PHONE.test(String(raw || "").replace(/[\s-]/g, ""));
  }
  function normalisePhone(raw) {
    let p = String(raw || "").replace(/[\s-]/g, "");
    if (p.startsWith("+880")) p = "0" + p.slice(4);
    else if (p.startsWith("880")) p = "0" + p.slice(3);
    return p;
  }
  async function submitForm(form, table, payload) {
    const btn = form.querySelector("button[type=submit]");
    const ok = form.querySelector(".form-ok");
    const err = form.querySelector(".form-err");
    const showErr = msg => { if (err) { err.textContent = msg; err.classList.add("show"); } };
    if (err) err.classList.remove("show");
    if (ok) ok.classList.remove("show");
    // হানিপট: "website" ঘর ভরা থাকলে স্প্যাম — নীরবে বাতিল
    // (ধন্যবাদের বার্তা দেখিয়ে, কিন্তু কিছু পাঠানো হয় না)।
    const hp = form.querySelector('input[name="website"]');
    if (hp && hp.value.trim()) {
      if (ok) ok.classList.add("show");
      form.reset();
      return true;
    }
    // ডেমো মোডে কোনো তথ্য সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না।
    if (btn) btn.disabled = true;
    if (ok) { ok.textContent = lang === "bn" ? "ডেমো সফল: কোনো তথ্য পাঠানো বা সংরক্ষণ করা হয়নি।" : "Demo complete: no information was sent or stored."; ok.classList.add("show"); }
    form.reset();
    if (btn) btn.disabled = false;
    return true;
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = t("form.sending");
    try {
      const res = await fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/" + table, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: "Bearer " + SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Supabase insert failed: " + res.status);
      if (ok) ok.classList.add("show");
      form.reset();
      return true;
    } catch (e) {
      showErr(t("form.error"));
      return false;
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }
  function phoneGuard(form, phoneEl) {
    if (validPhone(phoneEl.value)) return true;
    const err = form.querySelector(".form-err");
    if (err) { err.textContent = t("form.phoneError"); err.classList.add("show"); }
    phoneEl.focus();
    return false;
  }
  const invForm = document.getElementById("form-investor");
  if (invForm) invForm.addEventListener("submit", e => {
    e.preventDefault();
    const phoneEl = document.getElementById("inv-phone");
    if (!phoneGuard(invForm, phoneEl)) return;
    submitForm(invForm, "investors", {
      name: document.getElementById("inv-name").value.trim(),
      phone: normalisePhone(phoneEl.value),
      project: document.getElementById("inv-project").value,
      amount: parseInt(document.getElementById("inv-amount").value, 10) || null
    });
  });
  const farmerForm = document.getElementById("form-farmer");
  if (farmerForm) farmerForm.addEventListener("submit", e => {
    e.preventDefault();
    const phoneEl = document.getElementById("farmer-phone");
    if (!phoneGuard(farmerForm, phoneEl)) return;
    submitForm(farmerForm, "farmers", {
      name: document.getElementById("farmer-name").value.trim(),
      phone: normalisePhone(phoneEl.value),
      farm_type: document.getElementById("farmer-type").value,
      land_size: document.getElementById("farmer-land").value.trim(),
      location: document.getElementById("farmer-land").value.trim()
    });
  });

  // ---------- মোডাল বন্ধ করা ----------
  document.querySelectorAll("[data-close]").forEach(b => {
    b.addEventListener("click", () => closeModal(b.dataset.close));
  });
  document.querySelectorAll(".modal-backdrop").forEach(bd => {
    bd.addEventListener("click", e => { if (e.target === bd) closeModal(bd.id); });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAllModals(); });

  // ---------- লগইন / সাইন আপ ----------
  document.querySelectorAll("[data-authtab]").forEach(b => {
    b.addEventListener("click", () => showAuthTab(b.dataset.authtab));
  });
  const loginBtn = document.getElementById("login-btn");
  if (loginBtn) loginBtn.addEventListener("click", () => openAuth("login"));
  const signupBtn = document.getElementById("signup-btn");
  if (signupBtn) signupBtn.addEventListener("click", () => openAuth("signup"));
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", async () => {
    if (supa) { try { await supa.auth.signOut(); } catch (e) {} }
    setUser(null);
  });
  const loginForm = document.getElementById("form-login");
  if (loginForm) loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const err = loginForm.querySelector(".form-err");
    const ok = loginForm.querySelector(".form-ok");
    if (err) err.classList.remove("show");
    if (ok) ok.classList.remove("show");
    if (err) { err.textContent = lang === "bn" ? "ডেমো মোডে লগইন/সাইনআপ চালু নেই।" : "Login and sign-up are disabled in demo mode."; err.classList.add("show"); } return;
    const btn = loginForm.querySelector("button[type=submit]");
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = t("form.sending");
    try {
      const { data, error } = await supa.auth.signInWithPassword({
        email: document.getElementById("login-email").value.trim(),
        password: document.getElementById("login-password").value
      });
      if (error) throw error;
      setUser(data.user);
      loginForm.reset();
      closeAllModals();
    } catch (er) {
      if (err) { err.textContent = authErrorMsg(er); err.classList.add("show"); }
    } finally { btn.disabled = false; btn.textContent = orig; }
  });
  const signupForm = document.getElementById("form-signup");
  if (signupForm) signupForm.addEventListener("submit", async e => {
    e.preventDefault();
    const err = signupForm.querySelector(".form-err");
    const ok = signupForm.querySelector(".form-ok");
    if (err) err.classList.remove("show");
    if (ok) ok.classList.remove("show");
    if (!supa) { if (err) { err.textContent = t("auth.unavailable"); err.classList.add("show"); } return; }
    const role = (signupForm.querySelector('input[name="role"]:checked') || {}).value || "member";
    const btn = signupForm.querySelector("button[type=submit]");
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = t("form.sending");
    try {
      const { data, error } = await supa.auth.signUp({
        email: document.getElementById("signup-email").value.trim(),
        password: document.getElementById("signup-password").value,
        options: { data: { name: document.getElementById("signup-name").value.trim(), role } }
      });
      if (error) throw error;
      if (data && data.session) {
        setUser(data.user);
        signupForm.reset();
        closeAllModals();
      } else {
        if (ok) { ok.textContent = t("auth.checkEmail"); ok.classList.add("show"); }
        signupForm.reset();
      }
    } catch (er) {
      if (err) { err.textContent = authErrorMsg(er); err.classList.add("show"); }
    } finally { btn.disabled = false; btn.textContent = orig; }
  });

  // ---------- বাজার: বিক্রি + কেনার ফর্ম ----------
  const sellBtn = document.getElementById("sell-btn");
  if (sellBtn) sellBtn.addEventListener("click", onSellClick);
  const buyForm = document.getElementById("form-buy");
  if (buyForm) buyForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!buyListing) return;
    const phoneEl = document.getElementById("buy-phone");
    if (!phoneGuard(buyForm, phoneEl)) return;
    submitForm(buyForm, "buy_requests", {
      listing_id: buyListing.id,
      buyer_name: document.getElementById("buy-name").value.trim(),
      buyer_phone: normalisePhone(phoneEl.value),
      buyer_role: currentUser.role,
      quantity: document.getElementById("buy-qty").value.trim(),
      message: document.getElementById("buy-msg").value.trim()
    });
  });
  const sellForm = document.getElementById("form-sell");
  if (sellForm) sellForm.addEventListener("submit", e => {
    e.preventDefault();

    const phoneEl = document.getElementById("sell-phone");
    if (!phoneGuard(sellForm, phoneEl)) return;
    submitForm(sellForm, "listings", {
      seller_name: document.getElementById("sell-name").value.trim(),
      seller_phone: normalisePhone(phoneEl.value),
      seller_role: "farmer",
      title: document.getElementById("sell-title").value.trim(),
      category: document.getElementById("sell-cat").value,
      quantity: document.getElementById("sell-qty").value.trim(),
      price: document.getElementById("sell-price").value.trim(),
      location: document.getElementById("sell-loc").value.trim(),
      description: document.getElementById("sell-desc").value.trim(),
      status: "active"
    }).then(ok => { if (ok) setTimeout(loadListings, 800); });
  });

  // ---------- সেশন + বাজারের তালিকা ----------
  // Authentication is intentionally disabled in this public demo build.
  setUser(null);
  if (false && supa && supa.auth && supa.auth.onAuthStateChange) {
    supa.auth.onAuthStateChange((_event, session) => {
      setUser(session ? session.user : null);
    });
  }
  loadListings();
  applyLang();
});
