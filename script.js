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
    "hero.chip3": "সর্বনিম্ন ৫,০০০ টাকা",
    "hero.start": "সব প্রজেক্ট শুরু: জানুয়ারি ২০২৭",
    "hero.tagline": "connecting farms / corporate trade",
    "stats.title": "সবকিছু খোলাখুলি — গাংচিল ড্যাশবোর্ড",
    "stats.sub": "কতজন খামারী, কতজন ইনভেস্টর, মোট কত ইনভেস্ট — সব সংখ্যা এখানেই দেখা যায়।",
    "stats.farmers": "খামারী",
    "stats.investors": "ইনভেস্টর",
    "stats.invested": "মোট ইনভেস্ট (টাকা)",
    "stats.projects": "প্রজেক্ট",
    "stats.note": "সংখ্যাগুলো প্রতিদিন আপডেট করা হয়।",
    "how.eyebrow": "কীভাবে কাজ করে",
    "how.title": "তিন পক্ষ, একটাই প্ল্যাটফর্ম",
    "how.sub": "গাংচিল মাঝখানে থেকে সবকিছু সাজায় — ইনভেস্টর টাকা দেন, খামারী কাজ করেন, গাংচিল সব দেখভাল করে।",
    "how.1t": "ইনভেস্টর ইনভেস্ট করবেন",
    "how.1d": "পছন্দের প্রজেক্ট বেছে সর্বনিম্ন ৫,০০০ টাকা থেকে ইনভেস্ট করবেন। লিখিত চুক্তি ও স্ট্যাম্প থাকবে।",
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
    "form.ok": "ধন্যবাদ! আপনার তথ্য পেয়েছি। গাংচিল টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।",
    "farmTypes": ["চিংড়ির ঘের", "গরু ও ছাগলের খামার", "আম বাগান", "মুরগির ফার্ম", "কৃষি", "সবজি", "অন্যান্য"],
    "ceo.eyebrow": "আমাদের সম্পর্কে",
    "ceo.title": "গাংচিলের পেছনের মানুষ",
    "ceo.role": "প্রতিষ্ঠাতা ও সিইও, গাংচিল",
    "ceo.quote": "“খামারীর পরিশ্রম আর ইনভেস্টরের আস্থা — এই দুইয়ের মাঝখানে দাঁড়িয়ে গাংচিল কাজ করে।”",
    "ceo.text": "গাংচিলের লক্ষ্য একটাই — গ্রামের খামারীর কাছে শহরের ইনভেস্টরের টাকা পৌঁছে দেওয়া, আর দুই পক্ষের লাভ নিশ্চিত করা।",
    "ceo.contact": "যোগাযোগ:",
    "footer.about": "গাংচিল একটি কৃষি ফিনটেক প্ল্যাটফর্ম — ইনভেস্টর আর খামারীকে এক জায়গায় আনে।",
    "footer.contact": "যোগাযোগ",
    "footer.rights": "© ২০২৬ গাংচিল — সর্বস্বত্ব সংরক্ষিত"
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
    "hero.chip3": "From just ৳5,000",
    "hero.start": "All projects start: January 2027",
    "hero.tagline": "connecting farms / corporate trade",
    "stats.title": "Everything in the open — the Gangchil dashboard",
    "stats.sub": "How many farmers, how many investors, how much invested — every number is visible here.",
    "stats.farmers": "Farmers",
    "stats.investors": "Investors",
    "stats.invested": "Total invested (BDT)",
    "stats.projects": "Projects",
    "stats.note": "Numbers are updated every day.",
    "how.eyebrow": "How it works",
    "how.title": "Three parties, one platform",
    "how.sub": "Gangchil sits in the middle and organises everything — the investor provides the money, the farmer does the work, Gangchil looks after it all.",
    "how.1t": "The investor invests",
    "how.1d": "Choose a project and invest from just ৳5,000. There is a written agreement with stamp.",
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
    "form.ok": "Thank you! We received your details. The Gangchil team will contact you soon.",
    "farmTypes": ["Shrimp gher", "Cow & goat farm", "Mango orchard", "Chicken farm", "Agriculture", "Vegetables", "Other"],
    "ceo.eyebrow": "About us",
    "ceo.title": "The person behind Gangchil",
    "ceo.role": "Founder & CEO, Gangchil",
    "ceo.quote": "“A farmer's hard work and an investor's trust — Gangchil stands between the two and makes it work.”",
    "ceo.text": "Gangchil has one goal — to carry the city investor's money to the village farmer, and make sure both sides profit.",
    "ceo.contact": "Contact:",
    "footer.about": "Gangchil is an agri-fintech platform — it brings investors and farmers together in one place.",
    "footer.contact": "Contact",
    "footer.rights": "© 2026 Gangchil — All rights reserved"
  }
};

let lang = "bn";
try { lang = localStorage.getItem("gangchil-lang") || "bn"; } catch (e) { lang = "bn"; }

/* বাংলা সংখ্যা */
function bnDigits(s) {
  return String(s).replace(/[0-9]/g, d => "০১২৩৪৫৬৭৮৯"[+d]);
}
function fmtNum(n) { return lang === "bn" ? bnDigits(n) : String(n); }
function fmtMoney(n) {
  if (lang === "bn") return bnDigits(n.toLocaleString("en-IN"));
  return n.toLocaleString("en-IN");
}
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.bn[key] || key; }

/* ---------- ভাষা প্রয়োগ ---------- */
function applyLang() {
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  renderStats();
  renderProjects();
  renderFormOptions();
  try { localStorage.setItem("gangchil-lang", lang); } catch (e) {}
}

/* ---------- ড্যাশবোর্ড ---------- */
function renderStats() {
  const d = GANGCHIL_DATA.dashboard;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("stat-farmers", fmtNum(d.farmers));
  set("stat-investors", fmtNum(d.investors));
  set("stat-invested", fmtMoney(d.totalInvested));
  set("stat-projects", fmtNum(d.projects));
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
          <div class="fact"><small>${t("proj.location")}</small><b>${lang === "bn" ? "সাতক্ষীরা" : "Satkhira"}</b></div>
          <div class="fact"><small>${t("proj.return")}</small><b>${ret}</b></div>
        </div>
        <div class="return-pill">${ret}<small>${t("proj.returnNote")}</small></div>
        <button class="btn btn-blue" data-invest="${p.id}">${t("proj.invest")}</button>
        <p class="start">${t("proj.start")}</p>
      </div>
    </article>`;
  }).join("");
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
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.addEventListener("click", () => { lang = b.dataset.lang; applyLang(); });
  });
  document.querySelectorAll(".tabs button").forEach(b => {
    b.addEventListener("click", () => showTab(b.dataset.tab));
  });
  // ফর্ম জমা: স্ট্যাটিক সাইট — তথ্য কোথাও পাঠানো হয় না;
  // শুধু ধন্যবাদের বার্তা দেখানো হয়।
  ["form-investor", "form-farmer"].forEach(id => {
    const f = document.getElementById(id);
    if (!f) return;
    f.addEventListener("submit", e => {
      e.preventDefault();
      const ok = f.querySelector(".form-ok");
      if (ok) ok.classList.add("show");
      f.querySelector("button[type=submit]").disabled = true;
    });
  });
  applyLang();
});
