/* =========================================================
   معرض المصطفى للموتوسيكلات — البيانات والتفاعلات (Vanilla JS)
   يمكنك تعديل أو إضافة أي موتوسيكل بسهولة من قائمة MOTORCYCLES
   ========================================================= */

const WHATSAPP_NUMBER = "201060491800";

const CATEGORY_LABELS = {
  sport: "سبورت",
  naked: "نيكد",
  cruiser: "كروزر",
  adventure: "أدفنشر",
};

// بيانات الموتوسيكلات (مواصفات حقيقية + أسعار استرشادية بالجنيه المصري)
const MOTORCYCLES = [
  {
    id: "ducati-panigale-v4s",
    name: "Panigale V4 S",
    brand: "Ducati",
    year: "2026",
    category: "sport",
    image: "images/hero-panigale-v4s.jpg",
    price: "1,550,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "قمة الهندسة الإيطالية لمحبي الأداء الفائق على الطرق والحلبات بنظام تعليق إلكتروني Öhlins.",
    specs: {
      engine: "90° V4 Desmosedici Stradale",
      displacement: "1103 سي سي",
      power: "216 حصان",
      torque: "120.9 نيوتن.متر",
      gearbox: "6 سرعات + Quick Shift",
      weight: "187 كجم",
      tank: "17 لتر",
      topSpeed: "+300 كم/س",
    },
    spotlightOnly: true,
  },
  {
    id: "bmw-s1000rr",
    name: "S 1000 RR",
    brand: "BMW",
    year: "2026",
    category: "sport",
    image: "images/bmw-s1000rr.jpg",
    price: "1,650,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "سوبر بايك ألمانية بتقنية ShiftCam وأنظمة ثبات متطورة تجمع بين السيطرة الكاملة والتسارع المذهل.",
    specs: {
      engine: "4 سلندر خطي تبريد سائل",
      displacement: "999 سي سي",
      power: "210 حصان",
      torque: "113 نيوتن.متر",
      gearbox: "6 سرعات + Shift Assist",
      weight: "198 كجم",
      tank: "16.5 لتر",
      topSpeed: "303 كم/س",
    },
  },
  {
    id: "yamaha-yzf-r1",
    name: "YZF-R1",
    brand: "Yamaha",
    year: "2025",
    category: "sport",
    image: "images/yamaha-r1.jpg",
    price: "980,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "أسطورة يابانية بمحرك Crossplane مستوحى من MotoGP، تمنحك استجابة فورية وصوتاً لا يُنسى.",
    specs: {
      engine: "4 سلندر Crossplane",
      displacement: "998 سي سي",
      power: "200 حصان",
      torque: "112.4 نيوتن.متر",
      gearbox: "6 سرعات",
      weight: "201 كجم",
      tank: "17 لتر",
      topSpeed: "299 كم/س",
    },
  },
  {
    id: "kawasaki-zx10r",
    name: "Ninja ZX-10R",
    brand: "Kawasaki",
    year: "2025",
    category: "sport",
    image: "images/kawasaki-zx10r.jpg",
    price: "950,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "بطلة سباقات السوبر بايك بتصميم انسيابي حاد وأنظمة تحكم بالثبات والفرامل للقيادة الرياضية.",
    specs: {
      engine: "4 سلندر خطي تبريد سائل",
      displacement: "998 سي سي",
      power: "193 حصان",
      torque: "112 نيوتن.متر",
      gearbox: "6 سرعات + Quickshifter",
      weight: "207 كجم",
      tank: "17 لتر",
      topSpeed: "299 كم/س",
    },
  },
  {
    id: "ducati-streetfighter-v4",
    name: "Streetfighter V4",
    brand: "Ducati",
    year: "2025",
    category: "naked",
    image: "images/ducati-streetfighter-v4.jpg",
    price: "1,350,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "قوة السوبر بايك في قالب نيكد هجومي ومريح للاستخدام داخل المدينة والطرق السريعة.",
    specs: {
      engine: "90° V4 Desmosedici Stradale",
      displacement: "1103 سي سي",
      power: "208 حصان",
      torque: "123 نيوتن.متر",
      gearbox: "6 سرعات + DQS",
      weight: "197 كجم",
      tank: "16 لتر",
      topSpeed: "285 كم/س",
    },
  },
  {
    id: "harley-sportster-s",
    name: "Sportster S",
    brand: "Harley-Davidson",
    year: "2025",
    category: "cruiser",
    image: "images/harley-sportster-s.jpg",
    price: "1,050,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "كروزر عصرية بعضلات قوية وصوت عميق وإطارات عريضة تمنح حضوراً طاغياً على كل طريق.",
    specs: {
      engine: "V-Twin Revolution Max 1250T",
      displacement: "1252 سي سي",
      power: "121 حصان",
      torque: "125 نيوتن.متر",
      gearbox: "6 سرعات",
      weight: "228 كجم",
      tank: "11.8 لتر",
      topSpeed: "194 كم/س",
    },
  },
  {
    id: "bmw-r1250gs",
    name: "R 1250 GS Adventure",
    brand: "BMW",
    year: "2025",
    category: "adventure",
    image: "images/bmw-r1250gs.jpg",
    price: "1,480,000 ج.م",
    priceNote: "سعر استرشادي",
    shortDesc: "ملك الرحلات الطويلة والمغامرات بفضل المحرك المزدوج Boxer وتجهيزات الحماية والشنط الجانبية.",
    specs: {
      engine: "Boxer 2 سلندر ShiftCam",
      displacement: "1254 سي سي",
      power: "134 حصان",
      torque: "143 نيوتن.متر",
      gearbox: "6 سرعات",
      weight: "268 كجم",
      tank: "30 لتر",
      topSpeed: "200 كم/س",
    },
  },
];

// مراجع العناصر
const bikesGrid = document.getElementById("bikesGrid");
const emptyState = document.getElementById("emptyState");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const bikeModal = document.getElementById("bikeModal");
const modalContent = document.getElementById("modalContent");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const heroSpotlightBtn = document.getElementById("heroSpotlightBtn");
const scrollDownBtn = document.getElementById("scrollDownBtn");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const yearSpan = document.getElementById("currentYear");

let activeFilter = "all";
let searchTerm = "";

// تحديث سنة حقوق النشر
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// توليد رابط واتساب جاهز لكل دراجة
function createWhatsAppUrl(bikeName) {
  const message = `مرحباً معرض المصطفى، أريد الاستفسار عن ${bikeName} والسعر النهائي وحالة التوافر.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// عرض البطاقات حسب الفلتر والبحث
function renderBikes() {
  const list = MOTORCYCLES.filter((bike) => !bike.spotlightOnly);
  const filtered = list.filter((bike) => {
    const matchesCategory = activeFilter === "all" || bike.category === activeFilter;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      bike.name.toLowerCase().includes(query) ||
      bike.brand.toLowerCase().includes(query) ||
      bike.year.includes(query) ||
      CATEGORY_LABELS[bike.category].includes(query);
    return matchesCategory && matchesSearch;
  });

  bikesGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((bike) => {
    const card = document.createElement("article");
    card.className = "bike-card";
    card.innerHTML = `
      <div class="bike-media">
        <span class="bike-badge">${CATEGORY_LABELS[bike.category]}</span>
        <img src="${bike.image}" alt="${bike.brand} ${bike.name}" loading="lazy" />
      </div>
      <div class="bike-body">
        <div class="bike-meta">
          <span>${bike.brand}</span>
          <span>موديل ${bike.year}</span>
        </div>
        <h3 class="bike-name">${bike.name}</h3>
        <p class="bike-desc">${bike.shortDesc}</p>
        <div class="bike-specs">
          <div class="spec-pill">
            <span>السعة</span>
            <strong>${bike.specs.displacement}</strong>
          </div>
          <div class="spec-pill">
            <span>القوة</span>
            <strong>${bike.specs.power}</strong>
          </div>
          <div class="spec-pill">
            <span>السرعة</span>
            <strong>${bike.specs.topSpeed}</strong>
          </div>
        </div>
        <div class="bike-footer">
          <div class="bike-price">
            <small>${bike.priceNote}</small>
            <strong>${bike.price}</strong>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-bike-id="${bike.id}">
            التفاصيل
          </button>
        </div>
      </div>
    `;
    bikesGrid.appendChild(card);
  });

  bikesGrid.querySelectorAll("[data-bike-id]").forEach((btn) => {
    btn.addEventListener("click", () => openBikeModal(btn.dataset.bikeId));
  });
}

// فتح نافذة التفاصيل الكاملة
function openBikeModal(bikeId) {
  const bike = MOTORCYCLES.find((item) => item.id === bikeId);
  if (!bike) return;

  modalContent.innerHTML = `
    <img src="${bike.image}" alt="${bike.brand} ${bike.name}" class="modal-hero-img" />
    <div class="modal-details">
      <div class="modal-top">
        <div>
          <span class="section-tag">${bike.brand} &bull; ${CATEGORY_LABELS[bike.category]} &bull; موديل ${bike.year}</span>
          <h3 class="modal-title" id="modalTitle">${bike.name}</h3>
        </div>
        <div class="modal-price">${bike.price}</div>
      </div>
      <p style="color:#D2D2DA; margin-bottom:1rem;">${bike.shortDesc}</p>
      <div class="modal-specs-grid">
        <div class="modal-spec-box"><span>المحرك</span><strong>${bike.specs.engine}</strong></div>
        <div class="modal-spec-box"><span>السعة اللترية</span><strong>${bike.specs.displacement}</strong></div>
        <div class="modal-spec-box"><span>القوة القصوى</span><strong>${bike.specs.power}</strong></div>
        <div class="modal-spec-box"><span>العزم</span><strong>${bike.specs.torque}</strong></div>
        <div class="modal-spec-box"><span>ناقل الحركة</span><strong>${bike.specs.gearbox}</strong></div>
        <div class="modal-spec-box"><span>الوزن</span><strong>${bike.specs.weight}</strong></div>
        <div class="modal-spec-box"><span>سعة الخزان</span><strong>${bike.specs.tank}</strong></div>
        <div class="modal-spec-box"><span>السرعة القصوى</span><strong>${bike.specs.topSpeed}</strong></div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.8rem; align-items:center;">
        <a href="${createWhatsAppUrl(bike.brand + ' ' + bike.name)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          استفسر عبر واتساب
        </a>
        <a href="tel:01060491800" class="btn btn-outline">اتصال: 01060491800</a>
      </div>
    </div>
  `;

  bikeModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBikeModal() {
  bikeModal.hidden = true;
  document.body.style.overflow = "";
}

// أحداث النافذة المنبثقة
modalCloseBtn.addEventListener("click", closeBikeModal);
bikeModal.addEventListener("click", (e) => {
  if (e.target === bikeModal) closeBikeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !bikeModal.hidden) closeBikeModal();
});

if (heroSpotlightBtn) {
  heroSpotlightBtn.addEventListener("click", () => openBikeModal("ducati-panigale-v4s"));
}

// أحداث الفلترة والبحث
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeFilter = btn.dataset.filter;
    renderBikes();
  });
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderBikes();
});

// القائمة على الموبايل
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// أزرار النزول والرجوع للأعلى + تأثير الهيدر
function updateScrollUI() {
  const y = window.scrollY;
  siteHeader.classList.toggle("scrolled", y > 40);

  const showTop = y > 420;
  scrollTopBtn.classList.toggle("visible", showTop);
  scrollDownBtn.classList.toggle("hidden", showTop);
}

scrollDownBtn.addEventListener("click", () => {
  document.getElementById("motorcycles").scrollIntoView({ behavior: "smooth" });
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// ظهور تدريجي ناعم للعناصر عند النزول
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("in-view"));
}

// تشغيل العرض الأولي
renderBikes();
