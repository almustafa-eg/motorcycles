/* =========================================================
   معرض المصطفى للموتوسيكلات — كتالوج 100 موتوسيكل (Vanilla JS)
   يمكنك تعديل أو إضافة أي موتوسيكل بسهولة من قائمة MOTORCYCLES
   ========================================================= */

const WHATSAPP_NUMBER = "201060491800";
const PAGE_SIZE = 12;

const CATEGORY_LABELS = {
  economy: "اقتصادي",
  scooter: "سكوتر",
  sport: "سبورت",
  naked: "نيكد",
  cruiser: "كروزر",
  adventure: "أدفنشر",
};

// 100 موتوسيكل — تشمل الفئة الاقتصادية (38–78 ألف جنيه)، السكوترات، المتوسطة، والفاخرة
const MOTORCYCLES = [
  {
    "id": "bajaj-boxer-bm150",
    "name": "Boxer BM 150",
    "brand": "Bajaj",
    "year": "2026",
    "category": "economy",
    "image": "https://cdn.bajajauto.com/ar-lb/-/media/globalbajajauto/common-media/360/bikes/boxer/150-bm/ebony-black/01.png",
    "priceNum": 55000,
    "price": "55,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أشهر موتوسيكل عملي واقتصادي في مصر للعمل اليومي وتوفير البنزين.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "12 حصان",
      "torque": "12.2 نيوتن.متر",
      "gearbox": "4 أو 5 سرعات",
      "weight": "123 كجم",
      "tank": "11 لتر",
      "topSpeed": "110 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "bajaj-boxer-x150",
    "name": "Boxer X 150",
    "brand": "Bajaj",
    "year": "2026",
    "category": "economy",
    "image": "https://cdn.bajajauto.com/ar-eg/-/media/globalbajajauto/common-media/360/latam/boxer-150-hd/red/00.webp",
    "priceNum": 62000,
    "price": "62,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "نسخة محسنة من بوكسر بمظهر عصري وكاوتش عريض يتحمل الطرق المصرية.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "12 حصان",
      "torque": "12.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "125 كجم",
      "tank": "11 لتر",
      "topSpeed": "110 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "tvs-hlx-150",
    "name": "HLX 150",
    "brand": "TVS",
    "year": "2025",
    "category": "economy",
    "image": "https://www.tvsmotor.com/ke/-/media/Feature/IB/Webp-Images/NewUI/Product/Non-premium/HLX-150-5-G-refresh-Kenya/Colours/Red_800x600.webp",
    "priceNum": 52300,
    "price": "52,300 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "موتوسيكل عملي اقتصادي مريح جداً للاستخدام اليومي والدليفري.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "147 سي سي",
      "power": "12 حصان",
      "torque": "12.3 نيوتن.متر",
      "gearbox": "4 أو 5 سرعات",
      "weight": "122 كجم",
      "tank": "12 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "tvs-hlx-150f",
    "name": "HLX 150 F",
    "brand": "TVS",
    "year": "2025",
    "category": "economy",
    "image": "https://tvs-sa.co.za/wp-content/uploads/2026/07/Blue-copy.png",
    "priceNum": 55750,
    "price": "55,750 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "فئة HLX المحدثة بهيكل متين واقتصاد ممتاز في استهلاك الوقود.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "147 سي سي",
      "power": "12.1 حصان",
      "torque": "12.3 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "124 كجم",
      "tank": "12 لتر",
      "topSpeed": "108 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "tvs-xl-100",
    "name": "XL 100",
    "brand": "TVS",
    "year": "2025",
    "category": "economy",
    "image": "https://www.tvsmotor.com/ke/-/media/Feature/IB/Webp-Images/NewUI/Product/Non-premium/HLX-150-5-G-refresh-Kenya/Colours/Red_800x600.webp",
    "priceNum": 38750,
    "price": "38,750 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "خفيف الوزن واقتصادي لأقصى درجة للمشاوير القصيرة والعمل.",
    "specs": {
      "engine": "1 سلندر 4 أشواط",
      "displacement": "100 سي سي",
      "power": "4.3 حصان",
      "torque": "6.5 نيوتن.متر",
      "gearbox": "أوتوماتيك",
      "weight": "89 كجم",
      "tank": "4 لتر",
      "topSpeed": "70 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "dayun-4-150",
    "name": "Dayun 4",
    "brand": "Dayun",
    "year": "2026",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/4c4a8c66-5df2-4d8b-bffb-0ddca1b8d9fc/large.jpg",
    "priceNum": 43500,
    "price": "43,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أحد أكثر الموتوسيكلات انتشاراً في مصر لسهولة صيانته وتوافر قطع غياره.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.5 حصان",
      "torque": "10.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "118 كجم",
      "tank": "12 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "dayun-4-200",
    "name": "Dayun 4 Express",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/22cb3e16-3d07-477c-9fe5-d5f63c2bb545/medium.jpg",
    "priceNum": 47000,
    "price": "47,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "محرك أقوى بسعة 200 سي سي مناسب للرحلات اليومية والأحمال.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14 حصان",
      "torque": "13.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "126 كجم",
      "tank": "13 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "dayun-2-150",
    "name": "Dayun 2",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/4c4a8c66-5df2-4d8b-bffb-0ddca1b8d9fc/large.jpg",
    "priceNum": 41000,
    "price": "41,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "اختيار اقتصادي موثوق للمبتدئين وبميزانية مريحة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11 حصان",
      "torque": "10 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "115 كجم",
      "tank": "11 لتر",
      "topSpeed": "100 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "dayun-6-150",
    "name": "Dayun 6",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/22cb3e16-3d07-477c-9fe5-d5f63c2bb545/medium.jpg",
    "priceNum": 46000,
    "price": "46,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم كلاسيكي عملي مع مقعد مريح للمشاوير الطويلة داخل المدينة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "12 حصان",
      "torque": "11 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "120 كجم",
      "tank": "13 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "dayun-26-max",
    "name": "Dayun 26 Max",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 65000,
    "price": "65,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مظهر رياضي عصري مع سعر اقتصادي ممتاز ومواصفات متوازنة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "15 حصان",
      "torque": "14.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "136 كجم",
      "tank": "14 لتر",
      "topSpeed": "120 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "dayun-adv-200",
    "name": "Dayun ADV 200",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 65000,
    "price": "65,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم مغامرات اقتصادي بارتفاع جيد يناسب مختلف الطرق.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "15.5 حصان",
      "torque": "14.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "140 كجم",
      "tank": "15 لتر",
      "topSpeed": "120 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "dayun-40",
    "name": "Dayun 40",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/4c4a8c66-5df2-4d8b-bffb-0ddca1b8d9fc/large.jpg",
    "priceNum": 58000,
    "price": "58,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "فئة دايون الشهيرة بشاسيه قوي وتصميم شبابي مميز.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14.5 حصان",
      "torque": "13.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "132 كجم",
      "tank": "14 لتر",
      "topSpeed": "118 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "dayun-dmax-200",
    "name": "Dayun D-Max",
    "brand": "Dayun",
    "year": "2025",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 56000,
    "price": "56,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أداء عملي وسحب ممتاز داخل المدينة بسعر مناسب.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14 حصان",
      "torque": "13.2 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "130 كجم",
      "tank": "13 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "haojiang-3-150",
    "name": "Haojiang 3",
    "brand": "Haojiang",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/eae8cc73-9ead-405e-ad5a-98f904204558/large.jpg",
    "priceNum": 45000,
    "price": "45,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "هوجن 3 الكلاسيكي المعروف بقوة التحمل ورخص الصيانة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.5 حصان",
      "torque": "10.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "119 كجم",
      "tank": "12 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "haojiang-3a-150",
    "name": "Haojiang 3A",
    "brand": "Haojiang",
    "year": "2026",
    "category": "economy",
    "image": "https://image.made-in-china.com/2f0j00pGDesJYhHBzr/Hj150-4-Jumbo-Motorcycle-for-Egypt-Similar-Design-to-Haojue-Haojiang-Double-Muffler.jpg",
    "priceNum": 46500,
    "price": "46,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "إصدار محدث بتفاصيل شكلية أنيقة وأداء يومي مستقر.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.8 حصان",
      "torque": "11 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "120 كجم",
      "tank": "12 لتر",
      "topSpeed": "108 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "haojiang-4-150",
    "name": "Haojiang 4 (150cc)",
    "brand": "Haojiang",
    "year": "2026",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/eae8cc73-9ead-405e-ad5a-98f904204558/large.jpg",
    "priceNum": 44000,
    "price": "44,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "موتوسيكل عملي محبوب جداً ومناسب للعمل والدراسة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "12 حصان",
      "torque": "11.2 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "122 كجم",
      "tank": "12.5 لتر",
      "topSpeed": "108 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "haojiang-4-200",
    "name": "Haojiang 4 (200cc)",
    "brand": "Haojiang",
    "year": "2026",
    "category": "economy",
    "image": "https://image.made-in-china.com/2f0j00pGDesJYhHBzr/Hj150-4-Jumbo-Motorcycle-for-Egypt-Similar-Design-to-Haojue-Haojiang-Double-Muffler.jpg",
    "priceNum": 48000,
    "price": "48,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "عزم أعلى مع نفس الاقتصادية وسهولة الصيانة في كل مكان.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14 حصان",
      "torque": "13.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "127 كجم",
      "tank": "12.5 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "haojiang-f250",
    "name": "Haojiang F250",
    "brand": "Haojiang",
    "year": "2026",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 64000,
    "price": "64,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أفضل قيمة مقابل سعر في فئة الـ250 سي سي بشكل شبابي هجومي.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "250 سي سي",
      "power": "18 حصان",
      "torque": "17.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "145 كجم",
      "tank": "14 لتر",
      "topSpeed": "135 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "haojiang-f250-pro",
    "name": "Haojiang F250 ABS",
    "brand": "Haojiang",
    "year": "2026",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 68500,
    "price": "68,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "نسخة محسنة من F250 بإضاءة LED وعداد ديجيتال متطور.",
    "specs": {
      "engine": "1 سلندر تبريد هواء/زيت",
      "displacement": "250 سي سي",
      "power": "18.5 حصان",
      "torque": "18 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "148 كجم",
      "tank": "14 لتر",
      "topSpeed": "135 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "haojiang-l250",
    "name": "Haojiang L250",
    "brand": "Haojiang",
    "year": "2026",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 72000,
    "price": "72,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "هوجن L250 بمقعد مريح وثبات ممتاز على الطرق السريعة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "250 سي سي",
      "power": "17.5 حصان",
      "torque": "17 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "146 كجم",
      "tank": "15 لتر",
      "topSpeed": "130 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "haojiang-h250",
    "name": "Haojiang H250",
    "brand": "Haojiang",
    "year": "2025",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 53000,
    "price": "53,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سعر منافس جداً لمحرك 250 سي سي مع قطع غيار متوافرة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "250 سي سي",
      "power": "16.5 حصان",
      "torque": "16 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "142 كجم",
      "tank": "14 لتر",
      "topSpeed": "125 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "haojiang-vmax-250",
    "name": "Haojiang Vmax 250",
    "brand": "Haojiang",
    "year": "2025",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 61000,
    "price": "61,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مظهر كروزر مريح بوزن متوازن للقيادة اليومية والرحلات.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "250 سي سي",
      "power": "17 حصان",
      "torque": "16.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "145 كجم",
      "tank": "14 لتر",
      "topSpeed": "128 كم/س"
    },
    "fallbackImage": "images/economy-cruiser-200.jpg",
    "lightStage": false
  },
  {
    "id": "haojiang-flamingo",
    "name": "Haojiang Flamingo",
    "brand": "Haojiang",
    "year": "2025",
    "category": "economy",
    "image": "https://image.made-in-china.com/2f0j00pGDesJYhHBzr/Hj150-4-Jumbo-Motorcycle-for-Egypt-Similar-Design-to-Haojue-Haojiang-Double-Muffler.jpg",
    "priceNum": 42500,
    "price": "42,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "دراجة عملية خفيفة وسهلة التحكم في الزحام.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11 حصان",
      "torque": "10.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "115 كجم",
      "tank": "11 لتر",
      "topSpeed": "100 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "halawa-alicanto",
    "name": "Halawa Alicanto",
    "brand": "Halawa",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/4c4a8c66-5df2-4d8b-bffb-0ddca1b8d9fc/large.jpg",
    "priceNum": 49500,
    "price": "49,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "حلاوة إليكانتو الشهير بشكله الجذاب وأدائه العملي في الشارع المصري.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14 حصان",
      "torque": "13.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "134 كجم",
      "tank": "13 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "halawa-express-150",
    "name": "Halawa Express 150",
    "brand": "Halawa",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/eae8cc73-9ead-405e-ad5a-98f904204558/large.jpg",
    "priceNum": 43000,
    "price": "43,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مصمم للعمل اليومي الشاق مع استهلاك منخفض جداً للبنزين.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.5 حصان",
      "torque": "10.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "120 كجم",
      "tank": "12 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "halawa-taiger-200",
    "name": "Halawa Taiger 200",
    "brand": "Halawa",
    "year": "2025",
    "category": "economy",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/ClassifiedMotorcycles/org_70c48c68-3f56-4c52-8e91-60784470d821.jpeg",
    "priceNum": 54000,
    "price": "54,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "توازن جميل بين الشكل الرياضي والسعر الاقتصادي.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14.5 حصان",
      "torque": "13.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "135 كجم",
      "tank": "13 لتر",
      "topSpeed": "118 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": false
  },
  {
    "id": "wing-150",
    "name": "Wing 150",
    "brand": "Wing",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/22cb3e16-3d07-477c-9fe5-d5f63c2bb545/medium.jpg",
    "priceNum": 40500,
    "price": "40,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "اختيار اقتصادي جداً للتنقلات اليومية داخل المدن.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11 حصان",
      "torque": "10.2 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "116 كجم",
      "tank": "11 لتر",
      "topSpeed": "100 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "wing-200",
    "name": "Wing 200",
    "brand": "Wing",
    "year": "2025",
    "category": "economy",
    "image": "https://image.made-in-china.com/2f0j00pGDesJYhHBzr/Hj150-4-Jumbo-Motorcycle-for-Egypt-Similar-Design-to-Haojue-Haojiang-Double-Muffler.jpg",
    "priceNum": 45500,
    "price": "45,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سحب أقوى من فئة 150 بنفس السعر الاقتصادي المعقول.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "13.5 حصان",
      "torque": "13 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "124 كجم",
      "tank": "12 لتر",
      "topSpeed": "112 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "benelli-vlr-150",
    "name": "Benelli VLR 150",
    "brand": "Benelli",
    "year": "2026",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8866/conversions/2560x2180-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 62000,
    "price": "62,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "لمسة بينيلي الإيطالية في فئة اقتصادية أنيقة وناعمة في القيادة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "12.5 حصان",
      "torque": "12.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "132 كجم",
      "tank": "14 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "benelli-vlr-200",
    "name": "Benelli VLR 200 Sport",
    "brand": "Benelli",
    "year": "2026",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8866/conversions/2560x2180-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 65000,
    "price": "65,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "موتوسيكل شبابي متكامل بأداء ممتاز وسعر في المتناول.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14.5 حصان",
      "torque": "14.2 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "136 كجم",
      "tank": "14 لتر",
      "topSpeed": "125 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "benelli-tnt-150",
    "name": "Benelli TNT 150",
    "brand": "Benelli",
    "year": "2025",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8359/conversions/2560x2180-(1)-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 58500,
    "price": "58,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم نيكد عصري وجودة تصنيع ممتازة في الفئة الاقتصادية.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "148 سي سي",
      "power": "12.1 حصان",
      "torque": "11.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "121 كجم",
      "tank": "13.5 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "benelli-tnt-250-eco",
    "name": "Benelli TNT 250",
    "brand": "Benelli",
    "year": "2025",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8353/conversions/TNT-150i-[Before-2020]-White-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 76000,
    "price": "76,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "محرك قوي ونشط بتصميم أوروبي جذاب للمبتدئين والمتقدمين.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "249 سي سي",
      "power": "24.5 حصان",
      "torque": "21 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "155 كجم",
      "tank": "17 لتر",
      "topSpeed": "145 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "benelli-vlm-200",
    "name": "Benelli VLM 200",
    "brand": "Benelli",
    "year": "2025",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8866/conversions/2560x2180-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 77900,
    "price": "77,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "قيادة مريحة وثبات ملحوظ على السرعات المتوسطة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "200 سي سي",
      "power": "14 حصان",
      "torque": "14 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "140 كجم",
      "tank": "17 لتر",
      "topSpeed": "122 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "keeway-rks-150",
    "name": "RKS 150",
    "brand": "Keeway",
    "year": "2025",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8866/conversions/2560x2180-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 51000,
    "price": "51,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "دراجة ناعمة واقتصادية للاستخدام اليومي داخل المدينة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "149 سي سي",
      "power": "11.5 حصان",
      "torque": "10.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "127 كجم",
      "tank": "16 لتر",
      "topSpeed": "110 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "keeway-rke-150",
    "name": "RKE 150",
    "brand": "Keeway",
    "year": "2025",
    "category": "economy",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8359/conversions/2560x2180-(1)-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 49000,
    "price": "49,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم بسيط واقتصاد ممتاز في استهلاك البنزين.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "149 سي سي",
      "power": "11.3 حصان",
      "torque": "10.5 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "125 كجم",
      "tank": "15 لتر",
      "topSpeed": "108 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "keeway-superlight-200",
    "name": "Superlight 200",
    "brand": "Keeway",
    "year": "2026",
    "category": "cruiser",
    "image": "https://contactcars.fra1.cdn.digitaloceanspaces.com/contactcars-production/Images/Large/Trims/69258d3d328c4d9996b70233f8b48519_93246852-049d-4fb9-bd43-5881200876bf.jpeg",
    "priceNum": 77000,
    "price": "77,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "كروزر كلاسيكية رائعة بسعر اقتصادي وحضور مميز على الطريق.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "197 سي سي",
      "power": "13 حصان",
      "torque": "13.9 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "134 كجم",
      "tank": "15 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/economy-cruiser-200.jpg",
    "lightStage": true
  },
  {
    "id": "hawa-r8-150",
    "name": "Hawa R8",
    "brand": "Hawa",
    "year": "2026",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/4c4a8c66-5df2-4d8b-bffb-0ddca1b8d9fc/large.jpg",
    "priceNum": 47500,
    "price": "47,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "شكل شبابي متميز بسعر أقل من 50 ألف جنيه.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "12 حصان",
      "torque": "11 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "128 كجم",
      "tank": "13 لتر",
      "topSpeed": "110 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "vigorey-150",
    "name": "Vigorey 150",
    "brand": "Vigorey",
    "year": "2026",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/22cb3e16-3d07-477c-9fe5-d5f63c2bb545/medium.jpg",
    "priceNum": 45000,
    "price": "45,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "اقتصادي وعملي للمشاوير اليومية مع صيانة سهلة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.5 حصان",
      "torque": "10.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "119 كجم",
      "tank": "12 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "wuyang-150",
    "name": "Wuyang 150",
    "brand": "Wuyang",
    "year": "2025",
    "category": "economy",
    "image": "https://legion-images.hatla2ee.com/original_image/eae8cc73-9ead-405e-ad5a-98f904204558/large.jpg",
    "priceNum": 41500,
    "price": "41,500 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "موتوسيكل يومي اقتصادي يجمع البساطة والاعتمادية.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11 حصان",
      "torque": "10.2 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "117 كجم",
      "tank": "11.5 لتر",
      "topSpeed": "100 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "haoji-ka-150",
    "name": "Haoji KA 150",
    "brand": "Haoji",
    "year": "2025",
    "category": "economy",
    "image": "https://image.made-in-china.com/2f0j00pGDesJYhHBzr/Hj150-4-Jumbo-Motorcycle-for-Egypt-Similar-Design-to-Haojue-Haojiang-Double-Muffler.jpg",
    "priceNum": 42000,
    "price": "42,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "خيار عملي وموفر للوقود للرحلات اليومية.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11 حصان",
      "torque": "10.4 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "118 كجم",
      "tank": "12 لتر",
      "topSpeed": "102 كم/س"
    },
    "fallbackImage": "images/economy-commuter.jpg",
    "lightStage": true
  },
  {
    "id": "hawa-marino-classic",
    "name": "Marino Classic 150",
    "brand": "Hawa",
    "year": "2025",
    "category": "scooter",
    "image": "https://stores.wheels-scooters.com/api/uploads/a49c9a689f9a80957698ae77.jpg",
    "priceNum": 49000,
    "price": "49,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سكوتر كلاسيكي اقتصادي جداً للتنقل السلس في الزحام.",
    "specs": {
      "engine": "1 سلندر أوتوماتيك",
      "displacement": "150 سي سي",
      "power": "8.5 حصان",
      "torque": "9 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "105 كجم",
      "tank": "5.5 لتر",
      "topSpeed": "90 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "hawa-marino-sport",
    "name": "Marino Sport 150",
    "brand": "Hawa",
    "year": "2025",
    "category": "scooter",
    "image": "https://stores.wheels-scooters.com/api/uploads/0e806a7c325cf5f964248c33.jpg",
    "priceNum": 52000,
    "price": "52,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سكوتر عملي بلمسة رياضية وسعر في الفئة الاقتصادية.",
    "specs": {
      "engine": "1 سلندر أوتوماتيك",
      "displacement": "150 سي سي",
      "power": "9 حصان",
      "torque": "9.5 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "108 كجم",
      "tank": "6 لتر",
      "topSpeed": "92 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "hawa-xmax-150",
    "name": "X-Max 150",
    "brand": "Hawa",
    "year": "2025",
    "category": "scooter",
    "image": "https://legion-images.hatla2ee.com/original_image/5fabb445-6e31-4037-a5fe-d725796bee4a/full.png",
    "priceNum": 56000,
    "price": "56,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مقعد مريح وتصميم انسيابي بسعر اقتصادي جذاب.",
    "specs": {
      "engine": "1 سلندر أوتوماتيك",
      "displacement": "150 سي سي",
      "power": "9.5 حصان",
      "torque": "10 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "112 كجم",
      "tank": "6.5 لتر",
      "topSpeed": "95 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-orbit-2-150",
    "name": "Orbit 2 150",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://stores.wheels-scooters.com/api/uploads/0696b5dfdc6dd3b7de39ca06.jpg?w=1200",
    "priceNum": 59900,
    "price": "59,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أرخص سكوتر اعتمادي من SYM، مثالي للمدينة والمشاوير اليومية.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "10.2 حصان",
      "torque": "10.5 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "114 كجم",
      "tank": "5.7 لتر",
      "topSpeed": "95 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-fiddle-2-150",
    "name": "Fiddle 2 150",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://stores.wheels-scooters.com/api/uploads/a49c9a689f9a80957698ae77.jpg",
    "priceNum": 64700,
    "price": "64,700 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم كلاسيكي أوروبي أنيق مع راحة ممتازة داخل المدينة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "10.3 حصان",
      "torque": "10.7 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "116 كجم",
      "tank": "6.5 لتر",
      "topSpeed": "98 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-jet-4-150",
    "name": "Jet 4 150",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://stores.wheels-scooters.com/api/uploads/0e806a7c325cf5f964248c33.jpg",
    "priceNum": 68900,
    "price": "68,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سكوتر رياضي خفيف وحاد التوجيه مناسب للشباب.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "10.5 حصان",
      "torque": "11 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "118 كجم",
      "tank": "5.5 لتر",
      "topSpeed": "100 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-symphony-sr-150",
    "name": "Symphony SR 150",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://legion-images.hatla2ee.com/original_image/0d7e2521-e4e3-4f91-a11e-fac3ed25fb98/large.jpg",
    "priceNum": 79900,
    "price": "79,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "عجلات كبيرة لثبات أفضل على المطبات والطرق غير المستوية.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11 حصان",
      "torque": "11.2 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "121 كجم",
      "tank": "6 لتر",
      "topSpeed": "102 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-symphony-sr-200",
    "name": "Symphony SR 200",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://legion-images.hatla2ee.com/original_image/0d7e2521-e4e3-4f91-a11e-fac3ed25fb98/large.jpg",
    "priceNum": 84900,
    "price": "84,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أداء أقوى وراحة أعلى في التنقلات اليومية والطرق السريعة.",
    "specs": {
      "engine": "1 سلندر حقن إلكتروني",
      "displacement": "169 سي سي",
      "power": "12.5 حصان",
      "torque": "12.8 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "123 كجم",
      "tank": "6.5 لتر",
      "topSpeed": "110 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-symphony-st-200",
    "name": "Symphony ST 200",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://legion-images.hatla2ee.com/original_image/0d7e2521-e4e3-4f91-a11e-fac3ed25fb98/large.jpg",
    "priceNum": 83900,
    "price": "83,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مساحة تخزين ممتازة وتصميم أنيق للقيادة اليومية المريحة.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "169 سي سي",
      "power": "12.5 حصان",
      "torque": "12.6 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "125 كجم",
      "tank": "7.5 لتر",
      "topSpeed": "110 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-fiddle-3-150",
    "name": "Fiddle 3 150",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://sym.co.za/wp-content/uploads/2023/04/Fiddle-II-Dark-Blue.jpg",
    "priceNum": 85400,
    "price": "85,400 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "لمسات كلاسيكية فاخرة مع اعتمادية عالية جداً.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.5 حصان",
      "torque": "11.5 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "120 كجم",
      "tank": "6.5 لتر",
      "topSpeed": "105 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-fiddle-4-200",
    "name": "Fiddle 4 200",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://legion-images.hatla2ee.com/original_image/f5e48aa4-7ac0-4031-9f28-42382a9c3459/full.png",
    "priceNum": 89900,
    "price": "89,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أحدث أجيال Fiddle بمحرك أقوى وأنظمة أمان متطورة.",
    "specs": {
      "engine": "1 سلندر حقن إلكتروني",
      "displacement": "169 سي سي",
      "power": "12.5 حصان",
      "torque": "12.8 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "124 كجم",
      "tank": "6.2 لتر",
      "topSpeed": "112 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-jet-14-150",
    "name": "Jet 14 150",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://legion-images.hatla2ee.com/original_image/5fabb445-6e31-4037-a5fe-d725796bee4a/full.png",
    "priceNum": 101900,
    "price": "101,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سكوتر عملي متكامل بإضاءة LED قوية وشكل عصري مميز.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "150 سي سي",
      "power": "11.8 حصان",
      "torque": "11.9 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "128 كجم",
      "tank": "7.5 لتر",
      "topSpeed": "108 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "sym-jet-14-200",
    "name": "Jet 14 200 Injection",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://xtremesym.co.za/wp-content/uploads/2023/05/Xtreme-SYM-JET-14-200-2.jpg",
    "priceNum": 122000,
    "price": "122,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "حقن إلكتروني اقتصادي وعزم رائع للطرق السريعة.",
    "specs": {
      "engine": "1 سلندر حقن إلكتروني",
      "displacement": "169 سي سي",
      "power": "12.8 حصان",
      "torque": "13.2 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "130 كجم",
      "tank": "7.5 لتر",
      "topSpeed": "115 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": false
  },
  {
    "id": "sym-cruisym-300",
    "name": "Cruisym 300",
    "brand": "SYM",
    "year": "2025",
    "category": "scooter",
    "image": "https://www.sym-global.com/storage/architecture/product~126/product~134/product~166/product~180/color/WH.webp",
    "priceNum": 274900,
    "price": "274,900 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "ماكسي سكوتر مريح للسفر والرحلات الطويلة بثبات فائق.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "278 سي سي",
      "power": "26 حصان",
      "torque": "26.2 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "194 كجم",
      "tank": "12 لتر",
      "topSpeed": "138 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "kymco-xciting-vs400",
    "name": "Xciting VS 400",
    "brand": "Kymco",
    "year": "2025",
    "category": "scooter",
    "image": "https://cyclesdevos.be/wp-content/uploads/2022/07/maxi-xciting-vs-400_48-1374x917-c-f.jpg",
    "priceNum": 400000,
    "price": "400,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "فخامة وقوة في عالم الماكسي سكوتر للسفر اليومي والممتع.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "399 سي سي",
      "power": "33.5 حصان",
      "torque": "37.5 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "213 كجم",
      "tank": "12.5 لتر",
      "topSpeed": "150 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": false
  },
  {
    "id": "yamaha-tmax-560",
    "name": "TMAX 560 Tech MAX",
    "brand": "Yamaha",
    "year": "2026",
    "category": "scooter",
    "image": "https://cdn2.yamaha-motor.eu/prod/product-assets/2026/XP500A/2026-Yamaha-XP500A-EU-Tech_Kamo-Studio-001-03.jpg",
    "priceNum": 720000,
    "price": "720,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أيقونة الماكسي سكوتر الرياضية بتجهيزات فاخرة متكاملة.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "562 سي سي",
      "power": "47 حصان",
      "torque": "55.7 نيوتن.متر",
      "gearbox": "CVT أوتوماتيك",
      "weight": "218 كجم",
      "tank": "15 لتر",
      "topSpeed": "175 كم/س"
    },
    "fallbackImage": "images/scooter-urban.jpg",
    "lightStage": true
  },
  {
    "id": "tvs-apache-rtr-160",
    "name": "Apache RTR 160",
    "brand": "TVS",
    "year": "2025",
    "category": "naked",
    "image": "https://www.tvsmotor.com/tvs-apache/-/media/Brand-Pages/Apache/Apache-RTR/APACHE-RTR-200-4V-1Ch-ABS/Concept/webp-images/Apache-200-4V--Profile-Shot---977-x-644-Pix.webp",
    "priceNum": 69990,
    "price": "69,990 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أباتشي الهندية الشهيرة باستجابة سريعة وتصميم رياضي مريح.",
    "specs": {
      "engine": "1 سلندر تبريد هواء",
      "displacement": "160 سي سي",
      "power": "15.8 حصان",
      "torque": "13.8 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "138 كجم",
      "tank": "12 لتر",
      "topSpeed": "118 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "tvs-apache-rtr-200",
    "name": "Apache RTR 200 4V",
    "brand": "TVS",
    "year": "2025",
    "category": "naked",
    "image": "https://www.bikewale.com/n/do6tehb_1868269.jpg",
    "priceNum": 96100,
    "price": "96,100 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تحكم ممتاز وفرامل ABS وأنماط قيادة في فئة سعرية رائعة.",
    "specs": {
      "engine": "1 سلندر تبريد زيت",
      "displacement": "198 سي سي",
      "power": "20.5 حصان",
      "torque": "17.2 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "152 كجم",
      "tank": "12 لتر",
      "topSpeed": "128 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "sym-nhx-200",
    "name": "NHX 200 ABS",
    "brand": "SYM",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn.keeway.com/benelli-3-0/media/8359/conversions/2560x2180-(1)-hd.png?x-oss-process=image/resize,w_1920,limit_1/quality,q_80/format,webp",
    "priceNum": 114700,
    "price": "114,700 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "نيكد عملية ومجهزة بفرامل ABS وتبريد سائل للثبات والأمان.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "183 سي سي",
      "power": "18 حصان",
      "torque": "15.7 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "146 كجم",
      "tank": "11 لتر",
      "topSpeed": "125 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "bajaj-pulsar-n160",
    "name": "Pulsar N160",
    "brand": "Bajaj",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn.bajajauto.com/en-lk/-/media/globalbajajauto/common-media/product-detail-page-banners/pulsar/ns-200-nepal.webp",
    "priceNum": 92000,
    "price": "92,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم حاد وأداء متوازن بين الاقتصادية ومتعة القيادة.",
    "specs": {
      "engine": "1 سلندر تبريد زيت",
      "displacement": "165 سي سي",
      "power": "15.8 حصان",
      "torque": "14.6 نيوتن.متر",
      "gearbox": "5 سرعات",
      "weight": "154 كجم",
      "tank": "14 لتر",
      "topSpeed": "120 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "bajaj-pulsar-ns200",
    "name": "Pulsar NS200",
    "brand": "Bajaj",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn.bajajauto.com/en-lk/-/media/globalbajajauto/common-media/product-detail-page-banners/pulsar/ns-200-nepal.webp",
    "priceNum": 118000,
    "price": "118,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "واحدة من أقوى الدراجات الشبابية الاقتصادية بتبريد سائل.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "200 سي سي",
      "power": "24 حصان",
      "torque": "18.7 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "158 كجم",
      "tank": "12 لتر",
      "topSpeed": "136 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "cfmoto-250nk",
    "name": "250NK",
    "brand": "CFMoto",
    "year": "2025",
    "category": "naked",
    "image": "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-2026-naked-bikes-390-duke-black-adjustability_%23SALL_%23AEPI_%23V1.png",
    "priceNum": 145000,
    "price": "145,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "شاشة TFT وتصميم أوروبي جريء بسعر منافس جداً.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "249 سي سي",
      "power": "27.5 حصان",
      "torque": "22 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "151 كجم",
      "tank": "12.5 لتر",
      "topSpeed": "142 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "cfmoto-300sr",
    "name": "300SR",
    "brand": "CFMoto",
    "year": "2025",
    "category": "sport",
    "image": "https://www.cfmoto.com/content/dam/cfmoto/site/global/product/motorcycle/sr---sport-racing/450sr-s/2024/outdoor/CFMOTO_450SR-S_Action_1.jpg",
    "priceNum": 185000,
    "price": "185,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "بداية ممتازة لعالم السبورت بتصميم انسيابي ووزن خفيف.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "292 سي سي",
      "power": "29 حصان",
      "torque": "25.3 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "165 كجم",
      "tank": "12 لتر",
      "topSpeed": "155 كم/س"
    },
    "fallbackImage": "images/kawasaki-zx10r.jpg",
    "lightStage": false
  },
  {
    "id": "cfmoto-450sr",
    "name": "450SR",
    "brand": "CFMoto",
    "year": "2026",
    "category": "sport",
    "image": "https://ridemotorsport.co.za/wp-content/uploads/2025/01/450SR-S-01-Nebula-White.jpg",
    "priceNum": 295000,
    "price": "295,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "صوت 2 سلندر رياضي ومواصفات سباق في فئة متوسطة مذهلة.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "449 سي سي",
      "power": "50 حصان",
      "torque": "39 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "168 كجم",
      "tank": "14 لتر",
      "topSpeed": "190 كم/س"
    },
    "fallbackImage": "images/yamaha-r1.jpg",
    "lightStage": true
  },
  {
    "id": "zontes-350r",
    "name": "350R",
    "brand": "Zontes",
    "year": "2025",
    "category": "naked",
    "image": "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-2026-naked-bikes-390-duke-black-adjustability_%23SALL_%23AEPI_%23V1.png",
    "priceNum": 220000,
    "price": "220,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تجهيزات إلكترونية عالية وتشغيل بدون مفتاح بتصميم مستقبلي.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "348 سي سي",
      "power": "39 حصان",
      "torque": "32.8 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "178 كجم",
      "tank": "15 لتر",
      "topSpeed": "160 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "benelli-trk-502",
    "name": "TRK 502X",
    "brand": "Benelli",
    "year": "2025",
    "category": "adventure",
    "image": "https://www.badhorsebikes.co.nz/wp-content/uploads/2020/07/BMW-R-1250-GS-Adventure.jpg",
    "priceNum": 315000,
    "price": "315,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أدفنشر اقتصادية للرحلات الطويلة داخل وخارج مصر.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "500 سي سي",
      "power": "47 حصان",
      "torque": "46 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "235 كجم",
      "tank": "20 لتر",
      "topSpeed": "165 كم/س"
    },
    "fallbackImage": "images/bmw-r1250gs.jpg",
    "lightStage": true
  },
  {
    "id": "ktm-duke-200",
    "name": "Duke 200",
    "brand": "KTM",
    "year": "2025",
    "category": "naked",
    "image": "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-2026-naked-bikes-390-duke-black-adjustability_%23SALL_%23AEPI_%23V1.png",
    "priceNum": 165000,
    "price": "165,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "رشاقة فائقة وأداء رياضي ممتع في شوارع المدينة.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "199 سي سي",
      "power": "25 حصان",
      "torque": "19.5 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "159 كجم",
      "tank": "13.4 لتر",
      "topSpeed": "142 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "ktm-duke-390",
    "name": "Duke 390",
    "brand": "KTM",
    "year": "2026",
    "category": "naked",
    "image": "https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-2026-naked-bikes-390-duke-black-adjustability_%23SALL_%23AEPI_%23V1.png",
    "priceNum": 290000,
    "price": "290,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "صاروخ الشوارع النمساوي بوزن خفيف وتسارع حاد جداً.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "398 سي سي",
      "power": "44 حصان",
      "torque": "39 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "165 كجم",
      "tank": "15 لتر",
      "topSpeed": "170 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "ktm-rc-390",
    "name": "RC 390",
    "brand": "KTM",
    "year": "2025",
    "category": "sport",
    "image": "https://ridemotorsport.co.za/wp-content/uploads/2025/01/450SR-S-01-Nebula-White.jpg",
    "priceNum": 310000,
    "price": "310,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "موتوسيكل رياضي رشيق بوضعية جلوس سباقية دقيقة.",
    "specs": {
      "engine": "1 سلندر تبريد سائل",
      "displacement": "373 سي سي",
      "power": "43 حصان",
      "torque": "37 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "172 كجم",
      "tank": "13.7 لتر",
      "topSpeed": "175 كم/س"
    },
    "fallbackImage": "images/kawasaki-zx10r.jpg",
    "lightStage": true
  },
  {
    "id": "kawasaki-ninja-400",
    "name": "Ninja 400",
    "brand": "Kawasaki",
    "year": "2025",
    "category": "sport",
    "image": "https://ultimatemotorcycling.com/wp-content/uploads/2019/10/2020-kawasaki-ninja-400-buyers-guide-2.jpg",
    "priceNum": 340000,
    "price": "340,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "التوازن المثالي للمبتدئين والمحترفين في فئة السبورت.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "399 سي سي",
      "power": "45 حصان",
      "torque": "37 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "168 كجم",
      "tank": "14 لتر",
      "topSpeed": "185 كم/س"
    },
    "fallbackImage": "images/kawasaki-zx10r.jpg",
    "lightStage": false
  },
  {
    "id": "kawasaki-ninja-650",
    "name": "Ninja 650",
    "brand": "Kawasaki",
    "year": "2025",
    "category": "sport",
    "image": "https://ultimatemotorcycling.com/wp-content/uploads/2019/10/2020-kawasaki-ninja-400-buyers-guide-2.jpg",
    "priceNum": 460000,
    "price": "460,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مريحة للقيادة اليومية مع تسارع قوي وثابت.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "649 سي سي",
      "power": "67 حصان",
      "torque": "64 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "193 كجم",
      "tank": "15 لتر",
      "topSpeed": "210 كم/س"
    },
    "fallbackImage": "images/kawasaki-zx10r.jpg",
    "lightStage": false
  },
  {
    "id": "yamaha-mt-03",
    "name": "MT-03",
    "brand": "Yamaha",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn-tp3.mozu.com/27878-44719/cms/44719/files/3824f34b-9027-40f1-9ce6-4168f66634ca",
    "priceNum": 295000,
    "price": "295,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أسلوب ياماها الجريء بمحرك سلس جداً وسهولة قيادة عالية.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "321 سي سي",
      "power": "42 حصان",
      "torque": "29.5 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "169 كجم",
      "tank": "14 لتر",
      "topSpeed": "170 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "yamaha-yzf-r3",
    "name": "YZF-R3",
    "brand": "Yamaha",
    "year": "2025",
    "category": "sport",
    "image": "https://cdpcdn.dx1app.com/products/USA/YA/2025/MC/SUPERSPORT/YZF-R1/50/MATTE_RAVEN_BLACK/2000000001.jpg",
    "priceNum": 315000,
    "price": "315,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "بوابة مثالية لعائلة ياماها R الرياضية العريقة.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "321 سي سي",
      "power": "42 حصان",
      "torque": "29.5 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "169 كجم",
      "tank": "14 لتر",
      "topSpeed": "180 كم/س"
    },
    "fallbackImage": "images/yamaha-r1.jpg",
    "lightStage": true
  },
  {
    "id": "yamaha-mt-07",
    "name": "MT-07",
    "brand": "Yamaha",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn-tp3.mozu.com/27878-44719/cms/44719/files/3824f34b-9027-40f1-9ce6-4168f66634ca",
    "priceNum": 470000,
    "price": "470,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "عزم قوي ووزن خفيف يجعل كل رحلة مليئة بالمتعة.",
    "specs": {
      "engine": "2 سلندر CP2",
      "displacement": "689 سي سي",
      "power": "73 حصان",
      "torque": "67 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "184 كجم",
      "tank": "14 لتر",
      "topSpeed": "215 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "honda-cb500f",
    "name": "CB500F",
    "brand": "Honda",
    "year": "2025",
    "category": "naked",
    "image": "https://www.honda.co.uk/content/dam/central/motorcycles/colour-picker/street/cb650r/cb650r_stnd_ec_2026/nh-436m_matte_gunpowder_black_metallic/26YM_CB650R_E-Clutch_NH-436M_MatGunpowderBlackMetallic_Studio_RHS.png",
    "priceNum": 360000,
    "price": "360,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "اعتمادية هوندا الأسطورية واقتصاد ممتاز في استهلاك الوقود.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "471 سي سي",
      "power": "47 حصان",
      "torque": "43 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "189 كجم",
      "tank": "17.1 لتر",
      "topSpeed": "180 كم/س"
    },
    "fallbackImage": "images/economy-naked-200.jpg",
    "lightStage": true
  },
  {
    "id": "honda-cbr500r",
    "name": "CBR500R",
    "brand": "Honda",
    "year": "2025",
    "category": "sport",
    "image": "https://ultimatemotorcycling.com/wp-content/uploads/2019/10/2020-kawasaki-ninja-400-buyers-guide-2.jpg",
    "priceNum": 390000,
    "price": "390,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "شكل سبورت راقي مع سلاسة فائقة في الاستخدام اليومي.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "471 سي سي",
      "power": "47 حصان",
      "torque": "43 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "192 كجم",
      "tank": "17.1 لتر",
      "topSpeed": "185 كم/س"
    },
    "fallbackImage": "images/bmw-s1000rr.jpg",
    "lightStage": false
  },
  {
    "id": "honda-cb650r",
    "name": "CB650R",
    "brand": "Honda",
    "year": "2025",
    "category": "naked",
    "image": "https://www.honda.co.uk/content/dam/central/motorcycles/colour-picker/street/cb650r/cb650r_stnd_ec_2026/nh-436m_matte_gunpowder_black_metallic/26YM_CB650R_E-Clutch_NH-436M_MatGunpowderBlackMetallic_Studio_RHS.png",
    "priceNum": 530000,
    "price": "530,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تصميم نيو سبورت كافيه مع طرب الـ4 سلندر الياباني.",
    "specs": {
      "engine": "4 سلندر تبريد سائل",
      "displacement": "649 سي سي",
      "power": "94 حصان",
      "torque": "63 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "205 كجم",
      "tank": "15.4 لتر",
      "topSpeed": "225 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "suzuki-vstrom-650",
    "name": "V-Strom 650XT",
    "brand": "Suzuki",
    "year": "2025",
    "category": "adventure",
    "image": "https://www.badhorsebikes.co.nz/wp-content/uploads/2020/07/BMW-R-1250-GS-Adventure.jpg",
    "priceNum": 490000,
    "price": "490,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "مغامر اعتمادي لا يتوقف على الطرق الأسفلتية والصحراوية.",
    "specs": {
      "engine": "V-Twin 2 سلندر",
      "displacement": "645 سي سي",
      "power": "70 حصان",
      "torque": "62 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "216 كجم",
      "tank": "20 لتر",
      "topSpeed": "195 كم/س"
    },
    "fallbackImage": "images/bmw-r1250gs.jpg",
    "lightStage": true
  },
  {
    "id": "kawasaki-z650",
    "name": "Z650",
    "brand": "Kawasaki",
    "year": "2025",
    "category": "naked",
    "image": "https://kawasaki-global-admin.com/ContentStorage/KMC/ProductTopFeature/1486/e5001ce5-b54c-4131-b8f7-47b7ed3ff89f.jpg?w=1530",
    "priceNum": 420000,
    "price": "420,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "تحكم رائع ووزن متوازن للقيادة اليومية السريعة.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "649 سي سي",
      "power": "67 حصان",
      "torque": "64 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "188 كجم",
      "tank": "15 لتر",
      "topSpeed": "205 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": false
  },
  {
    "id": "aprilia-rs660",
    "name": "RS 660",
    "brand": "Aprilia",
    "year": "2025",
    "category": "sport",
    "image": "https://images.ctfassets.net/x7j9qwvpvr5s/1i8ol9Olr1gmLQ1gbmoqy3/f0f24e13ce349c0f1c32a07a13e2996a/Panigale-V2-S-MY25-Model-Preview-1050x650.png",
    "priceNum": 580000,
    "price": "580,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "هندسة إيطالية خفيفة بإلكترونيات متقدمة في فئة متوسطة مثيرة.",
    "specs": {
      "engine": "2 سلندر تبريد سائل",
      "displacement": "659 سي سي",
      "power": "100 حصان",
      "torque": "67 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "183 كجم",
      "tank": "15 لتر",
      "topSpeed": "230 كم/س"
    },
    "fallbackImage": "images/hero-panigale-v4s.jpg",
    "lightStage": true
  },
  {
    "id": "ducati-panigale-v4s",
    "name": "Panigale V4 S",
    "brand": "Ducati",
    "year": "2026",
    "category": "sport",
    "image": "https://images.ctfassets.net/x7j9qwvpvr5s/2PFSOIP2nKBl8XohmZY0x7/03e48b3514cb7eba4cb86ba10c15f66e/MY27-V24A-overview-hotspot-1920x1189.jpg",
    "priceNum": 1550000,
    "price": "1,550,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "قمة الهندسة الإيطالية لمحبي الأداء الفائق بنظام تعليق إلكتروني Öhlins.",
    "specs": {
      "engine": "90° V4 Desmosedici",
      "displacement": "1103 سي سي",
      "power": "216 حصان",
      "torque": "120.9 نيوتن.متر",
      "gearbox": "6 سرعات + DQS",
      "weight": "187 كجم",
      "tank": "17 لتر",
      "topSpeed": "+300 كم/س"
    },
    "fallbackImage": "images/hero-panigale-v4s.jpg",
    "lightStage": false
  },
  {
    "id": "ducati-panigale-v2",
    "name": "Panigale V2",
    "brand": "Ducati",
    "year": "2025",
    "category": "sport",
    "image": "https://images.ctfassets.net/x7j9qwvpvr5s/1i8ol9Olr1gmLQ1gbmoqy3/f0f24e13ce349c0f1c32a07a13e2996a/Panigale-V2-S-MY25-Model-Preview-1050x650.png",
    "priceNum": 1100000,
    "price": "1,100,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أناقة دوكاتي الفاخرة في حجم متوازن وتحكم فائق.",
    "specs": {
      "engine": "Superquadro V2",
      "displacement": "955 سي سي",
      "power": "155 حصان",
      "torque": "104 نيوتن.متر",
      "gearbox": "6 سرعات + DQS",
      "weight": "200 كجم",
      "tank": "17 لتر",
      "topSpeed": "270 كم/س"
    },
    "fallbackImage": "images/hero-panigale-v4s.jpg",
    "lightStage": true
  },
  {
    "id": "ducati-streetfighter-v4",
    "name": "Streetfighter V4",
    "brand": "Ducati",
    "year": "2025",
    "category": "naked",
    "image": "https://images.ctfassets.net/x7j9qwvpvr5s/uOFp6HHV45VwWr8rdteNc/68e560bedd5f78d60593e34a546fe905/Streetfighter-V4-S-MY25-360_0017_it-18.png?fm=webp&q=95",
    "priceNum": 1350000,
    "price": "1,350,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "قوة السوبر بايك في قالب نيكد هجومي ومريح للمدينة والطرق السريعة.",
    "specs": {
      "engine": "90° V4 Desmosedici",
      "displacement": "1103 سي سي",
      "power": "208 حصان",
      "torque": "123 نيوتن.متر",
      "gearbox": "6 سرعات + DQS",
      "weight": "197 كجم",
      "tank": "16 لتر",
      "topSpeed": "285 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "ducati-monster",
    "name": "Monster 937",
    "brand": "Ducati",
    "year": "2025",
    "category": "naked",
    "image": "https://images.ctfassets.net/x7j9qwvpvr5s/5VogkcDD4nbh6RtTImiRxe/c59aa525f9bff167b3bf09df8a82a711/Monster-937-MNB-MY22-Model-Preview-1050x650-v06.png?fm=webp&q=80",
    "priceNum": 790000,
    "price": "790,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "خفيفة، رشيقة، ومليئة بشخصية دوكاتي الإيطالية الجريئة.",
    "specs": {
      "engine": "Testastretta V2",
      "displacement": "937 سي سي",
      "power": "111 حصان",
      "torque": "93 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "188 كجم",
      "tank": "14 لتر",
      "topSpeed": "235 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "ducati-multistrada-v4",
    "name": "Multistrada V4 S",
    "brand": "Ducati",
    "year": "2026",
    "category": "adventure",
    "image": "https://desmoadventure.com/wp-content/uploads/2024/11/BMW-R-1300-GS-Adventure-ASA-png.png",
    "priceNum": 1620000,
    "price": "1,620,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "فخامة السفر والسرعة في دراجة واحدة برادار أمامي وخلفي.",
    "specs": {
      "engine": "V4 Granturismo",
      "displacement": "1158 سي سي",
      "power": "170 حصان",
      "torque": "125 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "243 كجم",
      "tank": "22 لتر",
      "topSpeed": "260 كم/س"
    },
    "fallbackImage": "images/bmw-r1250gs.jpg",
    "lightStage": true
  },
  {
    "id": "bmw-s1000rr",
    "name": "S 1000 RR",
    "brand": "BMW",
    "year": "2026",
    "category": "sport",
    "image": "https://ridermagazine.com/wp-content/uploads/2022/09/P90479751_The_new_BMW_S_1000_RRv2.jpg",
    "priceNum": 1650000,
    "price": "1,650,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "سوبر بايك ألمانية بتقنية ShiftCam وأنظمة ثبات متطورة.",
    "specs": {
      "engine": "4 سلندر خطي تبريد سائل",
      "displacement": "999 سي سي",
      "power": "210 حصان",
      "torque": "113 نيوتن.متر",
      "gearbox": "6 سرعات + Shift Assist",
      "weight": "198 كجم",
      "tank": "16.5 لتر",
      "topSpeed": "303 كم/س"
    },
    "fallbackImage": "images/bmw-s1000rr.jpg",
    "lightStage": false
  },
  {
    "id": "bmw-m1000rr",
    "name": "M 1000 RR",
    "brand": "BMW",
    "year": "2026",
    "category": "sport",
    "image": "https://www.roadracingworld.com/wp-content/uploads/2022/10/P90481290_The_new_BMW_M_1000_RR_1665448282-e1665448301851.jpg",
    "priceNum": 1950000,
    "price": "1,950,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "الإصدار الحصري من قسم M الرياضي بأجنحة كاربون فايبر.",
    "specs": {
      "engine": "4 سلندر خطي ShiftCam",
      "displacement": "999 سي سي",
      "power": "212 حصان",
      "torque": "113 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "192 كجم",
      "tank": "16.5 لتر",
      "topSpeed": "314 كم/س"
    },
    "fallbackImage": "images/bmw-s1000rr.jpg",
    "lightStage": false
  },
  {
    "id": "bmw-r1250gs",
    "name": "R 1250 GS Adventure",
    "brand": "BMW",
    "year": "2025",
    "category": "adventure",
    "image": "https://www.badhorsebikes.co.nz/wp-content/uploads/2020/07/BMW-R-1250-GS-Adventure.jpg",
    "priceNum": 1480000,
    "price": "1,480,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "ملك الرحلات الطويلة والمغامرات بتجهيزات الحماية والشنط.",
    "specs": {
      "engine": "Boxer 2 سلندر ShiftCam",
      "displacement": "1254 سي سي",
      "power": "134 حصان",
      "torque": "143 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "268 كجم",
      "tank": "30 لتر",
      "topSpeed": "200 كم/س"
    },
    "fallbackImage": "images/bmw-r1250gs.jpg",
    "lightStage": true
  },
  {
    "id": "bmw-r1300gs",
    "name": "R 1300 GS",
    "brand": "BMW",
    "year": "2026",
    "category": "adventure",
    "image": "https://desmoadventure.com/wp-content/uploads/2024/11/BMW-R-1300-GS-Adventure-ASA-png.png",
    "priceNum": 1720000,
    "price": "1,720,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "الجيل الأحدث والأخف من أسطورة GS بتصميم عصري فريد.",
    "specs": {
      "engine": "Boxer 2 سلندر",
      "displacement": "1300 سي سي",
      "power": "145 حصان",
      "torque": "149 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "237 كجم",
      "tank": "19 لتر",
      "topSpeed": "225 كم/س"
    },
    "fallbackImage": "images/bmw-r1250gs.jpg",
    "lightStage": true
  },
  {
    "id": "bmw-f900r",
    "name": "F 900 R",
    "brand": "BMW",
    "year": "2025",
    "category": "naked",
    "image": "https://www.honda.co.uk/content/dam/central/motorcycles/colour-picker/street/cb650r/cb650r_stnd_ec_2026/nh-436m_matte_gunpowder_black_metallic/26YM_CB650R_E-Clutch_NH-436M_MatGunpowderBlackMetallic_Studio_RHS.png",
    "priceNum": 760000,
    "price": "760,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "دراجة ألمانية أنيقة ومثالية للاستخدام اليومي السريع.",
    "specs": {
      "engine": "2 سلندر خطي",
      "displacement": "895 سي سي",
      "power": "105 حصان",
      "torque": "92 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "211 كجم",
      "tank": "13 لتر",
      "topSpeed": "220 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "yamaha-yzf-r1",
    "name": "YZF-R1",
    "brand": "Yamaha",
    "year": "2025",
    "category": "sport",
    "image": "https://cdpcdn.dx1app.com/products/USA/YA/2025/MC/SUPERSPORT/YZF-R1/50/MATTE_RAVEN_BLACK/2000000001.jpg",
    "priceNum": 980000,
    "price": "980,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أسطورة يابانية بمحرك Crossplane مستوحى من MotoGP.",
    "specs": {
      "engine": "4 سلندر Crossplane",
      "displacement": "998 سي سي",
      "power": "200 حصان",
      "torque": "112.4 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "201 كجم",
      "tank": "17 لتر",
      "topSpeed": "299 كم/س"
    },
    "fallbackImage": "images/yamaha-r1.jpg",
    "lightStage": true
  },
  {
    "id": "yamaha-mt-09",
    "name": "MT-09",
    "brand": "Yamaha",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn-tp3.mozu.com/27878-44719/cms/44719/files/3824f34b-9027-40f1-9ce6-4168f66634ca",
    "priceNum": 690000,
    "price": "690,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "محرك 3 سلندر ساحر وعزم فوري يجعلها نجمة فئتها.",
    "specs": {
      "engine": "3 سلندر CP3",
      "displacement": "890 سي سي",
      "power": "119 حصان",
      "torque": "93 نيوتن.متر",
      "gearbox": "6 سرعات + QSS",
      "weight": "193 كجم",
      "tank": "14 لتر",
      "topSpeed": "235 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "yamaha-mt-10",
    "name": "MT-10",
    "brand": "Yamaha",
    "year": "2025",
    "category": "naked",
    "image": "https://cdn-tp3.mozu.com/27878-44719/cms/44719/files/3824f34b-9027-40f1-9ce6-4168f66634ca",
    "priceNum": 940000,
    "price": "940,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "قلب الـR1 داخل هيكل نيكد هجومي ومريح.",
    "specs": {
      "engine": "4 سلندر Crossplane",
      "displacement": "998 سي سي",
      "power": "164 حصان",
      "torque": "112 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "212 كجم",
      "tank": "17 لتر",
      "topSpeed": "265 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": true
  },
  {
    "id": "kawasaki-zx10r",
    "name": "Ninja ZX-10R",
    "brand": "Kawasaki",
    "year": "2025",
    "category": "sport",
    "image": "https://kawasaki-global-admin.com/ContentStorage/KMC/Products/9849/94291581-9dee-4aa1-aba5-ef4c649d5363.png?w=675",
    "priceNum": 950000,
    "price": "950,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "بطلة سباقات السوبر بايك بتصميم انسيابي حاد وأنظمة ثبات.",
    "specs": {
      "engine": "4 سلندر خطي تبريد سائل",
      "displacement": "998 سي سي",
      "power": "193 حصان",
      "torque": "112 نيوتن.متر",
      "gearbox": "6 سرعات + Quickshifter",
      "weight": "207 كجم",
      "tank": "17 لتر",
      "topSpeed": "299 كم/س"
    },
    "fallbackImage": "images/kawasaki-zx10r.jpg",
    "lightStage": true
  },
  {
    "id": "kawasaki-z900",
    "name": "Z900",
    "brand": "Kawasaki",
    "year": "2025",
    "category": "naked",
    "image": "https://kawasaki-global-admin.com/ContentStorage/KMC/ProductTopFeature/1486/e5001ce5-b54c-4131-b8f7-47b7ed3ff89f.jpg?w=1530",
    "priceNum": 640000,
    "price": "640,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أفضل صوت وسلاسة 4 سلندر في فئة النيكد المتوسطة العليا.",
    "specs": {
      "engine": "4 سلندر خطي تبريد سائل",
      "displacement": "948 سي سي",
      "power": "125 حصان",
      "torque": "98.6 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "212 كجم",
      "tank": "17 لتر",
      "topSpeed": "245 كم/س"
    },
    "fallbackImage": "images/ducati-streetfighter-v4.jpg",
    "lightStage": false
  },
  {
    "id": "kawasaki-zx6r",
    "name": "Ninja ZX-6R",
    "brand": "Kawasaki",
    "year": "2025",
    "category": "sport",
    "image": "https://kawasaki-global-admin.com/ContentStorage/CKM/Products/5484/d3b7635c-e3bf-48f9-8f8b-6c71786bc131.png?w=767",
    "priceNum": 720000,
    "price": "720,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "ملكة فئة الـ600 سي سي بتسارع حاد واستجابة مثالية.",
    "specs": {
      "engine": "4 سلندر خطي",
      "displacement": "636 سي سي",
      "power": "124 حصان",
      "torque": "69 نيوتن.متر",
      "gearbox": "6 سرعات + KQS",
      "weight": "198 كجم",
      "tank": "17 لتر",
      "topSpeed": "265 كم/س"
    },
    "fallbackImage": "images/kawasaki-zx10r.jpg",
    "lightStage": true
  },
  {
    "id": "suzuki-gsxr1000r",
    "name": "GSX-R1000R",
    "brand": "Suzuki",
    "year": "2025",
    "category": "sport",
    "image": "https://suzukicycles.com/-/media/project/cycles/images/products/motorcycles/gsx1300r_hayabusa/2025/gallery/159-106_dnx_2400x1600.png?mw=1400&hash=9947E5538B8D87B587397A42D2C853FF",
    "priceNum": 960000,
    "price": "960,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "اعتمادية سوزوكي وأداء خارق على الخطوط المستقيمة والمنعطفات.",
    "specs": {
      "engine": "4 سلندر خطي تبريد سائل",
      "displacement": "1000 سي سي",
      "power": "202 حصان",
      "torque": "117.6 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "203 كجم",
      "tank": "16 لتر",
      "topSpeed": "299 كم/س"
    },
    "fallbackImage": "images/bmw-s1000rr.jpg",
    "lightStage": true
  },
  {
    "id": "suzuki-hayabusa",
    "name": "Hayabusa 1340",
    "brand": "Suzuki",
    "year": "2026",
    "category": "sport",
    "image": "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/images/2_bike/sports/img_078_4.jpg",
    "priceNum": 1250000,
    "price": "1,250,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "أسطورة السرعة والثبات على الطرق السريعة بتصميم أيقوني.",
    "specs": {
      "engine": "4 سلندر خطي تبريد سائل",
      "displacement": "1340 سي سي",
      "power": "190 حصان",
      "torque": "150 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "264 كجم",
      "tank": "20 لتر",
      "topSpeed": "299 كم/س"
    },
    "fallbackImage": "images/hero-panigale-v4s.jpg",
    "lightStage": true
  },
  {
    "id": "harley-sportster-s",
    "name": "Sportster S",
    "brand": "Harley-Davidson",
    "year": "2025",
    "category": "cruiser",
    "image": "https://www.harley-davidson.com/ctfasset/5vy1mse9fkav/2LypzNqCXonPCYX8o7hQ45/62b0ded73c1c508ac706a607cefb1426/2027-sportster-s-customization-hero-beauty-ls.jpg",
    "priceNum": 1050000,
    "price": "1,050,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "كروزر عصرية بعضلات قوية وصوت عميق وإطارات عريضة.",
    "specs": {
      "engine": "V-Twin Revolution Max",
      "displacement": "1252 سي سي",
      "power": "121 حصان",
      "torque": "125 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "228 كجم",
      "tank": "11.8 لتر",
      "topSpeed": "194 كم/س"
    },
    "fallbackImage": "images/harley-sportster-s.jpg",
    "lightStage": false
  },
  {
    "id": "harley-fat-bob",
    "name": "Fat Bob 114",
    "brand": "Harley-Davidson",
    "year": "2025",
    "category": "cruiser",
    "image": "https://cdn.room58.com/2026/10/24/6592d010c224b67bcb421b4c1931ea19_eec46484986fcc95.jpg",
    "priceNum": 1380000,
    "price": "1,380,000 ج.م",
    "priceNote": "سعر استرشادي",
    "shortDesc": "هيبة هارلي الكلاسيكية بمحرك ضخم وعزم استثنائي على الطريق.",
    "specs": {
      "engine": "Milwaukee-Eight 114",
      "displacement": "1868 سي سي",
      "power": "93 حصان",
      "torque": "155 نيوتن.متر",
      "gearbox": "6 سرعات",
      "weight": "306 كجم",
      "tank": "13.6 لتر",
      "topSpeed": "185 كم/س"
    },
    "fallbackImage": "images/harley-sportster-s.jpg",
    "lightStage": false
  }
];

// مراجع العناصر
const bikesGrid = document.getElementById("bikesGrid");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");
const loadMoreWrap = document.getElementById("loadMoreWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const sortSelect = document.getElementById("sortSelect");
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
let activePriceRange = "all";
let activeSort = "default";
let visibleCount = PAGE_SIZE;

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

function createWhatsAppUrl(bikeName) {
  const message = `مرحباً معرض المصطفى، أريد الاستفسار عن ${bikeName} والسعر النهائي وحالة التوافر.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function matchesPriceRange(price, range) {
  if (range === "all") return true;
  if (range === "under-60") return price <= 60000;
  if (range === "60-100") return price > 60000 && price <= 100000;
  if (range === "100-350") return price > 100000 && price <= 350000;
  if (range === "over-350") return price > 350000;
  return true;
}

function getFilteredBikes() {
  const query = searchTerm.trim().toLowerCase();
  const filtered = MOTORCYCLES.filter((bike) => {
    const matchesCategory = activeFilter === "all" || bike.category === activeFilter;
    const matchesPrice = matchesPriceRange(bike.priceNum, activePriceRange);
    const catLabel = CATEGORY_LABELS[bike.category] || "";
    const matchesSearch =
      !query ||
      bike.name.toLowerCase().includes(query) ||
      bike.brand.toLowerCase().includes(query) ||
      bike.year.includes(query) ||
      catLabel.includes(query) ||
      bike.shortDesc.includes(query);
    return matchesCategory && matchesPrice && matchesSearch;
  });

  if (activeSort === "price-asc") {
    return [...filtered].sort((a, b) => a.priceNum - b.priceNum);
  }
  if (activeSort === "price-desc") {
    return [...filtered].sort((a, b) => b.priceNum - a.priceNum);
  }
  return filtered;
}

function renderBikes() {
  const filtered = getFilteredBikes();
  const slice = filtered.slice(0, visibleCount);

  bikesGrid.innerHTML = "";

  if (resultsCount) {
    resultsCount.textContent = filtered.length === 0
      ? "لا توجد نتائج"
      : `عرض ${slice.length} من أصل ${filtered.length} موتوسيكل`;
  }

  if (filtered.length === 0) {
    emptyState.hidden = false;
    if (loadMoreWrap) loadMoreWrap.hidden = true;
    return;
  }

  emptyState.hidden = true;

  slice.forEach((bike) => {
    const card = document.createElement("article");
    card.className = "bike-card";
    card.innerHTML = `
      <div class="bike-media${bike.lightStage ? " light-stage" : ""}">
        <span class="bike-badge">${CATEGORY_LABELS[bike.category]}</span>
        <img src="${bike.image}" alt="${bike.brand} ${bike.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${bike.fallbackImage}';this.parentElement.classList.remove('light-stage');" />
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

  if (loadMoreWrap && loadMoreBtn) {
    const remaining = filtered.length - slice.length;
    loadMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      loadMoreBtn.textContent = `عرض المزيد (${remaining} متبقي)`;
    }
  }
}

function openBikeModal(bikeId) {
  const bike = MOTORCYCLES.find((item) => item.id === bikeId);
  if (!bike) return;

  modalContent.innerHTML = `
    <img src="${bike.image}" alt="${bike.brand} ${bike.name}" class="modal-hero-img${bike.lightStage ? " light-stage" : ""}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${bike.fallbackImage}';this.classList.remove('light-stage');" />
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

// أحداث الفلترة والبحث والترتيب
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeFilter = btn.dataset.filter;
    visibleCount = PAGE_SIZE;
    renderBikes();
  });
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  visibleCount = PAGE_SIZE;
  renderBikes();
});

if (priceFilter) {
  priceFilter.addEventListener("change", (e) => {
    activePriceRange = e.target.value;
    visibleCount = PAGE_SIZE;
    renderBikes();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    activeSort = e.target.value;
    visibleCount = PAGE_SIZE;
    renderBikes();
  });
}

if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    visibleCount += PAGE_SIZE;
    renderBikes();
  });
}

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

// ظهور تدريجي ناعم للعناصر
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

renderBikes();
