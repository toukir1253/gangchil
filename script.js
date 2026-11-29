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
    "nav.verify": "যাচাই",
    "verify.eyebrow": "আস্থা ও যাচাই",
    "verify.title": "যাচাই কীভাবে হয়",
    "verify.sub": "এক টাকাও ইনভেস্ট করার আগে নিজে সব যাচাই করে নিন।",
    "verify.1t": "সরেজমিনে এসে দেখুন",
    "verify.1d": "ইনভেস্ট করার আগে নিজের চোখে খামার বা প্রজেক্ট দেখে যান।",
    "verify.2t": "প্রজেক্ট আর খামারী যাচাই করুন",
    "verify.2d": "কোন খামারী কী করে, প্রজেক্টের বাজেট আর মেয়াদ দেখে নিন।",
    "verify.3t": "লিখিত চুক্তি",
    "verify.3d": "টাকা দেওয়ার আগে স্ট্যাম্পে লিখিত চুক্তি হবে।",
    "verify.4t": "ইনভেস্ট করুন",
    "verify.4d": "বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে ইনভেস্ট করুন।",
    "verify.5t": "মাসিক আপডেট",
    "verify.5d": "মাসে একবার WhatsApp আপডেট, আর ওয়েবসাইট নিয়মিত আপডেট হয়।",
    "split.eyebrow": "লাভের ভাগ",
    "split.title": "লাভ হলে ভাগ হবে এভাবে",
    "split.sub": "প্রজেক্টের লাভ তিন ভাগে ভাগ হয় — সবচেয়ে বড় ভাগ খামারীর।",
    "split.farmer": "খামারী",
    "split.investor": "ইনভেস্টর",
    "split.platform": "গাংচিল",
    "split.donutCenter": "লাভের ভাগ",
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
    "footer.about": "গাংচিল একটি কৃষি ফিনটেক প্ল্যাটফর্ম — ইনভেস্টর আর খামারীকে এক জায়গায় আনে।",
    "footer.contact": "যোগাযোগ",
    "footer.quick": "দ্রুত লিংক",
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
    "market.sub": "এখানকার সবকিছু আসে আমাদের নিজের খামার থেকে — চিংড়ি, মুরগি, গরু, আম, মধু আর তেল। আমাদের খামারিরা চাষ করেন, আমরা পৌঁছে দিই।",
    "market.ownFarmTitle": "আমাদের নিজের খামার থেকে — তাজা আর অরিজিনাল",
    "market.ownFarmText": "এখানকার সবকিছু আসে আমাদের নিজের খামার থেকে — আমাদের খামারিরা চাষ করেন, গাংচিল পৌঁছে দেয়। মাঝখানে কেউ নেই, কোনো প্রিজারভেটিভ নেই।",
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
    "marketCats": ["চিংড়ি", "গরু-ছাগল", "মুরগি", "আম", "সবজি", "ধান", "তেল", "মধু", "অন্যান্য"],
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
    "auth.farmerOnly": "বিক্রি শুধু খামারী অ্যাকাউন্টের জন্য। পণ্য দিতে খামারী হিসাবে সাইন আপ করুন।",
    "inv.eyebrow": "বিনিয়োগকারীর অভিজ্ঞতা",
    "inv.title": "নমুনা ইনভেস্ট করে দেখুন",
    "inv.sub": "প্রজেক্ট বেছে নমুনা বরাদ্দ দিন এবং বরাদ্দ কেমন দেখাবে তা দেখুন। এখানে কোনো টাকা নেওয়া হয় না।",
    "inv.project": "প্রকল্প নির্বাচন",
    "inv.budget": "আপনার মোট নমুনা বরাদ্দ (টাকা)",
    "inv.progress": "প্রকল্পের নমুনা অগ্রগতি",
    "inv.note": "অগ্রগতির ধাপগুলো কেবল প্রদর্শনের জন্য; কোনো বাস্তব প্রকল্পের লাইভ রিপোর্ট নয়।",
    "inv.selBudget": "নির্বাচিত প্রকল্পের নমুনা বাজেট",
    "inv.yourAlloc": "আপনার নমুনা বরাদ্দ",
    "inv.share": "বাজেটের অংশ",
    "inv.allocNote": "বরাদ্দটি প্রকল্পের মোট নমুনা বাজেটের তুলনায় দেখানো হয়েছে।",
    "inv.phase": "পর্যায়",
    "inv.currentPhase": "নমুনা বর্তমান ধাপ",
    "inv.nextPhase": "পরবর্তী নমুনা ধাপ",
    "calc.title": "স্বচ্ছতা যাচাই — নমুনা হিসাব",
    "calc.sub": "প্রকল্পের মোট বিক্রয় থেকে পরিচালন খরচ বাদ দিয়ে নিট লাভ/লোকসান নির্ণয় করুন। ৬০:২৫:১৫ ভাগ কেবল নিট লাভ থাকলেই প্রযোজ্য হবে।",
    "calc.sales": "মোট বিক্রয় (টাকা)",
    "calc.cost": "মোট খরচ (টাকা)",
    "calc.net": "নিট ফল",
    "calc.note": "এটি নিট লাভের বণ্টন; মূলধন ফেরত/কর/অন্যান্য দায়ের নিয়ম এখানে অন্তর্ভুক্ত নয়।",
    "calc.loss": "নমুনা লোকসান",
    "calc.lossText": "বিক্রয় খরচের চেয়ে কম। লাভ নেই, তাই ৬০:২৫:১৫ বণ্টন প্রযোজ্য নয়। লোকসান কার দায় হবে তা লিখিত চুক্তিতে নির্ধারণ করতে হবে।",
    "calc.riskTitle": "ঝুঁকি ও লোকসানের নিয়ম:",
    "calc.risk": "বিক্রয় কমে যাওয়া, রোগ/পোকা, আবহাওয়া, বাজারদর, পরিবহন ও সংরক্ষণ ব্যয় বাড়তে পারে। লোকসান হলে এই লাভ-বণ্টন সূত্রে কোনো পক্ষের লাভ দেখানো হবে না; কে কী ক্ষতি বহন করবে তা বাস্তব চুক্তিতে স্পষ্ট করতে হবে।",
    "market.searchPh": "পণ্যের নাম বা অবস্থান খুঁজুন",
    "market.allCat": "সব ক্যাটাগরি",
    "market.allLoc": "সব অবস্থান",
    "market.detail": "বিস্তারিত",
    "market.listNote": "পণ্যের তথ্য নমুনা; বাস্তব অর্ডার গ্রহণ করা হয় না।",
    "proj.planCost": "বাজেটের নমুনা বণ্টন",
    "proj.phases": "পর্যায় ও মেয়াদ",
    "proj.risks": "ঝুঁকি",
    "proj.sampleIO": "সম্ভাব্য আয়-ব্যয়ের নমুনা",
    "proj.sampleBudget": "বাজেট",
    "proj.sampleSales": "নমুনা বিক্রয়",
    "proj.sampleCost": "নমুনা খরচ",
    "proj.sampleNet": "সম্ভাব্য নিট",
    "proj.sampleIOTxt": "প্রকৃত ফল ভিন্ন হতে পারে।",
    "nav.upcoming": "আসন্ন ধরা",
    "nav.blog": "ব্লগ",
    "nav.contact": "যোগাযোগ",
    "stock.title": "টাটকা মাছের স্টক — এখনই পাওয়া যাচ্ছে",
    "stock.sub": "গাংচিলের নিজের স্টক — সরাসরি ঘাট আর খামার থেকে। দাম কেজি প্রতি।",
    "stock.farmTitle": "খামারের পণ্য",
    "stock.available": "এখন পাওয়া যাচ্ছে",
    "stock.coming": "শীঘ্রই আসছে",
    "stock.status": "অবস্থা",
    "up.eyebrow": "আসন্ন ধরা",
    "up.title": "পরের ধরা — আগেই বুক করুন",
    "up.sub": "জোয়ার-ভাটা অনুযায়ী ধরা হয় — আগে বুক করলে আপনার ভাগ রাখা থাকে।",
    "up.note": "তারিখ ও বুকিংয়ের হার মালিকের যাচাই সাপেক্ষে।",
    "up.tide": "জোয়ার",
    "up.arrives": "আসবে",
    "up.expected": "আশা করা হচ্ছে",
    "up.minOrder": "সর্বনিম্ন অর্ডার",
    "up.booked": "বুকড",
    "up.price": "আশা করা দাম",
    "up.book": "আগে থেকে বুক করুন",
    "demand.title": "খুঁজে পাচ্ছেন না?",
    "demand.text": "কোন মাছ, কোন গ্রেড, কতটুকু লাগবে — জানিয়ে দিন, আমরা খুঁজে দেবো। রেস্তোরাঁ আর প্রতিষ্ঠানের জন্য।",
    "demand.btn": "যা লাগবে জানান",
    "sellCta.title": "মাছ বা ফসল বিক্রি করতে চান?",
    "sellCta.sub": "খামারী বা জেলে — আপনার পণ্যের সঠিক দাম, দ্রুত পরিবহন আর সময়মতো পেমেন্ট গাংচিলের দায়িত্ব।",
    "sellCta.p1t": "সঠিক দাম",
    "sellCta.p1d": "বাজারের স্বচ্ছ রেটে আপনার পণ্যের দাম ঠিক হয়।",
    "sellCta.p2t": "দ্রুত পরিবহন",
    "sellCta.p2d": "ঘাট থেকে কোল্ড-চেইনে তুলে নিই — পণ্য তাজা থাকে।",
    "sellCta.p3t": "সময়মতো পেমেন্ট",
    "sellCta.p3d": "বাকি রাখা হয় না — দ্রুত আর নিরাপদ পেমেন্ট।",
    "sellCta.btn1": "আমার মাছ বিক্রি করতে চাই",
    "sellCta.btn2": "কেনাকাটা টিমের সাথে কথা বলুন",
    "ops.eyebrow": "আমাদের কাজ",
    "ops.title": "খামার থেকে ভোক্তা পর্যন্ত — সবকিছু আমরাই করি",
    "ops.sub": "মাছ, চিংড়ি, আম, সবজি, মুরগি, গরু, ধান — যা-ই হোক, প্রতিটা ধাপ গাংচিলের হাতে।",
    "ops.areasTitle": "আমাদের কাজের ক্ষেত্র",
    "mis.eyebrow": "আমাদের লক্ষ্য",
    "mis.title": "কেন গাংচিল",
    "mis.1t": "খামারী আর জেলের ন্যায্য স্বীকৃতি",
    "mis.1d": "মাঝখানের লোক ছাড়া সরাসরি খামারী আর জেলের কাছ থেকে নিই — তাদের পরিশ্রমের সঠিক দাম তারা পান।",
    "mis.2t": "স্বচ্ছ সাপ্লাই চেইন",
    "mis.2d": "কোনো লুকোচুরি নেই — গ্রেডিং খোলাখুলি, দাম খোলাখুলি, হিসাব খোলাখুলি।",
    "mis.3t": "কোল্ড চেইনের নিশ্চয়তা",
    "mis.3d": "বরফ আর সঠিক তাপমাত্রায় মাছ রাখা হয় — কোনো ক্ষতিকর কেমিক্যাল নেই।",
    "mis.badge": "১০০% প্রিজারভেটিভমুক্ত",
    "faq.eyebrow": "প্রশ্নোত্তর",
    "faq.title": "জানতে চান? এখানে উত্তর আছে",
    "blog.eyebrow": "ব্লগ",
    "blog.title": "জেনে রাখুন — মাছ আর খামার নিয়ে",
    "blog.sub": "ছোট ছোট গাইড — তাজা মাছ চেনা, কোল্ড চেইন, শুঁটকি রাখা।",
    "blog.searchPh": "ব্লগ খুঁজুন…",
    "blog.all": "সবগুলো",
    "blog.cat.coldchain": "কোল্ড চেইন",
    "blog.cat.hilsa": "ইলিশ",
    "blog.cat.guide": "কেনার গাইড",
    "blog.cat.logistics": "লজিস্টিকস",
    "blog.cat.dried": "শুঁটকি",
    "blog.read": "পড়ুন",
    "blog.empty": "এই বিষয়ে এখনো কোনো লেখা নেই।",
    "ct.eyebrow": "যোগাযোগ",
    "ct.title": "আমাদের সাথে কথা বলুন",
    "ct.sub": "অর্ডার, বুকিং বা যেকোনো প্রশ্ন — ফোন করুন, ইমেইল করুন, বা নিচের ফর্মে লিখুন।",
    "ct.hotline": "হটলাইন",
    "ct.emergency": "জরুরি",
    "ct.email": "ইমেইল",
    "ct.office": "হেড অফিস",
    "ct.hubs": "হাব",
    "ct.hours": "খোলার সময়",
    "ct.formTitle": "বার্তা পাঠান",
    "ct.name": "আপনার নাম",
    "ct.phone": "মোবাইল নম্বর",
    "ct.msg": "বার্তা",
    "ct.send": "ইমেইল অ্যাপে খুলুন",
    "ct.note": "পাঠাতে চাপ দিলে আপনার ইমেইল অ্যাপ খুলবে — বার্তাটি info@gangchill.com-এ যাবে।",
    "ct.namePh": "নাম লিখুন",
    "ct.phonePh": "যেমন: 01XXXXXXXXX",
    "ct.msgPh": "আপনার বার্তা লিখুন",
    "footer.hotline": "হটলাইন",
    "footer.emergency": "জরুরি",
    "footer.email": "ইমেইল",
    "footer.office": "হেড অফিস",
    "footer.hubs": "হাব",
    "footer.chain": "খামার ও ঘের → সংগ্রহ → কোল্ড-চেইন → বাজার → লাভের ভাগ",
    "team.eyebrow": "নেতৃত্ব",
    "team.title": "গাংচিলের পেছনের মানুষেরা",
    "team.sub": "তিনজন মিলে গাংচিল চালান — সিইও, সিএমও আর পরিচালক।",
    "team.saifName": "শফিকুল আলম সাইফ",
    "team.saifRole": "প্রধান নির্বাহী কর্মকর্তা (সিইও)",
    "team.rubayetName": "রুবায়েত রাহি",
    "team.rubayetRole": "প্রধান বিপণন কর্মকর্তা (সিএমও)",
    "team.toukirName": "তৌকির আহমেদ",
    "team.toukirRole": "পরিচালক",
    "team.saifText": "গাংচিলের সামগ্রিক কৌশল, অংশীদারিত্ব ও প্রবৃদ্ধির নেতৃত্ব দেন — খামার থেকে বাজারের ধারণাটিকে এমন এক ব্যবসায় রূপ দিচ্ছেন যা খামারি ও ইনভেস্টর দুজনেরই কাজে আসে।",
    "team.rubayetText": "বিপণন, ব্র্যান্ডিং ও প্রচারের দায়িত্বে আছেন — গাংচিলের গল্প দেশের ইনভেস্টর ও ক্রেতাদের কাছে পৌঁছে দিচ্ছেন।",
    "team.toukirText": "প্ল্যাটফর্মের দৈনন্দিন কাজ চালান এবং খামারি ও ইনভেস্টরদের মধ্যে সমন্বয় করেন — প্রতিটা প্রজেক্ট যেন দুই পক্ষকেই তাদের লাভের ভাগ ঠিকমতো দেয়, সেটা নিশ্চিত করেন।",
    "team.photoSoon": "ছবি শীঘ্রই আসছে",
    "car.prev": "আগেরটি",
    "car.next": "পরেরটি",
    "car.count": "{a}–{b} / মোট {t}টি",
    "car.countOne": "{a} / মোট {t}টি"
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
    "nav.verify": "Verification",
    "verify.eyebrow": "Trust & verification",
    "verify.title": "How verification works",
    "verify.sub": "Before you invest a taka, check everything yourself.",
    "verify.1t": "Visit in person",
    "verify.1d": "Come and see the farm or project with your own eyes before you invest.",
    "verify.2t": "Check the project and farmer",
    "verify.2d": "See which farmer does what, and the project's budget and timeline.",
    "verify.3t": "Written agreement",
    "verify.3d": "A written agreement on stamp paper before any money moves.",
    "verify.4t": "Invest",
    "verify.4d": "Invest through bKash, Nagad or bank transfer.",
    "verify.5t": "Monthly updates",
    "verify.5d": "Monthly WhatsApp updates, and the website updated regularly.",
    "split.eyebrow": "Profit share",
    "split.title": "When there is profit, it is shared like this",
    "split.sub": "A project's profit is split three ways — the biggest share goes to the farmer.",
    "split.farmer": "Farmer",
    "split.investor": "Investor",
    "split.platform": "Gangchil",
    "split.donutCenter": "Profit share",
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
    "footer.about": "Gangchil is an agri-fintech platform — it brings investors and farmers together in one place.",
    "footer.contact": "Contact",
    "footer.quick": "Quick links",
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
    "market.sub": "Everything here comes fresh from our own farms — shrimp, chicken, cattle, mango, honey and oil. Our farmers grow it, we deliver it.",
    "market.ownFarmTitle": "From our own farms — fresh and original",
    "market.ownFarmText": "Everything here comes fresh from our own farms — grown by our farmers, delivered by Gangchil. No middlemen, no preservatives.",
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
    "marketCats": ["Shrimp", "Cattle & goat", "Chicken", "Mango", "Vegetables", "Paddy", "Oil", "Honey", "Other"],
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
    "auth.farmerOnly": "Selling is for farmer accounts only. Sign up as a farmer to list products.",
    "inv.eyebrow": "Investor experience",
    "inv.title": "Try a sample investment",
    "inv.sub": "Choose a project, enter a sample amount, and see how the allocation would look. No money is taken here.",
    "inv.project": "Choose a project",
    "inv.budget": "Your total sample amount (BDT)",
    "inv.progress": "Sample project progress",
    "inv.note": "The progress steps are shown for display only; this is not a live report of a real project.",
    "inv.selBudget": "Sample budget of the selected project",
    "inv.yourAlloc": "Your sample amount",
    "inv.share": "Share of the budget",
    "inv.allocNote": "The amount is shown against the project's total sample budget.",
    "inv.phase": "Phase",
    "inv.currentPhase": "Sample current step",
    "inv.nextPhase": "Next sample step",
    "calc.title": "Transparency check — sample calculation",
    "calc.sub": "Take a project's total sales, subtract the operating costs, and see the net profit or loss. The 60:25:15 split only applies when there is a net profit.",
    "calc.sales": "Total sales (BDT)",
    "calc.cost": "Total costs (BDT)",
    "calc.net": "Net result",
    "calc.note": "This is the split of net profit; rules about capital return, tax and other liabilities are not included here.",
    "calc.loss": "Sample loss",
    "calc.lossText": "Sales are below costs. There is no profit, so the 60:25:15 split does not apply. Who bears the loss must be set in the written agreement.",
    "calc.riskTitle": "Risk and loss rules:",
    "calc.risk": "Sales can fall, disease or pests can strike, weather can turn, market prices can drop, and transport and storage costs can rise. If there is a loss, this profit-split formula shows no profit for any party; who bears which loss must be clear in the written agreement.",
    "market.searchPh": "Search by product name or place",
    "market.allCat": "All categories",
    "market.allLoc": "All locations",
    "market.detail": "Details",
    "market.listNote": "Product information is a sample; real orders are not accepted.",
    "proj.planCost": "Sample budget split",
    "proj.phases": "Phases and duration",
    "proj.risks": "Risks",
    "proj.sampleIO": "Sample income and costs",
    "proj.sampleBudget": "Budget",
    "proj.sampleSales": "Sample sales",
    "proj.sampleCost": "Sample costs",
    "proj.sampleNet": "Possible net",
    "proj.sampleIOTxt": "Actual results may differ.",
    "nav.upcoming": "Upcoming catch",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "stock.title": "Fresh fish stock — available now",
    "stock.sub": "Gangchil's own stock — straight from the ghat and the farm. Price per kg.",
    "stock.farmTitle": "Farm products",
    "stock.available": "Available now",
    "stock.coming": "Coming soon",
    "stock.status": "Status",
    "up.eyebrow": "Upcoming catch",
    "up.title": "The next catch — book in advance",
    "up.sub": "Caught with the tides — book early to reserve your share.",
    "up.note": "Dates and booking rates are subject to the owner's confirmation.",
    "up.tide": "Tide",
    "up.arrives": "Arrives",
    "up.expected": "Expected catch",
    "up.minOrder": "Minimum order",
    "up.booked": "Booked",
    "up.price": "Expected price",
    "up.book": "Book in advance",
    "demand.title": "Can't find what you're looking for?",
    "demand.text": "Tell us the fish, the grade and the quantity you need — we'll find it for you. For restaurants and institutions.",
    "demand.btn": "Tell us what you need",
    "sellCta.title": "Want to sell your fish or produce?",
    "sellCta.sub": "Farmer or fisher — fair price, fast transport and on-time payment are Gangchil's job.",
    "sellCta.p1t": "Fair price",
    "sellCta.p1d": "Your product is priced at a transparent market rate.",
    "sellCta.p2t": "Fast transport",
    "sellCta.p2d": "Picked up from the ghat in the cold chain — stays fresh.",
    "sellCta.p3t": "On-time payment",
    "sellCta.p3d": "No pending dues — fast, secure payment.",
    "sellCta.btn1": "Tell us about your fish to sell",
    "sellCta.btn2": "Talk to the procurement team",
    "ops.eyebrow": "How we work",
    "ops.title": "From the farmer to the consumer — we do everything",
    "ops.sub": "Fish, shrimp, mango, vegetables, chicken, cattle, paddy — whatever it is, every step is in Gangchil's hands.",
    "ops.areasTitle": "Our work areas",
    "mis.eyebrow": "Our mission",
    "mis.title": "Why Gangchil",
    "mis.1t": "Fair recognition for farmers and fishers",
    "mis.1d": "We source directly from farmers and fishers, with no middlemen — they get the right price for their work.",
    "mis.2t": "A transparent supply chain",
    "mis.2d": "Nothing hidden — open grading, open prices, open accounts.",
    "mis.3t": "Cold-chain assurance",
    "mis.3d": "Fish is kept on ice at the right temperature — no harmful chemicals.",
    "mis.badge": "100% preservative-free",
    "faq.eyebrow": "Questions & answers",
    "faq.title": "Questions? Here are the answers",
    "blog.eyebrow": "Blog",
    "blog.title": "Good to know — about fish and farms",
    "blog.sub": "Short guides — telling fresh fish, the cold chain, storing dried fish.",
    "blog.searchPh": "Search the blog…",
    "blog.all": "All",
    "blog.cat.coldchain": "Cold chain",
    "blog.cat.hilsa": "Hilsa",
    "blog.cat.guide": "Buying guide",
    "blog.cat.logistics": "Logistics",
    "blog.cat.dried": "Dried fish",
    "blog.read": "Read",
    "blog.empty": "No posts on this topic yet.",
    "ct.eyebrow": "Contact",
    "ct.title": "Talk to us",
    "ct.sub": "Orders, bookings or any question — call, email, or write in the form below.",
    "ct.hotline": "Hotline",
    "ct.emergency": "Emergency",
    "ct.email": "Email",
    "ct.office": "Head office",
    "ct.hubs": "Hubs",
    "ct.hours": "Hours",
    "ct.formTitle": "Send a message",
    "ct.name": "Your name",
    "ct.phone": "Mobile number",
    "ct.msg": "Message",
    "ct.send": "Open in your mail app",
    "ct.note": "Tapping send opens your mail app — the message goes to info@gangchill.com.",
    "ct.namePh": "Enter your name",
    "ct.phonePh": "e.g. 01XXXXXXXXX",
    "ct.msgPh": "Write your message",
    "footer.hotline": "Hotline",
    "footer.emergency": "Emergency",
    "footer.email": "Email",
    "footer.office": "Head office",
    "footer.hubs": "Hubs",
    "footer.chain": "Farm & gher → Collection → Cold chain → Market → Profit share",
    "team.eyebrow": "Leadership",
    "team.title": "The people behind Gangchil",
    "team.sub": "Three people run Gangchil together — the CEO, the CMO and the Director.",
    "team.saifName": "Shafikul Alam Saif",
    "team.saifRole": "Chief Executive Officer (CEO)",
    "team.rubayetName": "Rubayet Rahi",
    "team.rubayetRole": "Chief Marketing Officer (CMO)",
    "team.toukirName": "Toukir Ahmed",
    "team.toukirRole": "Director",
    "team.saifText": "Leads Gangchil's overall strategy, partnerships and growth — turning the farm-to-market idea into a business that works for farmers and investors alike.",
    "team.rubayetText": "Heads marketing, branding and outreach — bringing Gangchil's story to investors and customers across the country.",
    "team.toukirText": "Runs the platform day to day and coordinates farmers and investors — making sure every project delivers its share of the profit to both sides.",
    "team.photoSoon": "Photo coming soon",
    "car.prev": "Previous",
    "car.next": "Next",
    "car.count": "{a}–{b} of {t}",
    "car.countOne": "{a} of {t}"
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
/* ---------- প্রকল্পভিত্তিক নমুনা পরিকল্পনা (ডেমো, দ্বিভাষিক) ---------- */
const PROJECT_PLANS = {
  shrimp: {
    phase: [{ bn: "ঘের প্রস্তুতি", en: "Preparing the gher" }, { bn: "পোনা ছাড়ার পর পরিচর্যা", en: "Care after releasing the fry" }, { bn: "হারভেস্ট ও বিক্রি", en: "Harvest and sale" }],
    cost: [[{ bn: "ঘের লিজ ও প্রস্তুতি", en: "Gher lease and preparation" }, 20], [{ bn: "পোনা", en: "Fry" }, 18], [{ bn: "খাবার ও পরিচর্যা", en: "Feed and care" }, 42], [{ bn: "শ্রমিক, ওষুধ ও পানি ব্যবস্থাপনা", en: "Workers, medicine and water management" }, 20]],
    risk: [{ bn: "ভাইরাস/রোগে মৃত্যু", en: "Death from virus or disease" }, { bn: "লবণাক্ততা ও পানির মানের পরিবর্তন", en: "Changes in salinity and water quality" }, { bn: "বাজারদর কমে যাওয়া", en: "Falling market prices" }],
    sales: 130, expense: 100
  },
  "cow-goat": {
    phase: [{ bn: "শেড ও পশু নির্বাচন", en: "Shed and animal selection" }, { bn: "পালন ও স্বাস্থ্য ব্যবস্থাপনা", en: "Rearing and health management" }, { bn: "দুধ/বাচ্চা/পশু বিক্রি", en: "Selling milk, young animals and livestock" }],
    cost: [[{ bn: "পশু ক্রয়", en: "Buying animals" }, 55], [{ bn: "শেড ও সরঞ্জাম", en: "Shed and equipment" }, 15], [{ bn: "খাদ্য", en: "Feed" }, 20], [{ bn: "চিকিৎসা ও শ্রম", en: "Treatment and labour" }, 10]],
    risk: [{ bn: "রোগ ও মৃত্যুঝুঁকি", en: "Disease and risk of death" }, { bn: "খাদ্যের দাম বৃদ্ধি", en: "Rising feed prices" }, { bn: "বাজারদর ওঠানামা", en: "Market price swings" }],
    sales: 125, expense: 100
  },
  mango: {
    phase: [{ bn: "জমি ও চারা প্রস্তুতি", en: "Land and sapling preparation" }, { bn: "পরিচর্যা ও ফল ধারণ", en: "Care and fruiting" }, { bn: "ফসল সংগ্রহ ও বিক্রি", en: "Harvest and sale" }],
    cost: [[{ bn: "জমি লিজ ও প্রস্তুতি", en: "Land lease and preparation" }, 15], [{ bn: "চারা", en: "Saplings" }, 20], [{ bn: "সার-সেচ ও পরিচর্যা", en: "Fertiliser, irrigation and care" }, 35], [{ bn: "শ্রম ও পরিবহন", en: "Labour and transport" }, 30]],
    risk: [{ bn: "প্রতিকূল আবহাওয়া", en: "Adverse weather" }, { bn: "পোকামাকড় ও রোগ", en: "Pests and disease" }, { bn: "ফলন/দাম কমে যাওয়া", en: "Lower yield or prices" }],
    sales: 125, expense: 100
  },
  chicken: {
    phase: [{ bn: "ঘর ও বাচ্চা প্রস্তুতি", en: "Shed and chick preparation" }, { bn: "খাদ্য, টিকা ও পালন", en: "Feed, vaccination and rearing" }, { bn: "বিক্রি ও ব্যাচ সমাপ্তি", en: "Sale and end of batch" }],
    cost: [[{ bn: "ঘর ও সরঞ্জাম", en: "Shed and equipment" }, 20], [{ bn: "বাচ্চা", en: "Chicks" }, 15], [{ bn: "খাদ্য", en: "Feed" }, 50], [{ bn: "টিকা, শ্রম ও অন্যান্য", en: "Vaccination, labour and other" }, 15]],
    risk: [{ bn: "বার্ড ফ্লু/সংক্রামক রোগ", en: "Bird flu and infectious disease" }, { bn: "খাদ্যের দাম বৃদ্ধি", en: "Rising feed prices" }, { bn: "বাজারে অতিরিক্ত সরবরাহ", en: "Oversupply in the market" }],
    sales: 128, expense: 100
  },
  agriculture: {
    phase: [{ bn: "জমি ও বীজ প্রস্তুতি", en: "Land and seed preparation" }, { bn: "সেচ, সার ও পরিচর্যা", en: "Irrigation, fertiliser and care" }, { bn: "ফসল কাটা ও বিক্রি", en: "Harvest and sale" }],
    cost: [[{ bn: "জমি লিজ", en: "Land lease" }, 15], [{ bn: "বীজ", en: "Seeds" }, 10], [{ bn: "সার ও কীটনাশক", en: "Fertiliser and pesticide" }, 30], [{ bn: "সেচ, শ্রম ও পরিবহন", en: "Irrigation, labour and transport" }, 45]],
    risk: [{ bn: "বন্যা/খরা/অতিবৃষ্টি", en: "Flood, drought or heavy rain" }, { bn: "পোকামাকড়", en: "Pests" }, { bn: "ফসলের বাজারদর কমে যাওয়া", en: "Falling crop prices" }],
    sales: 122, expense: 100
  },
  vegetables: {
    phase: [{ bn: "জমি ও বীজতলা প্রস্তুতি", en: "Land and seedbed preparation" }, { bn: "চাষ ও পরিচর্যা", en: "Cultivation and care" }, { bn: "ধাপে ধাপে সংগ্রহ ও বিক্রি", en: "Step-by-step harvest and sale" }],
    cost: [[{ bn: "জমি প্রস্তুতি", en: "Land preparation" }, 15], [{ bn: "বীজ ও চারা", en: "Seeds and seedlings" }, 15], [{ bn: "সার-সেচ ও পরিচর্যা", en: "Fertiliser, irrigation and care" }, 35], [{ bn: "শ্রম ও পরিবহন", en: "Labour and transport" }, 35]],
    risk: [{ bn: "আবহাওয়া ও রোগবালাই", en: "Weather and disease" }, { bn: "দ্রুত পচনশীলতা", en: "Quick spoilage" }, { bn: "দাম ওঠানামা", en: "Price swings" }],
    sales: 125, expense: 100
  }
};
function money(n) { return "৳" + Math.round(n || 0).toLocaleString("en-IN"); }
function renderInvestorDemo() {
  const sel = document.getElementById("investor-project-select");
  const amount = document.getElementById("investor-budget");
  if (!sel || !amount) return;
  const old = sel.value;
  sel.innerHTML = GANGCHIL_DATA.projects.map(p => '<option value="' + p.id + '">' + p.name[lang] + " — " + fmtNum(p.budgetLakh) + " " + t("proj.lakh") + "</option>").join("");
  if (old) sel.value = old;
  const p = GANGCHIL_DATA.projects.find(x => x.id === sel.value) || GANGCHIL_DATA.projects[0];
  const n = Math.max(0, Number(amount.value) || 0);
  const plan = PROJECT_PLANS[p.id];
  if (!plan) return;
  const percent = Math.min(100, n / (p.budgetLakh * 100000) * 100);
  document.getElementById("investor-allocation").innerHTML =
    '<div class="facts"><div class="fact"><small>' + t("inv.selBudget") + "</small><b>" + money(p.budgetLakh * 100000) + '</b></div><div class="fact"><small>' + t("inv.yourAlloc") + "</small><b>" + money(n) + '</b></div><div class="fact"><small>' + t("inv.share") + "</small><b>" + percent.toFixed(1) + '%</b></div></div><div class="progress-track"><span style="width:' + percent + '%"></span></div><p class="demo-note">' + t("inv.allocNote") + "</p>";
  document.getElementById("investor-progress").innerHTML =
    '<ol class="progress-list">' + plan.phase.map((x, i) => '<li class="' + (i === 0 ? "current" : "") + '"><b>' + t("inv.phase") + " " + fmtNum(i + 1) + "</b><span>" + pickLang(x) + "</span><small>" + (i === 0 ? t("inv.currentPhase") : t("inv.nextPhase")) + "</small></li>").join("") + "</ol>";
}
function renderTransparency() {
  const sales = Math.max(0, Number(document.getElementById("sample-sales")?.value) || 0);
  const cost = Math.max(0, Number(document.getElementById("sample-cost")?.value) || 0);
  const net = sales - cost;
  const el = document.getElementById("transparency-result");
  if (!el) return;
  if (net >= 0) el.innerHTML = '<div class="facts"><div class="fact"><small>' + t("calc.net") + "</small><b>" + money(net) + '</b></div><div class="fact"><small>' + t("split.farmer") + " " + fmtNum(60) + "%</small><b>" + money(net * .60) + '</b></div><div class="fact"><small>' + t("split.investor") + " " + fmtNum(25) + "%</small><b>" + money(net * .25) + '</b></div><div class="fact"><small>' + t("split.platform") + " " + fmtNum(15) + "%</small><b>" + money(net * .15) + '</b></div></div><p class="demo-note">' + t("calc.note") + "</p>";
  else el.innerHTML = '<div class="risk-notes"><b>' + t("calc.loss") + ": " + money(Math.abs(net)) + "</b><p>" + t("calc.lossText") + "</p></div>";
}


/* ---------- হালকা ফেইড-ইন (শুধু স্ক্রলে) ---------- */
let fadeObserver = null;
function watchFadeIns() {
  document.querySelectorAll("main section, footer").forEach(el => el.classList.add("fade-in"));
  const els = document.querySelectorAll(".fade-in:not(.visible):not([data-fade-watched])");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible"));
    return;
  }
  if (!fadeObserver) {
    fadeObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visible"); fadeObserver.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
  }
  els.forEach(el => { el.dataset.fadeWatched = "1"; fadeObserver.observe(el); });
}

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
  document.querySelectorAll(".step .num, .mission-list .mis-num").forEach(el => {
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
  renderFishStock();
  renderUpcoming();
  renderOperations();
  renderFaq();
  renderBlog();
  renderContact();
  renderInvestorDemo();
  renderTransparency();
  if (openListing) openListingDetail(openListing);
  // প্রজেক্টের বিস্তারিত মোডাল খোলা থাকলে নতুন ভাষায় আবার দেখাবে
  if (openProjectId) renderProjectModal(openProjectId);
  watchFadeIns();
  try { localStorage.setItem("gangchil-lang", lang); } catch (e) {}
}

/* ---------- ড্যাশবোর্ড (হাইব্রিড) ---------- */
// অগ্রাধিকার: data.js-এর override (null নয় এমন মান) >
// Supabase public_stats ভিউয়ের live সংখ্যা > data.js-এর সংখ্যা।
// কাউন্টার অ্যানিমেশনের অবস্থা: লক্ষ্য মান statsTargets-এ থাকে;
// অ্যানিমেশন না হওয়া পর্যন্ত show() শুধু লক্ষ্য জমা রাখে, DOM-এ
// চূড়ান্ত মান লেখে না — স্ক্রলে এলে ০ থেকে গুনে উঠবে।
let statsAnimated = false;
let statsAnimating = false;
let statsTargets = null; // { farmers, investors, invested, projects }
function renderStats() {
  const d = GANGCHIL_DATA.dashboard;
  const ov = d.override || {};
  const show = (farmers, investors, invested) => {
    statsTargets = {
      farmers: ov.farmers ?? farmers,
      investors: ov.investors ?? investors,
      invested: ov.totalInvested ?? invested,
      projects: d.projects
    };
    // অ্যানিমেশন হয়ে গেলে চূড়ান্ত মান সরাসরি লিখবে
    // (ভাষা বদল / live সংখ্যা এলে); অ্যানিমেশন চলাকালীন
    // লিখবে না — নইলে গোনার মাঝখানে সংখ্যা লাফিয়ে যেত।
    if (statsAnimated && !statsAnimating) writeStatsFinal();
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

/* ---------- ড্যাশবোর্ডের সংখ্যা গুনে ওঠা (কাউন্টার) ---------- */
// .stats-band প্রথমবার স্ক্রলে এলে ৪টি সংখ্যা ~১.২ সেকেন্ডে ০ থেকে
// আসল মানে গুনে উঠবে (fmtNum/fmtMoney দিয়ে — বাংলা/ইংরেজি দুই ভাষাতেই)।
// prefers-reduced-motion থাকলে বা IntersectionObserver না থাকলে
// চূড়ান্ত মান সরাসরি দেখাবে, অ্যানিমেশন নয়।
function writeStatsFinal() {
  if (!statsTargets) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("stat-farmers", fmtNum(statsTargets.farmers));
  set("stat-investors", fmtNum(statsTargets.investors));
  set("stat-invested", fmtMoney(statsTargets.invested));
  set("stat-projects", fmtNum(statsTargets.projects));
}
function animateStats() {
  if (statsAnimated || !statsTargets) return;
  statsAnimated = true;
  statsAnimating = true;
  const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("requestAnimationFrame" in window)) { statsAnimating = false; writeStatsFinal(); return; }
  const start = Date.now();
  const dur = 1200;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const step = () => {
    const p = Math.min(1, (Date.now() - start) / dur);
    const e = 1 - Math.pow(1 - p, 3); // easeOutCubic
    // লক্ষ্য মান সরাসরি statsTargets থেকে পড়া — live সংখ্যা
    // অ্যানিমেশনের মাঝখানে এলে গোনা সেখানেই মসৃণভাবে মিলবে।
    set("stat-farmers", fmtNum(Math.round(statsTargets.farmers * e)));
    set("stat-investors", fmtNum(Math.round(statsTargets.investors * e)));
    set("stat-invested", fmtMoney(Math.round(statsTargets.invested * e)));
    set("stat-projects", fmtNum(Math.round(statsTargets.projects * e)));
    if (p < 1) requestAnimationFrame(step);
    else { statsAnimating = false; writeStatsFinal(); }
  };
  requestAnimationFrame(step);
}
function watchStatsCounter() {
  const band = document.querySelector(".stats-band");
  if (!band || !("IntersectionObserver" in window)) { writeStatsFinal(); statsAnimated = true; return; }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { obs.disconnect(); animateStats(); }
    });
  }, { threshold: 0.3 });
  obs.observe(band);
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
    <article class="card fade-in">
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
        <button class="btn btn-green btn-sm" data-invest="${p.id}">${t("proj.invest")}</button>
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
  refreshCarousel("project-grid", "project-dots", ".card", "project-count");
}

/* ---------- ক্যারোসেল (সোয়াইপ + বোতাম + ডট) ---------- */
// ট্র্যাক = .cards.carousel; ডট একটা কার্ডের জন্য একটা।
// স্ক্রল-লিসেনার একবারই বসে (dataset.carInit), ডট শুধু নতুন করে সাজানো হয়।
function carouselStep(track) {
  const card = track.querySelector(track.dataset.cardSel || ".card");
  if (!card) return 300;
  const w = card.getBoundingClientRect ? card.getBoundingClientRect().width : 0;
  return (w || 300) + 18;
}
function refreshCarousel(trackId, dotsId, cardSel, countId) {
  const track = document.getElementById(trackId);
  const dots = document.getElementById(dotsId);
  if (!track || !dots) return;
  track.dataset.cardSel = cardSel || ".card";
  const cards = track.querySelectorAll(track.dataset.cardSel);
  dots.innerHTML = Array.from(cards).map((_, i) =>
    '<button type="button" class="car-dot' + (i === 0 ? " active" : "") + '" data-i="' + i + '" aria-label="' + t("car.next") + " " + (i + 1) + '"></button>').join("");
  dots.querySelectorAll(".car-dot").forEach(d => {
    d.addEventListener("click", () => {
      const i = +d.dataset.i;
      if (typeof track.scrollTo === "function") track.scrollTo({ left: i * carouselStep(track), behavior: "smooth" });
      else track.scrollLeft = i * carouselStep(track);
    });
  });
  updateCarCount(track, cards, countId);
  if (!track.dataset.carInit) {
    track.dataset.carInit = "1";
    track.addEventListener("scroll", () => {
      const step = carouselStep(track);
      const i = Math.round(track.scrollLeft / step);
      dots.querySelectorAll(".car-dot").forEach((d, j) => d.classList.toggle("active", j === i));
      updateCarCount(track, cards, countId);
    }, { passive: true });
  }
}
/* ক্যারোসেলে এখন কোনগুলো দেখা যাচ্ছে + মোট কয়টা: "১–২ / মোট ৬টি" */
function updateCarCount(track, cards, countId) {
  const el = countId && document.getElementById(countId);
  if (!el || !cards.length) return;
  const total = cards.length;
  const step = carouselStep(track);
  const vis = Math.max(1, Math.round((track.clientWidth || step) / step));
  let i = Math.round(track.scrollLeft / step);
  i = Math.max(0, Math.min(i, total - 1));
  const a = i + 1, b = Math.min(i + vis, total);
  const pat = t(a === b ? "car.countOne" : "car.count");
  el.textContent = pat.replace("{a}", fmtNum(a)).replace("{b}", fmtNum(b)).replace("{t}", fmtNum(total));
}
function wireCarouselBtns(trackId, prevId, nextId) {
  const track = document.getElementById(trackId);
  if (!track || track.dataset.btnInit) return;
  track.dataset.btnInit = "1";
  const prev = document.getElementById(prevId);
  const next = document.getElementById(nextId);
  if (prev) {
    prev.setAttribute("aria-label", t("car.prev"));
    prev.addEventListener("click", () => {
      if (typeof track.scrollBy === "function") track.scrollBy({ left: -carouselStep(track), behavior: "smooth" });
      else track.scrollLeft -= carouselStep(track);
    });
  }
  if (next) {
    next.setAttribute("aria-label", t("car.next"));
    next.addEventListener("click", () => {
      if (typeof track.scrollBy === "function") track.scrollBy({ left: carouselStep(track), behavior: "smooth" });
      else track.scrollLeft += carouselStep(track);
    });
  }
}

/* ---------- বাজার: টাটকা মাছের স্টক (আসল তালিকা) ---------- */
function renderFishStock() {
  const grid = document.getElementById("stock-grid");
  if (!grid) return;
  grid.innerHTML = GANGCHIL_DATA.fishStock.map(s => `
    <article class="card listing-card fade-in">
      <img src="${s.img}" alt="${pickLang(s.name)}" loading="lazy">
      <div class="card-body">
        <span class="chip listing-cat">${s.status === "soon" ? t("stock.coming") : t("stock.available")}</span>
        <h3>${pickLang(s.name)}</h3>
        <div class="listing-meta">
          <div><small>${t("market.location")}</small><b>${pickLang(s.origin)}</b></div>
          <div><small>${t("market.price")}</small><b>${pickLang(s.price)}</b></div>
        </div>
        <button class="btn btn-green btn-sm" data-stockbuy="${s.id}">${t("market.buy")}</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-stockbuy]").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = GANGCHIL_DATA.fishStock.find(x => x.id === btn.dataset.stockbuy);
      if (s) onBuy({ id: s.id, title: pickLang(s.name), cat: pickLang(s.origin), qty: "", price: pickLang(s.price), loc: pickLang(s.origin), seller: "Gangchil" });
    });
  });
  refreshCarousel("stock-grid", "stock-dots", ".card", "stock-count");
}

/* ---------- আসন্ন ধরা ---------- */
function renderUpcoming() {
  const grid = document.getElementById("upcoming-grid");
  if (!grid) return;
  grid.innerHTML = GANGCHIL_DATA.upcoming.map(u => {
    const pct = u.bookedPct;
    return `
    <article class="card fade-in">
      <img src="${u.img}" alt="${pickLang(u.name)}" loading="lazy">
      <div class="card-body">
        <span class="chip listing-cat">${pickLang(u.tide)}</span>
        <h3>${pickLang(u.name)}</h3>
        <div class="listing-meta">
          <div><small>${t("up.arrives")}</small><b>${pickLang(u.arrives)}</b></div>
          <div><small>${t("market.location")}</small><b>${pickLang(u.origin)}</b></div>
          <div><small>${t("up.expected")}</small><b>${pickLang(u.expected)}</b></div>
          <div><small>${t("up.minOrder")}</small><b>${pickLang(u.minOrder)}</b></div>
          <div><small>${t("up.price")}</small><b>${pickLang(u.price)}</b></div>
          <div><small>${t("up.booked")}</small><b>${fmtNum(pct)}%</b></div>
        </div>
        <div class="progress-track"><span style="width:${pct}%"></span></div>
        <button class="btn btn-green" data-upbook="${u.id}">${t("up.book")}</button>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-upbook]").forEach(btn => {
    btn.addEventListener("click", () => {
      const u = GANGCHIL_DATA.upcoming.find(x => x.id === btn.dataset.upbook);
      if (u) onBuy({ id: u.id, title: pickLang(u.name), cat: pickLang(u.tide), qty: pickLang(u.minOrder), price: pickLang(u.price), loc: pickLang(u.origin), seller: "Gangchil" });
    });
  });
  refreshCarousel("upcoming-grid", "upcoming-dots", ".card", "upcoming-count");
}

/* ---------- আমাদের কাজ — ধাপের চেইন + কাজের ক্ষেত্র ---------- */
function renderOperations() {
  const chain = document.getElementById("ops-chain");
  if (chain) {
    chain.innerHTML = GANGCHIL_DATA.opsSteps.map((s, i) => `
      <div class="ops-step fade-in">
        <div class="ops-step-img"><img src="${s.img}" alt="${pickLang(s.title)}" loading="lazy"><span class="ops-num">${fmtNum(i + 1)}</span></div>
        <h3>${pickLang(s.title)}</h3>
        <p>${pickLang(s.text)}</p>
      </div>`).join("");
  }
  const areas = document.getElementById("ops-areas");
  if (areas) {
    areas.innerHTML = GANGCHIL_DATA.opsAreas.map(a => `
      <article class="card fade-in">
        <img src="${a.img}" alt="${pickLang(a.title)}" loading="lazy">
        <div class="card-body"><h3>${pickLang(a.title)}</h3><p class="desc">${pickLang(a.text)}</p></div>
      </article>`).join("");
  }
  refreshCarousel("ops-chain", "ops-dots", ".ops-step", "ops-count");
}

/* ---------- প্রশ্নোত্তর (FAQ অ্যাকর্ডিয়ন) ---------- */
function renderFaq() {
  const list = document.getElementById("faq-list");
  if (!list) return;
  list.innerHTML = GANGCHIL_DATA.faqs.map((f, i) => `
    <div class="faq-item">
      <button type="button" class="faq-q" aria-expanded="false" data-faq="${i}"><span>${pickLang(f.q)}</span><span class="faq-icon">+</span></button>
      <div class="faq-a" hidden><p>${pickLang(f.a)}</p></div>
    </div>`).join("");
  list.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const ans = item.querySelector(".faq-a");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      ans.hidden = !open;
    });
  });
}

/* ---------- ব্লগ ---------- */
let blogCat = "";
let blogQuery = "";
function renderBlog() {
  const grid = document.getElementById("blog-grid");
  if (!grid) return;
  const q = blogQuery.toLowerCase();
  const posts = GANGCHIL_DATA.blogPosts.filter(p =>
    (!blogCat || p.cat === blogCat) &&
    (!q || (pickLang(p.title) + " " + pickLang(p.excerpt)).toLowerCase().includes(q)));
  grid.innerHTML = posts.length ? posts.map(p => `
    <article class="card fade-in">
      <img src="${p.img}" alt="${pickLang(p.title)}" loading="lazy">
      <div class="card-body">
        <span class="chip listing-cat">${t("blog.cat." + p.cat)}</span>
        <h3>${pickLang(p.title)}</h3>
        <p class="desc">${pickLang(p.excerpt)}</p>
        <button class="btn btn-ghost" data-blog="${p.id}">${t("blog.read")}</button>
      </div>
    </article>`).join("") : `<p class="lead">${t("blog.empty")}</p>`;
  grid.querySelectorAll("[data-blog]").forEach(btn => {
    btn.addEventListener("click", () => openBlogPost(btn.dataset.blog));
  });
  document.querySelectorAll("#blog-chips .chip-btn").forEach(c => {
    c.classList.toggle("active", c.dataset.cat === blogCat);
  });
}
function openBlogPost(id) {
  const p = GANGCHIL_DATA.blogPosts.find(x => x.id === id);
  const body = document.getElementById("blog-modal-body");
  if (!p || !body) return;
  body.innerHTML = '<img class="modal-img" src="' + p.img + '" alt="' + pickLang(p.title) + '" loading="lazy"><span class="chip">' + t("blog.cat." + p.cat) + "</span><h3>" + pickLang(p.title) + "</h3>" + pickLang(p.body).map(par => "<p>" + par + "</p>").join("");
  openModal("blog-modal");
}

/* ---------- যোগাযোগ (কোম্পানির তথ্য + mailto ফর্ম) ---------- */
function buildContactMailto(name, phone, msg) {
  const to = GANGCHIL_DATA.contact.email;
  const subject = "Gangchil — " + (lang === "bn" ? "যোগাযোগ" : "Contact") + ": " + name;
  const body = (lang === "bn" ? "নাম: " : "Name: ") + name + "\n" + (lang === "bn" ? "মোবাইল: " : "Mobile: ") + phone + "\n\n" + msg;
  return "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}
function renderContact() {
  const c = GANGCHIL_DATA.contact;
  const card = document.getElementById("contact-card");
  if (card) {
    card.innerHTML =
      '<h3>' + t("ct.title") + "</h3>" +
      '<p><b>' + t("ct.hotline") + ':</b> <a href="tel:+8809612000003">' + c.hotline + "</a></p>" +
      '<p><b>' + t("ct.emergency") + ':</b> <a href="tel:+8801700000022">' + c.emergency + "</a></p>" +
      '<p><b>' + t("ct.email") + ':</b> <a href="mailto:' + c.email + '">' + c.email + "</a></p>" +
      '<p><b>' + t("ct.office") + ':</b> ' + pickLang(c.office) + "</p>" +
      '<p><b>' + t("ct.hubs") + ':</b> ' + pickLang(c.hubs) + "</p>" +
      '<p><b>' + t("ct.hours") + ':</b> ' + pickLang(c.hours) + "</p>";
  }
  const foot = document.getElementById("footer-contact");
  if (foot) {
    foot.innerHTML =
      '<p>📞 <a href="tel:+8809612000003">' + c.hotline + "</a></p>" +
      '<p>🚨 <a href="tel:+8801700000022">' + c.emergency + "</a></p>" +
      '<p>✉️ <a href="mailto:' + c.email + '">' + c.email + "</a></p>" +
      '<p class="footer-address">📍 ' + pickLang(c.office) + "</p>" +
      '<p class="footer-address">' + t("footer.hubs") + ": " + pickLang(c.hubs) + "</p>";
  }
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
  document.body.classList.add("modal-open");
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
  if (id === "project-modal") openProjectId = null;
  if (id === "listing-modal") openListing = null;
  if (!document.querySelector(".modal-backdrop.open")) document.body.classList.remove("modal-open");
}
function closeAllModals() {
  document.querySelectorAll(".modal-backdrop.open").forEach(m => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
  document.body.classList.remove("modal-open");
}

/* ---------- প্রজেক্টের বিস্তারিত মোডাল ---------- */
let openProjectId = null;
function renderProjectModal(id) {
  const p = GANGCHIL_DATA.projects.find(x => x.id === id);
  const body = document.getElementById("project-modal-body");
  if (!p || !body || !p.details) return;
  const d = p.details[lang] || p.details.en;
  const ret = fmtNum(p.ret[0]) + "–" + fmtNum(p.ret[1]) + "%";
  const plan = PROJECT_PLANS[p.id];
  const sep = lang === "bn" ? "। " : ". ";
  const planHtml = plan ? `
    <h4>${t("proj.planCost")}</h4>
    <ul class="modal-list">${plan.cost.map(x => `<li>${pickLang(x[0])} — ${fmtNum(x[1])}% (${money(p.budgetLakh * 100000 * x[1] / 100)})</li>`).join("")}</ul>
    <h4>${t("proj.phases")}</h4>
    <p>${fmtNum(p.months)} ${t("proj.months")} — ${plan.phase.map(x => pickLang(x)).join(" → ")}</p>
    <h4>${t("proj.risks")}</h4>
    <ul class="modal-list">${plan.risk.map(x => `<li>${pickLang(x)}</li>`).join("")}</ul>
    <h4>${t("proj.sampleIO")}</h4>
    <p>${t("proj.sampleBudget")} ${money(p.budgetLakh * 100000)}; ${t("proj.sampleSales")} ${money(p.budgetLakh * 100000 * plan.sales / 100)}; ${t("proj.sampleCost")} ${money(p.budgetLakh * 100000 * plan.expense / 100)}; ${t("proj.sampleNet")} ${money(p.budgetLakh * 100000 * (plan.sales - plan.expense) / 100)}${sep}${t("proj.sampleIOTxt")}</p>` : "";
  body.innerHTML = `
    <img class="modal-img" src="${p.img}" alt="${p.name[lang]}" loading="lazy">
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
    ${planHtml}
    <h4>${t("proj.dSteps")}</h4>
    <ol class="modal-list">${d.steps.map(s => `<li>${s}</li>`).join("")}</ol>
    <h4>${t("proj.dFarmer")}</h4>
    <p>${d.farmer}</p>
    <div class="note-box">${t("proj.dSplit")}</div>
    <button class="btn btn-green btn-block btn-spaced" data-invest="${p.id}">${t("proj.invest")}</button>`;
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
  const all = currentListings.length ? currentListings : GANGCHIL_DATA.marketDemo.map(normalizeListing);
  const isDemo = !currentListings.length;
  if (note) note.classList.toggle("hidden", !isDemo);
  // ফিল্টার সিলেক্টগুলো বর্তমান ভাষায় আবার সাজানো (আগের বাছাই ধরে রেখে)
  const cs = document.getElementById("market-category");
  const ls = document.getElementById("market-location");
  const catVal = cs ? cs.value : "";
  const locVal = ls ? ls.value : "";
  const cats = [...new Set(all.map(l => l.cat))];
  const locs = [...new Set(all.map(l => l.loc))];
  if (cs) cs.innerHTML = `<option value="">${t("market.allCat")}</option>` + cats.map(x => `<option value="${x}">${x}</option>`).join("");
  if (ls) ls.innerHTML = `<option value="">${t("market.allLoc")}</option>` + locs.map(x => `<option value="${x}">${x}</option>`).join("");
  if (cs) cs.value = cats.includes(catVal) ? catVal : "";
  if (ls) ls.value = locs.includes(locVal) ? locVal : "";
  const q = (document.getElementById("market-search")?.value || "").toLowerCase();
  const cat = cs ? cs.value : "";
  const loc = ls ? ls.value : "";
  const list = all.filter(l => (!q || (l.title + " " + l.loc + " " + l.cat).toLowerCase().includes(q)) && (!cat || l.cat === cat) && (!loc || l.loc === loc));
  if (!list.length) {
    grid.innerHTML = `<p class="lead">${t("market.empty")}</p>`;
    refreshCarousel("listing-grid", "listing-dots", ".card", "listing-count");
    return;
  }
  grid.innerHTML = list.map(l => `
    <article class="card listing-card fade-in">
      <img src="${l.image || marketImage(l.cat)}" alt="${l.title}" loading="lazy">
      <div class="card-body">
        <span class="chip listing-cat">${l.cat}</span>
        <h3>${l.title}</h3>
        <div class="listing-meta">
          <div><small>${t("market.quantity")}</small><b>${l.qty}</b></div>
          <div><small>${t("market.price")}</small><b>${l.price}</b></div>
          <div><small>${t("market.location")}</small><b>${l.loc}</b></div>
          <div><small>${t("market.seller")}</small><b>${l.seller}</b></div>
        </div>
        <button class="btn btn-ghost" data-detail="${l.id}">${t("market.detail")}</button>
        <button class="btn btn-green btn-sm" data-buy="${l.id}">${t("market.buy")}</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-detail]").forEach(btn => {
    btn.addEventListener("click", () => {
      const l = list.find(x => String(x.id) === String(btn.dataset.detail));
      if (l) openListingDetail(l);
    });
  });
  grid.querySelectorAll("[data-buy]").forEach(btn => {
    btn.addEventListener("click", () => {
      const l = list.find(x => String(x.id) === String(btn.dataset.buy));
      if (l) onBuy(l);
    });
  });
  refreshCarousel("listing-grid", "listing-dots", ".card", "listing-count");
}
function marketImage(cat) {
  if (/চিংড়ি|Shrimp/i.test(cat)) return "assets/project-shrimp-2.webp";
  if (/গরু|Cattle/i.test(cat)) return "assets/market-cow.webp";
  if (/মুরগি|Chicken/i.test(cat)) return "assets/project-chicken-2.webp";
  if (/আম|Mango/i.test(cat)) return "assets/project-mango-3.webp";
  if (/সবজি|Vegetable/i.test(cat)) return "assets/project-vegetables.webp";
  return "assets/project-agriculture.webp";
}
let openListing = null;
function openListingDetail(l) {
  const body = document.getElementById("listing-modal-body");
  if (!body) return;
  openListing = l;
  body.innerHTML = '<img class="modal-img" src="' + (l.image || marketImage(l.cat)) + '" alt="' + l.title + '" loading="lazy"><span class="chip">' + l.cat + '</span><h3>' + l.title + '</h3><div class="listing-meta"><div><small>' + t("market.price") + "</small><b>" + l.price + "</b></div><div><small>" + t("market.quantity") + "</small><b>" + l.qty + "</b></div><div><small>" + t("market.location") + "</small><b>" + l.loc + "</b></div><div><small>" + t("market.seller") + "</small><b>" + l.seller + '</b></div></div><p class="demo-note">' + t("market.listNote") + "</p>";
  openModal("listing-modal");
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
  out.classList.toggle("hidden", !!currentUser);
  inn.classList.toggle("hidden", !currentUser);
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
/* ---------- প্রোফাইল মেনু (হেডার আইকন) ---------- */
function closeProfileMenu() {
  const dd = document.getElementById("profile-dropdown");
  const btn = document.getElementById("profile-btn");
  if (dd) dd.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}
function toggleProfileMenu() {
  const dd = document.getElementById("profile-dropdown");
  const btn = document.getElementById("profile-btn");
  if (!dd) return;
  const willOpen = dd.classList.contains("hidden");
  dd.classList.toggle("hidden", !willOpen);
  if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
}
function closeNavMenu() {
  const dd = document.getElementById("nav-menu");
  const btn = document.getElementById("menu-btn");
  if (dd) dd.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}
function toggleNavMenu() {
  const dd = document.getElementById("nav-menu");
  const btn = document.getElementById("menu-btn");
  if (!dd) return;
  const willOpen = dd.classList.contains("hidden");
  dd.classList.toggle("hidden", !willOpen);
  if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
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
  ["investor-project-select", "investor-budget"].forEach(id => document.getElementById(id)?.addEventListener("input", renderInvestorDemo));
  document.getElementById("investor-project-select")?.addEventListener("change", renderInvestorDemo);
  ["sample-sales", "sample-cost"].forEach(id => document.getElementById(id)?.addEventListener("input", renderTransparency));
  ["market-search", "market-category", "market-location"].forEach(id => document.getElementById(id)?.addEventListener("input", renderListings));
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
    // Supabase কনফিগ না থাকলে জমা হয়েছে বলে দেখানো যাবে না।
    if (typeof SUPABASE_URL === "undefined" || !SUPABASE_URL || !SUPABASE_ANON_KEY) {
      showErr(t("form.error"));
      return false;
    }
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
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeAllModals(); closeProfileMenu(); closeNavMenu(); } });

  // ---------- লগইন / সাইন আপ ----------
  document.querySelectorAll("[data-authtab]").forEach(b => {
    b.addEventListener("click", () => showAuthTab(b.dataset.authtab));
  });
  // ---------- প্রোফাইল মেনু ----------
  const profileBtn = document.getElementById("profile-btn");
  if (profileBtn) profileBtn.addEventListener("click", e => { e.stopPropagation(); toggleProfileMenu(); });
  document.addEventListener("click", e => {
    const menu = document.querySelector(".profile-menu");
    if (menu && !menu.contains(e.target)) closeProfileMenu();
  });
  // ---------- হ্যামবার্গার মেনু ----------
  const menuBtn = document.getElementById("menu-btn");
  if (menuBtn) menuBtn.addEventListener("click", e => { e.stopPropagation(); toggleNavMenu(); });
  document.addEventListener("click", e => {
    const navWrap = document.querySelector(".nav-menu-wrap");
    if (navWrap && !navWrap.contains(e.target)) closeNavMenu();
  });
  document.querySelectorAll("#nav-menu a").forEach(a => a.addEventListener("click", closeNavMenu));
  const profileJoin = document.getElementById("profile-join");
  if (profileJoin) profileJoin.addEventListener("click", () => { closeProfileMenu(); document.getElementById("join").scrollIntoView?.({ behavior: "smooth" }); location.hash = "#join"; });
  const profileLogin = document.getElementById("profile-login");
  if (profileLogin) profileLogin.addEventListener("click", () => { closeProfileMenu(); openAuth("login"); });
  const profileSignup = document.getElementById("profile-signup");
  if (profileSignup) profileSignup.addEventListener("click", () => { closeProfileMenu(); openAuth("signup"); });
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
    if (!supa) { if (err) { err.textContent = t("auth.unavailable"); err.classList.add("show"); } return; }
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
    if (!currentUser || !buyListing) { openAuth("login", t("auth.needLogin")); return; }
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
    if (!currentUser || currentUser.role !== "farmer") { onSellClick(); return; }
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

  // ---------- নতুন সেকশন: ক্যারোসেল বোতাম, ব্লগ ফিল্টার, যোগাযোগ ফর্ম ----------
  wireCarouselBtns("project-grid", "project-prev", "project-next");
  wireCarouselBtns("stock-grid", "stock-prev", "stock-next");
  wireCarouselBtns("upcoming-grid", "upcoming-prev", "upcoming-next");
  wireCarouselBtns("listing-grid", "listing-prev", "listing-next");
  wireCarouselBtns("ops-chain", "ops-prev", "ops-next");
  const blogSearch = document.getElementById("blog-search");
  if (blogSearch) blogSearch.addEventListener("input", () => { blogQuery = blogSearch.value.trim(); renderBlog(); });
  document.querySelectorAll("#blog-chips .chip-btn").forEach(c => {
    c.addEventListener("click", () => { blogCat = c.dataset.cat; renderBlog(); });
  });
  const contactForm = document.getElementById("form-contact");
  if (contactForm) contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const url = buildContactMailto(
      document.getElementById("ct-name").value.trim(),
      document.getElementById("ct-phone").value.trim(),
      document.getElementById("ct-msg").value.trim()
    );
    window.location.href = url;
  });
  const sellCtaFarmer = document.getElementById("sell-cta-farmer");
  if (sellCtaFarmer) sellCtaFarmer.addEventListener("click", () => {
    showTab("farmer");
    document.getElementById("join").scrollIntoView?.({ behavior: "smooth" });
  });

  // ---------- সেশন + বাজারের তালিকা ----------
  refreshAuth();
  if (supa && supa.auth && supa.auth.onAuthStateChange) {
    supa.auth.onAuthStateChange((_event, session) => {
      setUser(session ? session.user : null);
    });
  }
  loadListings();
  applyLang();
  watchStatsCounter();
});
