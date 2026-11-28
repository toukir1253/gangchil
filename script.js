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
    "hero.eyebrow": "কৃষি প্ল্যাটফর্ম — ইন্টারঅ্যাকটিভ ডেমো",
    "hero.title": "কৃষি উদ্যোগ ও ডিজিটাল সংযোগ — এক প্ল্যাটফর্মে",
    "hero.sub": "কৃষক, উৎপাদন ও বাজারকে এক প্ল্যাটফর্মে আনার একটি পরীক্ষামূলক ধারণা।",
    "hero.cta1": "প্রজেক্ট দেখুন",
    "hero.cta2": "ডেমো সম্পর্কে জানুন",
    "hero.chip1": "নমুনা প্রকল্পের তথ্য",
    "hero.chip2": "ধারণাভিত্তিক প্রদর্শনী",
    "hero.chip3": "নমুনা অগ্রগতি",
    "hero.start": "প্রকল্পের তথ্যগুলো নমুনা",
    "hero.tagline": "কৃষি উদ্যোগের জন্য একটি ডিজিটাল সংযোগ",
    "stats.title": "সবকিছু খোলাখুলি — গাংচিল ড্যাশবোর্ড",
    "stats.sub": "ড্যাশবোর্ডে প্রদর্শিত সব সংখ্যা নমুনা; কোনো বাস্তব বিনিয়োগ বা ব্যবহারকারীর তথ্য নয়।",
    "stats.farmers": "খামারী",
    "stats.investors": "ইনভেস্টর",
    "stats.invested": "মোট ইনভেস্ট (টাকা)",
    "stats.projects": "প্রজেক্ট",
    "stats.note": "নমুনা ডেটা; লাইভ আপডেট নয়।",
    "how.eyebrow": "কীভাবে কাজ করে",
    "how.title": "তিন পক্ষ, একটাই প্ল্যাটফর্ম",
    "how.sub": "গাংচিল মাঝখানে থেকে সবকিছু সাজায় — ইনভেস্টর টাকা দেন, খামারী কাজ করেন, গাংচিল সব দেখভাল করে।",
    "how.1t": "অংশগ্রহণকারী প্রকল্প বেছে নেবেন",
    "how.1d": "ডেমোতে প্রকল্পের বিবরণ ও নমুনা বাজেট দেখবেন।",
    "how.2t": "খামারী খামার করবেন",
    "how.2d": "খামারী জমিতে কাজ করবেন — চিংড়ি, গরু, আম, মুরগি, ধান, সবজি। খামারের কাজ খামারীর হাতে।",
    "how.3t": "গাংচিল সব দেখবে",
    "how.3d": "ভবিষ্যৎ প্ল্যাটফর্মে হিসাব ও অগ্রগতি দেখানোর ধারণা এখানে তুলে ধরা হয়েছে।",
    "split.eyebrow": "লাভের ভাগ",
    "split.title": "লাভ বণ্টনের একটি নমুনা কাঠামো",
    "split.sub": "প্রজেক্টের লাভ তিন ভাগে ভাগ হয় — সবচেয়ে বড় ভাগ খামারীর।",
    "split.farmer": "খামারী",
    "split.investor": "ইনভেস্টর",
    "split.platform": "গাংচিল",
    "split.note": "উদাহরণ: নিট লাভ ১,০০,০০০ টাকা হলে ৬০:২৫:১৫ অনুপাতে যথাক্রমে ৬০,০০০, ২৫,০০০ ও ১৫,০০০ টাকা। এটি কেবল গণনার নমুনা, আয়ের প্রতিশ্রুতি নয়।",
    "split.loss": "লোকসান, দায় ও ঝুঁকি ভবিষ্যতের লিখিত চুক্তিতে নির্ধারণ করতে হবে; এই ডেমো কোনো নিশ্চয়তা দেয় না।",
    "proj.eyebrow": "আমাদের প্রজেক্ট",
    "proj.title": "কোন প্রকল্পের ধারণাটি দেখতে চান?",
    "proj.sub": "প্রকল্পের বিবরণ, বাজেট ও সম্ভাব্য ফলাফলের সব তথ্য প্রদর্শনীর জন্য; যাচাইকৃত প্রস্তাব নয়।",
    "proj.budget": "বাজেট",
    "proj.duration": "মেয়াদ",
    "proj.location": "জায়গা",
    "proj.return": "আনুমানিক লাভ",
    "proj.returnNote": "আনুমানিক — নির্দিষ্ট নয়",
    "proj.months": "মাস",
    "proj.lakh": "লাখ টাকা",
    "proj.invest": "প্রকল্পের বিস্তারিত দেখুন",
    "proj.start": "শুরু: জানুয়ারি ২০২৭",
    "terms.eyebrow": "ইনভেস্টের নিয়ম",
    "terms.title": "ডেমো ব্যবহারের আগে জেনে নিন",
    "terms.1": "এই ডেমোতে কোনো বিনিয়োগ গ্রহণ করা হয় না।",
    "terms.2": "প্রকল্পের বাজেট ও বিবরণ নমুনা তথ্য।",
    "terms.3": "লাভ, লোকসান বা মেয়াদের কোনো নিশ্চয়তা দেওয়া হচ্ছে না।",
    "terms.4": "কোনো চুক্তি বা আর্থিক দায় এই ডেমো থেকে তৈরি হয় না।",
    "terms.5": "ছবি ও প্রকল্পের বিবরণ নমুনা; বাস্তব পরিদর্শনের নিশ্চয়তা নয়।",
    "terms.6": "লাইভ আপডেট বা WhatsApp সেবা এই সংস্করণে চালু নেই।",
    "terms.pay": "ভবিষ্যৎ পেমেন্ট ব্যবস্থা (চালু নয়):",
    "pay.bkash": "বিকাশ",
    "pay.nagad": "নগদ",
    "pay.bank": "ব্যাংক ট্রান্সফার",
    "terms.license": "এটি ডেমো প্রকল্প; কোনো নিবন্ধন, লাইসেন্স বা বিনিয়োগ-গ্রহণের দাবি করা হচ্ছে না।",
    "join.eyebrow": "যোগ দিন",
    "join.title": "ইন্টারঅ্যাকটিভ ডেমো ফর্ম",
    "join.sub": "ফর্ম জমা দিয়ে শুধু স্ক্রিনে ডেমো প্রতিক্রিয়া দেখুন; কোনো তথ্য পাঠানো বা সংরক্ষণ করা হয় না।",
    "join.tabInvestor": "বিনিয়োগকারী হিসেবে (ডেমো)",
    "join.tabFarmer": "খামারী হিসেবে",
    "form.name": "আপনার নাম",
    "form.namePh": "নাম লিখুন",
    "form.phone": "ফোন নম্বর",
    "form.phonePh": "যেমন: 01XXXXXXXXX",
    "form.project": "কোন প্রজেক্টে ইনভেস্ট করবেন",
    "form.projectPh": "প্রজেক্ট বেছে নিন",
    "form.amount": "নমুনা বিনিয়োগের পরিমাণ (শুধু ডেমো)",
    "form.amountPh": "যেমন: ৫০০০০ (নমুনা)",
    "form.farmType": "কীসের খামার",
    "form.farmTypePh": "খামারের ধরন বেছে নিন",
    "form.land": "জমির পরিমাণ ও ঠিকানা",
    "form.landPh": "যেমন: ২ বিঘা, সাতক্ষীরা",
    "form.submit": "ডেমো জমা দিন",
    "form.sending": "পাঠানো হচ্ছে…",
    "form.ok": "ডেমো সফল: কোনো তথ্য সার্ভারে পাঠানো বা সংরক্ষণ করা হয়নি।",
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
    "market.sub": "নমুনা পণ্য ও বাজারের অভিজ্ঞতা দেখানোর জন্য এই অংশটি তৈরি। কোনো অর্ডার নেওয়া হয় না।",
    "market.sell": "পণ্য তালিকার ডেমো দেখুন",
    "market.buy": "কিনতে চাই",
    "market.seller": "বিক্রেতা",
    "market.quantity": "পরিমাণ",
    "market.price": "দাম",
    "market.location": "জায়গা",
    "market.demoNote": "সব পণ্য ও দাম নমুনা; বাস্তব বিক্রয় নয়।",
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
    "hero.title": "Agriculture and digital collaboration — on one platform",
    "hero.sub": "You invest, the farmer farms, and Gangchil takes care of everything. Everyone shares the farm's profit.",
    "hero.cta1": "See the projects",
    "hero.cta2": "I want to invest",
    "hero.chip1": "Written agreement & stamp",
    "hero.chip2": "Visit and see for yourself",
    "hero.chip3": "Monthly WhatsApp updates",
    "hero.start": "All projects start: January 2027",
    "hero.tagline": "A digital connection for agricultural ventures",
    "stats.title": "Everything in the open — the Gangchil dashboard",
    "stats.sub": "How many farmers, how many investors, how much invested — every number is visible here.",
    "stats.farmers": "Farmers",
    "stats.investors": "Investors",
    "stats.invested": "Total invested (BDT)",
    "stats.projects": "Projects",
    "stats.note": "Sample data only; no live updates.",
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
    "split.loss": "Losses, liabilities and risk allocation require a future written agreement; this demo provides no guarantee.",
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
    "terms.license": "This is a demo project; no registration, licence or investment acceptance is claimed.",
    "join.eyebrow": "Join",
    "join.title": "Investor or farmer — fill in the form",
    "join.sub": "Submit the form to see a demo response only; no information is sent or stored.",
    "join.tabInvestor": "As an investor (demo)",
    "join.tabFarmer": "As a farmer",
    "form.name": "Your name",
    "form.namePh": "Enter your name",
    "form.phone": "Phone number",
    "form.phonePh": "e.g. 01XXXXXXXXX",
    "form.project": "Which project will you invest in",
    "form.projectPh": "Choose a project",
    "form.amount": "Sample amount (demo only)",
    "form.amountPh": "e.g. 50000 (sample)",
    "form.farmType": "What kind of farm",
    "form.farmTypePh": "Choose a farm type",
    "form.land": "Land size and location",
    "form.landPh": "e.g. 2 bigha, Satkhira",
    "form.submit": "Submit demo",
    "form.sending": "Sending…",
    "form.ok": "Demo complete: no information was sent to or stored on a server.",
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
    "market.sub": "Sample products illustrate the marketplace experience. No orders are accepted.",
    "market.sell": "Preview listing demo",
    "market.buy": "I want to buy",
    "market.seller": "Seller",
    "market.quantity": "Quantity",
    "market.price": "Price",
    "market.location": "Location",
    "market.demoNote": "All products and prices are samples, not real offers.",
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


/* ---------- প্রকল্পভিত্তিক নমুনা পরিকল্পনা ---------- */
const PROJECT_PLANS = {
 shrimp:{phase:["ঘের প্রস্তুতি","পোনা ছাড়ার পর পরিচর্যা","হারভেস্ট ও বিক্রি"],cost:[["ঘের লিজ ও প্রস্তুতি",20],["পোনা",18],["খাবার ও পরিচর্যা",42],["শ্রমিক, ওষুধ ও পানি ব্যবস্থাপনা",20]],risk:["ভাইরাস/রোগে মৃত্যু","লবণাক্ততা ও পানির মানের পরিবর্তন","বাজারদর কমে যাওয়া"],sales:130,expense:100},
 "cow-goat":{phase:["শেড ও পশু নির্বাচন","পালন ও স্বাস্থ্য ব্যবস্থাপনা","দুধ/বাচ্চা/পশু বিক্রি"],cost:[["পশু ক্রয়",55],["শেড ও সরঞ্জাম",15],["খাদ্য",20],["চিকিৎসা ও শ্রম",10]],risk:["রোগ ও মৃত্যুঝুঁকি","খাদ্যের দাম বৃদ্ধি","বাজারদর ওঠানামা"],sales:125,expense:100},
 mango:{phase:["জমি ও চারা প্রস্তুতি","পরিচর্যা ও ফল ধারণ","ফসল সংগ্রহ ও বিক্রি"],cost:[["জমি লিজ ও প্রস্তুতি",15],["চারা",20],["সার-সেচ ও পরিচর্যা",35],["শ্রম ও পরিবহন",30]],risk:["প্রতিকূল আবহাওয়া","পোকামাকড় ও রোগ","ফলন/দাম কমে যাওয়া"],sales:125,expense:100},
 chicken:{phase:["ঘর ও বাচ্চা প্রস্তুতি","খাদ্য, টিকা ও পালন","বিক্রি ও ব্যাচ সমাপ্তি"],cost:[["ঘর ও সরঞ্জাম",20],["বাচ্চা",15],["খাদ্য",50],["টিকা, শ্রম ও অন্যান্য",15]],risk:["বার্ড ফ্লু/সংক্রামক রোগ","খাদ্যের দাম বৃদ্ধি","বাজারে অতিরিক্ত সরবরাহ"],sales:128,expense:100},
 agriculture:{phase:["জমি ও বীজ প্রস্তুতি","সেচ, সার ও পরিচর্যা","ফসল কাটা ও বিক্রি"],cost:[["জমি লিজ",15],["বীজ",10],["সার ও কীটনাশক",30],["সেচ, শ্রম ও পরিবহন",45]],risk:["বন্যা/খরা/অতিবৃষ্টি","পোকামাকড়","ফসলের বাজারদর কমে যাওয়া"],sales:122,expense:100},
 vegetables:{phase:["জমি ও বীজতলা প্রস্তুতি","চাষ ও পরিচর্যা","ধাপে ধাপে সংগ্রহ ও বিক্রি"],cost:[["জমি প্রস্তুতি",15],["বীজ ও চারা",15],["সার-সেচ ও পরিচর্যা",35],["শ্রম ও পরিবহন",35]],risk:["আবহাওয়া ও রোগবালাই","দ্রুত পচনশীলতা","দাম ওঠানামা"],sales:125,expense:100}
};
function money(n){return "৳"+Math.round(n||0).toLocaleString("en-IN");}
function renderInvestorDemo(){
 const sel=document.getElementById("investor-project-select"), amount=document.getElementById("investor-budget");
 if(!sel||!amount)return;
 const old=sel.value;
 sel.innerHTML=GANGCHIL_DATA.projects.map(p=>'<option value="'+p.id+'">'+p.name.bn+' — '+p.budgetLakh+' লাখ</option>').join("");
 if(old)sel.value=old;
 const p=GANGCHIL_DATA.projects.find(x=>x.id===sel.value)||GANGCHIL_DATA.projects[0], n=Math.max(0,Number(amount.value)||0), plan=PROJECT_PLANS[p.id];
 const percent=Math.min(100,n/(p.budgetLakh*100000)*100);
 document.getElementById("investor-allocation").innerHTML='<div class="facts"><div class="fact"><small>নির্বাচিত প্রকল্পের নমুনা বাজেট</small><b>'+money(p.budgetLakh*100000)+'</b></div><div class="fact"><small>আপনার নমুনা বরাদ্দ</small><b>'+money(n)+'</b></div><div class="fact"><small>বাজেটের অংশ</small><b>'+percent.toFixed(1)+'%</b></div></div><div class="progress-track"><span style="width:'+percent+'%"></span></div><p class="demo-note">বরাদ্দটি প্রকল্পের মোট নমুনা বাজেটের তুলনায় দেখানো হয়েছে।</p>';
 document.getElementById("investor-progress").innerHTML='<ol class="progress-list">'+plan.phase.map((x,i)=>'<li class="'+(i===0?'current':'')+'"><b>পর্যায় '+(i+1)+'</b><span>'+x+'</span><small>'+(i===0?'নমুনা বর্তমান ধাপ': 'পরবর্তী নমুনা ধাপ')+'</small></li>').join("")+'</ol>';
}
function renderTransparency(){
 const sales=Math.max(0,Number(document.getElementById("sample-sales")?.value)||0), cost=Math.max(0,Number(document.getElementById("sample-cost")?.value)||0), net=sales-cost, el=document.getElementById("transparency-result");
 if(!el)return;
 if(net>=0)el.innerHTML='<div class="facts"><div class="fact"><small>নিট ফল</small><b>'+money(net)+'</b></div><div class="fact"><small>খামারি ৬০%</small><b>'+money(net*.60)+'</b></div><div class="fact"><small>বিনিয়োগকারী ২৫%</small><b>'+money(net*.25)+'</b></div><div class="fact"><small>গাংচিল ১৫%</small><b>'+money(net*.15)+'</b></div></div><p class="demo-note">এটি নিট লাভের বণ্টন; মূলধন ফেরত/কর/অন্যান্য দায়ের নিয়ম এখানে অন্তর্ভুক্ত নয়।</p>';
 else el.innerHTML='<div class="risk-notes"><b>নমুনা লোকসান: '+money(Math.abs(net))+'</b><p>বিক্রয় খরচের চেয়ে কম। লাভ নেই, তাই ৬০:২৫:১৫ বণ্টন প্রযোজ্য নয়। লোকসান কার দায় হবে তা লিখিত চুক্তিতে নির্ধারণ করতে হবে।</p></div>';
}

let lang = "bn";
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
  renderProjects(); renderInvestorDemo(); renderTransparency();
  renderFormOptions();
  renderListings(); renderInvestorDemo(); renderTransparency();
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
    <h4>বাজেটের নমুনা বণ্টন</h4><ul class="modal-list">${PROJECT_PLANS[p.id].cost.map(x=>'<li>'+x[0]+' — '+fmtNum(x[1])+'% ('+money(p.budgetLakh*100000*x[1]/100)+')</li>').join("")}</ul>
    <h4>পর্যায় ও মেয়াদ</h4><p>${fmtNum(p.months)} মাস — ${PROJECT_PLANS[p.id].phase.join(" → ")}</p>
    <h4>ঝুঁকি</h4><ul class="modal-list">${PROJECT_PLANS[p.id].risk.map(x=>'<li>'+x+'</li>').join("")}</ul>
    <h4>সম্ভাব্য আয়-ব্যয়ের নমুনা</h4><p>বাজেট ${money(p.budgetLakh*100000)}; নমুনা বিক্রয় ${money(p.budgetLakh*100000*PROJECT_PLANS[p.id].sales/100)}; নমুনা খরচ ${money(p.budgetLakh*100000*PROJECT_PLANS[p.id].expense/100)}; সম্ভাব্য নিট ${money(p.budgetLakh*100000*(PROJECT_PLANS[p.id].sales-PROJECT_PLANS[p.id].expense)/100)}। প্রকৃত ফল ভিন্ন হতে পারে।</p>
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
    seller: pickLang(row.seller_name || row.seller),
    image: row.image_url || row.image || ""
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
  const q=(document.getElementById("market-search")?.value||"").toLowerCase(), cat=document.getElementById("market-category")?.value||"", loc=document.getElementById("market-location")?.value||"";
  const filtered=list.filter(l=>(!q||(l.title+" "+l.loc+" "+l.cat).toLowerCase().includes(q))&&(!cat||l.cat===cat)&&(!loc||l.loc===loc));
  const cats=[...new Set(list.map(l=>l.cat))],locs=[...new Set(list.map(l=>l.loc))];
  const cs=document.getElementById("market-category"),ls=document.getElementById("market-location");
  if(cs&&cs.options.length<=1){cats.forEach(x=>cs.add(new Option(x,x)));}
  if(ls&&ls.options.length<=1){locs.forEach(x=>ls.add(new Option(x,x)));}
  grid.innerHTML = filtered.map(l => `
    <article class="card listing-card">
      <img src="${l.image || marketImage(l.cat)}" alt="${l.title}" loading="lazy"><div class="card-body">
        <span class="chip listing-cat">${l.cat}</span>
        <h3>${l.title}</h3>
        <div class="listing-meta">
          <div><small>${t("market.quantity")}</small><b>${l.qty}</b></div>
          <div><small>${t("market.price")}</small><b>${l.price}</b></div>
          <div><small>${t("market.location")}</small><b>${l.loc}</b></div>
          <div><small>${t("market.seller")}</small><b>${l.seller}</b></div>
        </div>
        <button class="btn btn-ghost" data-detail="${l.id}">বিস্তারিত</button><button class="btn btn-green" data-buy="${l.id}">${t("market.buy")}</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-detail]").forEach(btn=>btn.addEventListener("click",()=>{const l=filtered.find(x=>String(x.id)===String(btn.dataset.detail));if(l)openListingDetail(l);}));
  grid.querySelectorAll("[data-buy]").forEach(btn => {
    btn.addEventListener("click", () => {
      const l = list.find(x => String(x.id) === String(btn.dataset.buy));
      if (l) onBuy(l);
    });
  });
}
function marketImage(cat){if(/চিংড়ি|Shrimp/i.test(cat))return "assets/project-shrimp-2.jpg";if(/গরু|Cattle/i.test(cat))return "assets/project-cow-goat-2.jpg";if(/মুরগি|Chicken/i.test(cat))return "assets/project-chicken-2.jpg";if(/আম|Mango/i.test(cat))return "assets/project-mango-2.jpg";if(/সবজি|Vegetable/i.test(cat))return "assets/project-vegetables.jpg";return "assets/project-agriculture.jpg";}
function openListingDetail(l){const body=document.getElementById("listing-modal-body");if(!body)return;body.innerHTML='<img class="modal-img" src="'+(l.image||marketImage(l.cat))+'" alt="'+l.title+'"><span class="chip">'+l.cat+'</span><h3>'+l.title+'</h3><div class="listing-meta"><div><small>দাম</small><b>'+l.price+'</b></div><div><small>পরিমাণ</small><b>'+l.qty+'</b></div><div><small>অবস্থান</small><b>'+l.loc+'</b></div><div><small>বিক্রেতা</small><b>'+l.seller+'</b></div></div><p class="demo-note">পণ্যের তথ্য নমুনা; বাস্তব অর্ডার গ্রহণ করা হয় না।</p>';openModal("listing-modal");}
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
  buyListing = listing;
  const info = document.getElementById("buy-product");
  if (info) info.textContent = listing.title + " — " + listing.price;
  const nameEl = document.getElementById("buy-name");
  const phoneEl = document.getElementById("buy-phone");
  if (nameEl && currentUser && currentUser.name) nameEl.value = currentUser.name;
  if (phoneEl) phoneEl.value = "";
  openModal("buy-modal");
}
function onSellClick() {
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
 ["investor-project-select","investor-budget"].forEach(id=>document.getElementById(id)?.addEventListener("input",renderInvestorDemo));
 document.getElementById("investor-project-select")?.addEventListener("change",renderInvestorDemo);
 ["sample-sales","sample-cost"].forEach(id=>document.getElementById(id)?.addEventListener("input",renderTransparency));
 ["market-search","market-category","market-location"].forEach(id=>document.getElementById(id)?.addEventListener("input",renderListings));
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
    if (err) err.classList.remove("show");
    if (ok) {
      ok.textContent = lang === "bn"
        ? "ডেমো সফল: কোনো তথ্য সার্ভারে পাঠানো বা সংরক্ষণ করা হয়নি।"
        : "Demo complete: no information was sent to or stored on a server.";
      ok.classList.add("show");
    }
    if (btn) btn.disabled = true;
    form.reset();
    if (btn) btn.disabled = false;
    return true;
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
