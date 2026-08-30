// ==========================================
// AnnapurnaSetu - Mandi Dataset (data.js)
// 30+ Mandis across Madhya Pradesh, Uttar Pradesh, Bihar, Punjab, West Bengal, Rajasthan, Maharashtra, Haryana, Gujarat, Delhi, Karnataka
// ==========================================

let MANDI_DATA = [
  // --- WHEAT (गेहूं) ---
  {
    id: 1,
    cropKey: "wheat",
    cropHindi: "गेहूं",
    cropEnglish: "Wheat",
    variety: "Sharbati / Lokwan",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 142,
    mandiHindi: "इंदौर मंडी",
    mandiEnglish: "Indore Mandi",
    district: "Indore",
    state: "Madhya Pradesh",
    distanceKm: 18,
    minPrice: 2400,
    maxPrice: 2850,
    modalPrice: 2750,
    trend: "up",
    trendDiff: "+₹110",
    arrivalQty: "1,200 Quintals",
    history: [2550, 2580, 2620, 2600, 2690, 2710, 2750]
  },
  {
    id: 2,
    cropKey: "wheat",
    cropHindi: "गेहूं",
    cropEnglish: "Wheat",
    variety: "Mill Quality",
    qualityGrade: "A Grade",
    rating: 4.6,
    reviewCount: 88,
    mandiHindi: "देवास मंडी",
    mandiEnglish: "Dewas Mandi",
    district: "Dewas",
    state: "Madhya Pradesh",
    distanceKm: 45,
    minPrice: 2300,
    maxPrice: 2600,
    modalPrice: 2520,
    trend: "stable",
    trendDiff: "₹0",
    arrivalQty: "850 Quintals",
    history: [2500, 2510, 2530, 2500, 2520, 2520, 2520]
  },
  {
    id: 3,
    cropKey: "wheat",
    cropHindi: "गेहूं",
    cropEnglish: "Wheat",
    variety: "Desi Gehu",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 160,
    mandiHindi: "नीमच मंडी",
    mandiEnglish: "Neemuch Mandi",
    district: "Neemuch",
    state: "Madhya Pradesh",
    distanceKm: 140,
    minPrice: 2500,
    maxPrice: 2950,
    modalPrice: 2890,
    trend: "up",
    trendDiff: "+₹150",
    arrivalQty: "2,100 Quintals",
    history: [2650, 2680, 2720, 2750, 2800, 2840, 2890]
  },
  {
    id: 22,
    cropKey: "wheat",
    cropHindi: "गेहूं",
    cropEnglish: "Wheat",
    variety: "HD-2967 High Yield",
    qualityGrade: "A+ Grade",
    rating: 4.8,
    reviewCount: 130,
    mandiHindi: "कानपुर मंडी",
    mandiEnglish: "Kanpur Mandi",
    district: "Kanpur",
    state: "Uttar Pradesh",
    distanceKm: 35,
    minPrice: 2380,
    maxPrice: 2780,
    modalPrice: 2690,
    trend: "up",
    trendDiff: "+₹70",
    arrivalQty: "3,100 Quintals",
    history: [2520, 2560, 2600, 2620, 2650, 2670, 2690]
  },
  {
    id: 26,
    cropKey: "wheat",
    cropHindi: "गेहूं",
    cropEnglish: "Wheat",
    variety: "PBW-550 / Sharbati",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 175,
    mandiHindi: "खन्ना मंडी (एशिया की सबसे बड़ी मंडी)",
    mandiEnglish: "Khanna Mandi (Asia's Largest)",
    district: "Ludhiana",
    state: "Punjab",
    distanceKm: 25,
    minPrice: 2450,
    maxPrice: 2920,
    modalPrice: 2820,
    trend: "up",
    trendDiff: "+₹90",
    arrivalQty: "8,500 Quintals",
    history: [2650, 2690, 2720, 2750, 2780, 2800, 2820]
  },

  // --- MUSTARD (सरसों) ---
  {
    id: 4,
    cropKey: "mustard",
    cropHindi: "सरसों",
    cropEnglish: "Mustard",
    variety: "Black Mustard (42% Oil)",
    qualityGrade: "A+ Premium",
    rating: 4.8,
    reviewCount: 110,
    mandiHindi: "उज्जैन मंडी",
    mandiEnglish: "Ujjain Mandi",
    district: "Ujjain",
    state: "Madhya Pradesh",
    distanceKm: 55,
    minPrice: 5100,
    maxPrice: 5650,
    modalPrice: 5550,
    trend: "up",
    trendDiff: "+₹180",
    arrivalQty: "740 Quintals",
    history: [5200, 5250, 5300, 5400, 5450, 5500, 5550]
  },
  {
    id: 5,
    cropKey: "mustard",
    cropHindi: "सरसों",
    cropEnglish: "Mustard",
    variety: "Yellow Mustard",
    qualityGrade: "A Grade",
    rating: 4.7,
    reviewCount: 75,
    mandiHindi: "कोटा मंडी",
    mandiEnglish: "Kota Mandi",
    district: "Kota",
    state: "Rajasthan",
    distanceKm: 210,
    minPrice: 5200,
    maxPrice: 5750,
    modalPrice: 5680,
    trend: "up",
    trendDiff: "+₹220",
    arrivalQty: "1,500 Quintals",
    history: [5300, 5350, 5420, 5500, 5550, 5620, 5680]
  },
  {
    id: 23,
    cropKey: "mustard",
    cropHindi: "सरसों",
    cropEnglish: "Mustard",
    variety: "Pusa Bold (41.5% Oil)",
    qualityGrade: "A+ Grade",
    rating: 4.8,
    reviewCount: 95,
    mandiHindi: "आगरा मंडी",
    mandiEnglish: "Agra Mandi",
    district: "Agra",
    state: "Uttar Pradesh",
    distanceKm: 60,
    minPrice: 5250,
    maxPrice: 5800,
    modalPrice: 5720,
    trend: "up",
    trendDiff: "+₹140",
    arrivalQty: "1,800 Quintals",
    history: [5400, 5480, 5520, 5590, 5650, 5690, 5720]
  },
  {
    id: 27,
    cropKey: "mustard",
    cropHindi: "सरसों",
    cropEnglish: "Mustard",
    variety: "GSC-7 Yellow Mustard",
    qualityGrade: "A+ Premium",
    rating: 4.8,
    reviewCount: 88,
    mandiHindi: "बठिंडा मंडी",
    mandiEnglish: "Bathinda Mandi",
    district: "Bathinda",
    state: "Punjab",
    distanceKm: 70,
    minPrice: 5300,
    maxPrice: 5850,
    modalPrice: 5780,
    trend: "up",
    trendDiff: "+₹160",
    arrivalQty: "1,200 Quintals",
    history: [5450, 5500, 5580, 5620, 5700, 5740, 5780]
  },

  // --- ONION (प्याज) ---
  {
    id: 6,
    cropKey: "onion",
    cropHindi: "प्याज",
    cropEnglish: "Onion",
    variety: "Nashik Red Super",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 220,
    mandiHindi: "लासलगांव मंडी (एशिया की सबसे बड़ी प्याज मंडी)",
    mandiEnglish: "Lasalgaon Mandi (Nashik)",
    district: "Nashik",
    state: "Maharashtra",
    distanceKm: 340,
    minPrice: 1800,
    maxPrice: 2450,
    modalPrice: 2380,
    trend: "up",
    trendDiff: "+₹210",
    arrivalQty: "12,000 Quintals",
    history: [1950, 2050, 2100, 2200, 2250, 2300, 2380]
  },
  {
    id: 7,
    cropKey: "onion",
    cropHindi: "प्याज",
    cropEnglish: "Onion",
    variety: "Garwa Medium Red",
    qualityGrade: "A Grade",
    rating: 4.5,
    reviewCount: 92,
    mandiHindi: "इंदौर मंडी",
    mandiEnglish: "Indore Mandi",
    district: "Indore",
    state: "Madhya Pradesh",
    distanceKm: 18,
    minPrice: 1600,
    maxPrice: 2150,
    modalPrice: 2050,
    trend: "stable",
    trendDiff: "-₹20",
    arrivalQty: "3,500 Quintals",
    history: [2100, 2080, 2070, 2050, 2060, 2040, 2050]
  },
  {
    id: 20,
    cropKey: "onion",
    cropHindi: "प्याज",
    cropEnglish: "Onion",
    variety: "Bihar Red Onion",
    qualityGrade: "A Grade",
    rating: 4.6,
    reviewCount: 84,
    mandiHindi: "मुजफ्फरपुर मंडी",
    mandiEnglish: "Muzaffarpur Mandi",
    district: "Muzaffarpur",
    state: "Bihar",
    distanceKm: 75,
    minPrice: 1750,
    maxPrice: 2250,
    modalPrice: 2180,
    trend: "up",
    trendDiff: "+₹80",
    arrivalQty: "2,200 Quintals",
    history: [1950, 2000, 2050, 2090, 2120, 2150, 2180]
  },
  {
    id: 30,
    cropKey: "onion",
    cropHindi: "प्याज",
    cropEnglish: "Onion",
    variety: "Sukh Sagar Red",
    qualityGrade: "A Grade",
    rating: 4.6,
    reviewCount: 78,
    mandiHindi: "हुगली मंडी",
    mandiEnglish: "Hooghly Mandi",
    district: "Hooghly",
    state: "West Bengal",
    distanceKm: 45,
    minPrice: 1850,
    maxPrice: 2320,
    modalPrice: 2260,
    trend: "up",
    trendDiff: "+₹90",
    arrivalQty: "1,900 Quintals",
    history: [2050, 2100, 2140, 2180, 2200, 2230, 2260]
  },

  // --- PADDY / RICE (धान / चावल) ---
  {
    id: 8,
    cropKey: "paddy",
    cropHindi: "धान (चावल)",
    cropEnglish: "Paddy (Rice)",
    variety: "Basmati 1121 Export Quality",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 190,
    mandiHindi: "करनाल मंडी",
    mandiEnglish: "Karnal Mandi",
    district: "Karnal",
    state: "Haryana",
    distanceKm: 580,
    minPrice: 3800,
    maxPrice: 4600,
    modalPrice: 4450,
    trend: "up",
    trendDiff: "+₹250",
    arrivalQty: "5,400 Quintals",
    history: [3950, 4050, 4150, 4200, 4300, 4380, 4450]
  },
  {
    id: 19,
    cropKey: "paddy",
    cropHindi: "धान (चावल)",
    cropEnglish: "Paddy (Rice)",
    variety: "Katarni Scented & Swarna",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 165,
    mandiHindi: "पटना (फतुहा) मंडी",
    mandiEnglish: "Patna Mandi",
    district: "Patna",
    state: "Bihar",
    distanceKm: 20,
    minPrice: 2350,
    maxPrice: 2950,
    modalPrice: 2860,
    trend: "up",
    trendDiff: "+₹120",
    arrivalQty: "4,200 Quintals",
    history: [2550, 2600, 2680, 2720, 2780, 2820, 2860]
  },
  {
    id: 28,
    cropKey: "paddy",
    cropHindi: "धान (चावल)",
    cropEnglish: "Paddy (Rice)",
    variety: "Basmati 1509 & PR-126",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 180,
    mandiHindi: "अमृतसर मंडी",
    mandiEnglish: "Amritsar Mandi",
    district: "Amritsar",
    state: "Punjab",
    distanceKm: 30,
    minPrice: 3400,
    maxPrice: 4250,
    modalPrice: 4120,
    trend: "up",
    trendDiff: "+₹180",
    arrivalQty: "7,200 Quintals",
    history: [3650, 3750, 3850, 3920, 4000, 4070, 4120]
  },
  {
    id: 29,
    cropKey: "paddy",
    cropHindi: "धान (चावल)",
    cropEnglish: "Paddy (Rice)",
    variety: "Gobindobhog & Minikit",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 195,
    mandiHindi: "बर्धमान मंडी (बंगाल का अन्न भंडार)",
    mandiEnglish: "Bardhaman Mandi (Rice Bowl)",
    district: "Purba Bardhaman",
    state: "West Bengal",
    distanceKm: 28,
    minPrice: 2600,
    maxPrice: 3450,
    modalPrice: 3320,
    trend: "up",
    trendDiff: "+₹150",
    arrivalQty: "9,500 Quintals",
    history: [2900, 2980, 3050, 3120, 3200, 3270, 3320]
  },

  // --- SOYBEAN (सोयाबीन) ---
  {
    id: 9,
    cropKey: "soybean",
    cropHindi: "सोयाबीन",
    cropEnglish: "Soybean",
    variety: "JS-9560 Yellow Bold",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 185,
    mandiHindi: "उज्जैन मंडी",
    mandiEnglish: "Ujjain Mandi",
    district: "Ujjain",
    state: "Madhya Pradesh",
    distanceKm: 55,
    minPrice: 4300,
    maxPrice: 4950,
    modalPrice: 4850,
    trend: "up",
    trendDiff: "+₹120",
    arrivalQty: "2,800 Quintals",
    history: [4450, 4520, 4600, 4680, 4720, 4790, 4850]
  },
  {
    id: 10,
    cropKey: "soybean",
    cropHindi: "सोयाबीन",
    cropEnglish: "Soybean",
    variety: "NRC-37 Standard",
    qualityGrade: "A Grade",
    rating: 4.7,
    reviewCount: 120,
    mandiHindi: "नागपुर मंडी",
    mandiEnglish: "Nagpur Mandi",
    district: "Nagpur",
    state: "Maharashtra",
    distanceKm: 420,
    minPrice: 4200,
    maxPrice: 4820,
    modalPrice: 4740,
    trend: "up",
    trendDiff: "+₹90",
    arrivalQty: "3,200 Quintals",
    history: [4400, 4480, 4550, 4600, 4660, 4700, 4740]
  },
  {
    id: 25,
    cropKey: "soybean",
    cropHindi: "सोयाबीन",
    cropEnglish: "Soybean",
    variety: "Black & Yellow Bold",
    qualityGrade: "A Grade",
    rating: 4.7,
    reviewCount: 82,
    mandiHindi: "वाराणसी मंडी",
    mandiEnglish: "Varanasi Mandi",
    district: "Varanasi",
    state: "Uttar Pradesh",
    distanceKm: 40,
    minPrice: 4250,
    maxPrice: 4850,
    modalPrice: 4790,
    trend: "up",
    trendDiff: "+₹100",
    arrivalQty: "1,600 Quintals",
    history: [4450, 4500, 4580, 4640, 4700, 4750, 4790]
  },

  // --- COTTON (कपास) ---
  {
    id: 11,
    cropKey: "cotton",
    cropHindi: "कपास (रूई)",
    cropEnglish: "Cotton",
    variety: "Shankar-6 Long Staple",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 135,
    mandiHindi: "राजकोट मंडी",
    mandiEnglish: "Rajkot Mandi",
    district: "Rajkot",
    state: "Gujarat",
    distanceKm: 560,
    minPrice: 6700,
    maxPrice: 7650,
    modalPrice: 7520,
    trend: "up",
    trendDiff: "+₹240",
    arrivalQty: "4,100 Quintals",
    history: [6900, 7050, 7150, 7280, 7350, 7440, 7520]
  },

  // --- POTATO (आलू) ---
  {
    id: 13,
    cropKey: "potato",
    cropHindi: "आलू",
    cropEnglish: "Potato",
    variety: "Kufri Jyoti / Chipsona",
    qualityGrade: "A+ Premium",
    rating: 4.8,
    reviewCount: 95,
    mandiHindi: "इंदौर मंडी",
    mandiEnglish: "Indore Mandi",
    district: "Indore",
    state: "Madhya Pradesh",
    distanceKm: 18,
    minPrice: 1200,
    maxPrice: 1650,
    modalPrice: 1580,
    trend: "up",
    trendDiff: "+₹60",
    arrivalQty: "4,800 Quintals",
    history: [1350, 1400, 1450, 1480, 1510, 1540, 1580]
  },
  {
    id: 24,
    cropKey: "potato",
    cropHindi: "आलू",
    cropEnglish: "Potato",
    variety: "Kufri Bahar & Chipsona-1",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 160,
    mandiHindi: "अलीगढ़ मंडी",
    mandiEnglish: "Aligarh Mandi",
    district: "Aligarh",
    state: "Uttar Pradesh",
    distanceKm: 50,
    minPrice: 1250,
    maxPrice: 1720,
    modalPrice: 1660,
    trend: "up",
    trendDiff: "+₹80",
    arrivalQty: "6,500 Quintals",
    history: [1420, 1460, 1500, 1540, 1590, 1630, 1660]
  },
  {
    id: 31,
    cropKey: "potato",
    cropHindi: "आलू",
    cropEnglish: "Potato",
    variety: "Jyoti White Fresh",
    qualityGrade: "A+ Grade",
    rating: 4.8,
    reviewCount: 110,
    mandiHindi: "सिलीगुड़ी मंडी",
    mandiEnglish: "Siliguri Mandi",
    district: "Darjeeling",
    state: "West Bengal",
    distanceKm: 65,
    minPrice: 1300,
    maxPrice: 1750,
    modalPrice: 1690,
    trend: "up",
    trendDiff: "+₹70",
    arrivalQty: "3,800 Quintals",
    history: [1450, 1490, 1530, 1580, 1620, 1660, 1690]
  },

  // --- TOMATO (टमाटर) ---
  {
    id: 15,
    cropKey: "tomato",
    cropHindi: "टमाटर",
    cropEnglish: "Tomato",
    variety: "Hybrid Red Firm",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 130,
    mandiHindi: "कोलार मंडी (एशिया की दूसरी सबसे बड़ी टमाटर मंडी)",
    mandiEnglish: "Kolar Mandi",
    district: "Kolar",
    state: "Karnataka",
    distanceKm: 980,
    minPrice: 2200,
    maxPrice: 3100,
    modalPrice: 2950,
    trend: "up",
    trendDiff: "+₹320",
    arrivalQty: "8,500 Quintals",
    history: [2300, 2450, 2550, 2700, 2800, 2890, 2950]
  },
  {
    id: 21,
    cropKey: "tomato",
    cropHindi: "टमाटर",
    cropEnglish: "Tomato",
    variety: "Desi & Hybrid Red",
    qualityGrade: "A Grade",
    rating: 4.7,
    reviewCount: 90,
    mandiHindi: "हाजीपुर (वैशाली) मंडी",
    mandiEnglish: "Hajipur Mandi",
    district: "Vaishali",
    state: "Bihar",
    distanceKm: 30,
    minPrice: 1900,
    maxPrice: 2650,
    modalPrice: 2520,
    trend: "up",
    trendDiff: "+₹140",
    arrivalQty: "3,400 Quintals",
    history: [2100, 2180, 2250, 2320, 2400, 2470, 2520]
  },

  // --- GRAM / CHANA (चना) ---
  {
    id: 17,
    cropKey: "gram",
    cropHindi: "चना (काबूली व देशी)",
    cropEnglish: "Gram (Chana)",
    variety: "Dollar Chana / Desi Bold",
    qualityGrade: "A+ Premium",
    rating: 4.9,
    reviewCount: 155,
    mandiHindi: "इंदौर मंडी",
    mandiEnglish: "Indore Mandi",
    district: "Indore",
    state: "Madhya Pradesh",
    distanceKm: 18,
    minPrice: 5800,
    maxPrice: 6500,
    modalPrice: 6350,
    trend: "up",
    trendDiff: "+₹190",
    arrivalQty: "1,900 Quintals",
    history: [5950, 6020, 6100, 6180, 6240, 6300, 6350]
  }
];

const CROPS_LIST = [
  { key: "all", icon: "🌾", nameHi: "सभी फसलें", nameEn: "All Crops" },
  { key: "wheat", icon: "🌾", nameHi: "गेहूं", nameEn: "Wheat" },
  { key: "mustard", icon: "🌿", nameHi: "सरसों", nameEn: "Mustard" },
  { key: "onion", icon: "🧅", nameHi: "प्याज", nameEn: "Onion" },
  { key: "paddy", icon: "🍚", nameHi: "धान / चावल", nameEn: "Paddy" },
  { key: "cotton", icon: "☁️", nameHi: "कपास", nameEn: "Cotton" },
  { key: "potato", icon: "🥔", nameHi: "आलू", nameEn: "Potato" },
  { key: "soybean", icon: "🌱", nameHi: "सोयाबीन", nameEn: "Soybean" },
  { key: "tomato", icon: "🍅", nameHi: "टमाटर", nameEn: "Tomato" },
  { key: "gram", icon: "🫘", nameHi: "चना", nameEn: "Gram (Chana)" }
];

// Sample Initial Reviews (Buyers & Farmers Feedback)
const INITIAL_REVIEWS = [
  {
    id: 101,
    mandiId: 1,
    author: "राजेश कुमार (थोक खरीदार / Buyer)",
    role: "buyer",
    rating: 5,
    crop: "गेहूं (Sharbati)",
    grade: "A+ Premium",
    comment: "इंदौर मंडी से 50 क्विंटल शरबती गेहूं खरीदा। दाना बिल्कुल चमकदार और सूखा (नमी 10% से कम) था। क्वालिटी नंबर 1 है!",
    date: "28 Aug 2026",
    verified: true
  },
  {
    id: 102,
    mandiId: 26,
    author: "गुरप्रीत सिंह (किसान / Farmer)",
    role: "farmer",
    rating: 5,
    crop: "गेहूं (PBW-550)",
    grade: "A+ Premium",
    comment: "खन्ना मंडी में फसल की बोली तुरंत लगी और डिजिटल कांटे पर सही वजन हुआ। सीधा बैंक खाते में पेमेंट आया।",
    date: "28 Aug 2026",
    verified: true
  },
  {
    id: 103,
    mandiId: 19,
    author: "अमित कुमार (अन्नपूर्णा एग्रो / Buyer)",
    role: "buyer",
    rating: 5,
    crop: "धान (Katarni)",
    grade: "A+ Scented",
    comment: "पटना मंडी से कतरनी चावल का लॉट लिया। सुगन्ध और दाने की क्वालिटी बहुत उम्दा थी।",
    date: "27 Aug 2026",
    verified: true
  },
  {
    id: 104,
    mandiId: 29,
    author: "सुब्रत बनर्जी (चावल मिलर / Buyer)",
    role: "buyer",
    rating: 5,
    crop: "धान (Gobindobhog)",
    grade: "A+ Certified",
    comment: "बर्धमान मंडी से 100 क्विंटल गोविंदभोग धान खरीदा। उच्च गुणवत्ता और बिना मिलावट वाला माल मिला।",
    date: "26 Aug 2026",
    verified: true
  }
];

// ==============================================================================
// 🌦️ LIVE WEATHER LOCATIONS & AGRI-COORDINATES (For Real-Time Weather Engine)
// ==============================================================================
const WEATHER_LOCATIONS = {
  "Madhya Pradesh": { city: "इंदौर (Indore)", lat: 22.7196, lon: 75.8577, temp: 28, humidity: 72, condition: "Partly Cloudy", conditionHi: "⛅ आंशिक बादल", rainProb: 25, wind: 14 },
  "Uttar Pradesh": { city: "कानपुर / लखनऊ (Kanpur)", lat: 26.4499, lon: 80.3319, temp: 31, humidity: 68, condition: "Humid Sunny", conditionHi: "☀️ उमस व धूप", rainProb: 15, wind: 11 },
  "Bihar": { city: "पटना (Patna)", lat: 25.5941, lon: 85.1376, temp: 30, humidity: 76, condition: "Light Rain Likely", conditionHi: "🌧️ हल्की फुहारें संभव", rainProb: 45, wind: 12 },
  "Punjab": { city: "लुधियाना / खन्ना (Khanna)", lat: 30.7046, lon: 76.2163, temp: 29, humidity: 62, condition: "Clear Sky", conditionHi: "🌤️ साफ मौसम", rainProb: 10, wind: 15 },
  "West Bengal": { city: "बर्धमान / कोलकाता (Bardhaman)", lat: 23.2324, lon: 87.8615, temp: 30, humidity: 82, condition: "Scattered Rain", conditionHi: "🌦️ गरज के साथ बारिश", rainProb: 60, wind: 18 },
  "Rajasthan": { city: "जयपुर / कोटा (Jaipur)", lat: 26.9124, lon: 75.7873, temp: 33, humidity: 48, condition: "Sunny & Dry", conditionHi: "☀️ शुष्क व तेज धूप", rainProb: 5, wind: 16 },
  "Maharashtra": { city: "नासिक / पुणे (Nashik)", lat: 19.9975, lon: 73.7898, temp: 26, humidity: 79, condition: "Overcast", conditionHi: "☁️ घने बादल", rainProb: 40, wind: 17 },
  "Haryana": { city: "करनाल (Karnal)", lat: 29.6857, lon: 76.9905, temp: 30, humidity: 64, condition: "Pleasant", conditionHi: "🌤️ सुहावना मौसम", rainProb: 15, wind: 13 },
  "Gujarat": { city: "राजकोट / अहमदाबाद (Rajkot)", lat: 22.3039, lon: 70.8022, temp: 31, humidity: 70, condition: "Breezy", conditionHi: "💨 तेज हवाएं", rainProb: 20, wind: 22 },
  "Delhi": { city: "दिल्ली NCR (Delhi)", lat: 28.6139, lon: 77.2090, temp: 32, humidity: 65, condition: "Warm", conditionHi: "☀️ सामान्य धूप", rainProb: 15, wind: 12 },
  "Karnataka": { city: "कोलार / बेंगलुरु (Kolar)", lat: 13.1367, lon: 78.1291, temp: 25, humidity: 74, condition: "Cool Breeze", conditionHi: "⛅ शीतल समीर", rainProb: 30, wind: 15 }
};

// ==============================================================================
// 📅 MONTH-BY-MONTH SOWING & FERTILIZATION CALENDAR (मासिक फसल व खाद पंचांग)
// ==============================================================================
const MONTHLY_AGRI_CALENDAR = [
  {
    monthIndex: 0,
    nameHi: "जनवरी (January)",
    nameEn: "January",
    seasonHi: "रबी फसल चरम देखभाल (Rabi Peak)",
    seasonEn: "Rabi Peak Season",
    sowingHi: "सब्जियां: तरबूज, खरबूज (अगेती), भिंडी, लौकी, टमाटर नर्सरी।",
    sowingEn: "Vegetables: Early Watermelon, Muskmelon, Okra, Bottle gourd nursery.",
    fertilizerHi: "🌾 गेहूं: कल्ले फूटने (Tillering) के समय यूरिया (40 kg/एकड़) + जिंक सल्फेट का छिड़काव। 🌿 सरसों: फूल आने पर सल्फर 90% (3 kg/एकड़) डालें।",
    fertilizerEn: "Wheat: Top dressing with Urea (40 kg/acre) + Zinc. Mustard: Apply 90% Sulphur at flowering stage.",
    weatherTipHi: "शीतलहर व पाले (Frost) से बचाव के लिए खेत के किनारों पर धुआं करें और शाम को हल्की सिंचाई दें।"
  },
  {
    monthIndex: 1,
    nameHi: "फरवरी (February)",
    nameEn: "February",
    seasonHi: "जायद फसल तैयारी (Zaid Preparation)",
    seasonEn: "Zaid Preparation",
    sowingHi: "जायद मूंग, उड़द, ककड़ी, खीरा, सूरजमुखी, मक्का, चारा ज्वार।",
    sowingEn: "Zaid Moong, Urad, Cucumber, Sunflower, Maize, Fodder Jowar.",
    fertilizerHi: "🥔 आलू/प्याज: कंद बनने की अवस्था पर पोटेशियम सल्फेट (0:0:50) का 1 kg/एकड़ स्प्रे करें ताकि कंद का आकार और चमक बढ़े।",
    fertilizerEn: "Potato/Onion: Spray Potassium Sulphate (0:0:50) at bulbing stage for size and skin shine.",
    weatherTipHi: "तापमान बढ़ना शुरू होगा, गेहूं में बालियां निकलने पर नमी की कमी न होने दें (दूधिया अवस्था सिंचाई)।"
  },
  {
    monthIndex: 2,
    nameHi: "मार्च (March)",
    nameEn: "March",
    seasonHi: "रबी कटाई व जायद बुवाई (Rabi Harvest & Zaid)",
    seasonEn: "Rabi Harvest & Zaid Sowing",
    sowingHi: "जायद मूंग (सम्राट/विराट), जायद मक्का, तिल, ग्वार, बेलवाली सब्जियां।",
    sowingEn: "Zaid Moong (Samrat/Virat), Summer Maize, Sesame, Cluster bean, Cucurbits.",
    fertilizerHi: "जायद मूंग में बुवाई के समय 1 बैग SSP (सिंगल सुपर फॉस्फेट) + 15 kg DAP/एकड़ बेसल डोज दें।",
    fertilizerEn: "Zaid Moong: Apply 1 bag SSP + 15 kg DAP/acre as basal dose during sowing.",
    weatherTipHi: "तेज धूप और पछुआ हवा में पकी सरसों और गेहूं की कटाई समय पर करें ताकि दाना झड़े नहीं।"
  },
  {
    monthIndex: 3,
    nameHi: "अप्रैल (April)",
    nameEn: "April",
    seasonHi: "जायद देखभाल व खेत जुताई (Deep Summer Ploughing)",
    seasonEn: "Summer Deep Ploughing",
    sowingHi: "जायद चारा फसलें, अदरक, हल्दी की बुवाई, खीरा, ककड़ी तुड़ाई।",
    sowingEn: "Fodder crops, Ginger, Turmeric sowing, Summer vegetables harvesting.",
    fertilizerHi: "गर्मियों की गहरी जुताई (Summer Ploughing) करें और प्रति एकड़ 4-5 ट्रॉली सड़ी गोबर खाद या कंपोस्ट डालें।",
    fertilizerEn: "Deep summer ploughing to eradicate pests. Apply 4-5 trolleys well-rotted FYM/compost per acre.",
    weatherTipHi: "तेज लू से जायद फसलों को बचाने के लिए 6-8 दिनों के अंतराल पर हल्की सिंचाई अवश्य करें।"
  },
  {
    monthIndex: 4,
    nameHi: "मई (May)",
    nameEn: "May",
    seasonHi: "खरीफ पूर्व तैयारी व नर्सरी (Pre-Kharif Prep)",
    seasonEn: "Pre-Kharif & Nursery",
    sowingHi: "धान नर्सरी (बासमती व हाइब्रिड), कपास (अगेती), ढैंचा (हरी खाद)।",
    sowingEn: "Paddy nursery raising (Basmati & Hybrid), Early Cotton, Dhaincha for green manure.",
    fertilizerHi: "धान नर्सरी में 10 kg DAP + 5 kg यूरिया प्रति 100 वर्ग मीटर डालें। बीजोपचार कार्बेन्डाजिम (2g/kg) से करें।",
    fertilizerEn: "Paddy nursery: Apply DAP and Urea. Treat seeds with Carbendazim (2g/kg) to prevent seed-borne rot.",
    weatherTipHi: "हरी खाद (ढैंचा/सनई) की बुवाई करें, जो 45 दिन में जमीन की उर्वरता और कार्बन 40% बढ़ा देगी।"
  },
  {
    monthIndex: 5,
    nameHi: "जून (June)",
    nameEn: "June",
    seasonHi: "मानसून आगमन व खरीफ मुख्य बुवाई (Kharif Sowing)",
    seasonEn: "Monsoon & Kharif Sowing",
    sowingHi: "सोयाबीन (JS-9560, JS-2034), धान रोपाई, मक्का, कपास, अरहर, मूंगफली, बाजरा।",
    sowingEn: "Soybean (JS-9560), Paddy transplanting, Maize, Cotton, Pigeon pea, Groundnut.",
    fertilizerHi: "🌱 सोयाबीन: 1 बैग DAP (50 kg) + 20 kg पोटाश (MOP) + 10 kg सल्फर बेसल डोज दें। यूरिया कम दें।",
    fertilizerEn: "Soybean: Basal dose of 1 bag DAP + 20 kg MOP + 10 kg Sulphur per acre. Avoid excess Urea.",
    weatherTipHi: "कम से कम 3 से 4 इंच (75-100 mm) बारिश होने और जमीन में पर्याप्त नमी के बाद ही सोयाबीन व मक्का बोएं।"
  },
  {
    monthIndex: 6,
    nameHi: "जुलाई (July)",
    nameEn: "July",
    seasonHi: "धान रोपाई व खरीफ देखभाल (Paddy Transplanting)",
    seasonEn: "Paddy & Kharif Vegetative",
    sowingHi: "धान की रोपाई (21-25 दिन के पौधे), खरीफ प्याज, तिल, लोबिया।",
    sowingEn: "Paddy seedling transplanting (21-25 days old), Kharif Onion, Sesame, Cowpea.",
    fertilizerHi: "🌾 धान: रोपाई के समय DAP (40 kg) + जिंक सल्फेट (10 kg) + पोटाश (25 kg)। 25 दिन बाद यूरिया 35 kg/एकड़ टॉप ड्रेसिंग।",
    fertilizerEn: "Paddy: Basal DAP + Zinc + MOP. First top dressing of Urea (35 kg/acre) at 25 DAT.",
    weatherTipHi: "सोयाबीन और मक्का के खेतों में जलभराव (Waterlogging) न होने दें, जलनिकासी की नालियां साफ रखें।"
  },
  {
    monthIndex: 7,
    nameHi: "अगस्त (August)",
    nameEn: "August",
    seasonHi: "खरीफ पुष्पन व कीट नियंत्रण (Kharif Peak Flowering)",
    seasonEn: "Kharif Peak Flowering & Pest Control",
    sowingHi: "अगेती फूलगोभी, पत्तागोभी, गाजर, मूली, शिमला मिर्च नर्सरी।",
    sowingEn: "Early Cauliflower, Cabbage, Radish, Carrot, Capsicum nursery.",
    fertilizerHi: "🌱 सोयाबीन: फूल आने के समय 19:19:19 (NPK) का 1 kg/एकड़ पानी में घोलकर छिड़काव करें। 🌾 धान: कल्ले फूटते समय यूरिया की दूसरी खुराक दें।",
    fertilizerEn: "Soybean: Foliar spray of NPK 19:19:19 (1 kg/acre) at flower initiation. Paddy: 2nd split of Urea.",
    weatherTipHi: "बारिश के दिनों में फफूंद (Fungus) व तना छेदक/इल्ली का प्रकोप बढ़ सकता है, मौसम साफ होने पर ही कीटनाशक स्प्रे करें।"
  },
  {
    monthIndex: 8,
    nameHi: "सितंबर (September)",
    nameEn: "September",
    seasonHi: "दाना भराव व रबी पूर्व तैयारी (Grain Filling & Rabi Prep)",
    seasonEn: "Grain Filling & Pre-Rabi Prep",
    sowingHi: "अगेती मटर (काशी मुक्ति), अगेती सरसों (तोरी), आलू (अगेती), गाजर, पालक।",
    sowingEn: "Early Pea (Kashi Mukti), Toria Mustard, Early Potato, Spinach, Coriander.",
    fertilizerHi: "धान व सोयाबीन में दाना भरते समय 0:52:34 (NPK) का 1 kg/एकड़ स्प्रे करने से दाना वजनदार और चमकदार बनता है।",
    fertilizerEn: "Paddy & Soybean: Foliar spray of 0:52:34 during grain filling for heavier, bolder grains.",
    weatherTipHi: "अंतिम मानसून वर्षा का पानी खेतों में रोककर रखें, यह नमी आगामी रबी (गेहूं-चना-सरसों) के काम आएगी।"
  },
  {
    monthIndex: 9,
    nameHi: "अक्टूबर (October)",
    nameEn: "October",
    seasonHi: "रबी मुख्य बुवाई प्रारंभ (Rabi Main Sowing)",
    seasonEn: "Rabi Main Sowing Season",
    sowingHi: "🌿 सरसों (RH-749, पूसा बोल्ड), चना (JG-11, डॉलर), लहसुन, आलू (मुख्य फसल), गेहूं (अगेती)।",
    sowingEn: "Mustard (Pusa Bold), Gram/Chickpea (JG-11), Garlic, Main Potato, Early Wheat.",
    fertilizerHi: "🌿 सरसों: 1 बैग DAP (50 kg) + 15 kg यूरिया + 15 kg बेंटोनाइट सल्फर (सल्फर से तेल % 4% तक बढ़ता है)।",
    fertilizerEn: "Mustard: 1 bag DAP + 15 kg Urea + 15 kg Bentonite Sulphur per acre (boosts oil content by 4%).",
    weatherTipHi: "सरसों और चने की बुवाई 15 अक्टूबर से 10 नवंबर के बीच पूरी कर लें, यह सबसे आदर्श तापमान (25-28°C) होता है।"
  },
  {
    monthIndex: 10,
    nameHi: "नवंबर (November)",
    nameEn: "November",
    seasonHi: "गेहूं व रबी बुवाई का स्वर्णिम समय (Golden Wheat Window)",
    seasonEn: "Peak Wheat & Winter Sowing",
    sowingHi: "🌾 गेहूं (शरबती, लोकवान, HD-2967, PBW-550), जौ, मसूर, प्याज (रबी पौध)।",
    sowingEn: "Wheat (Sharbati, Lokwan, HD-2967, PBW-550), Barley, Lentil, Winter Onion nursery.",
    fertilizerHi: "🌾 गेहूं: बुवाई के समय 1 बैग DAP (50 kg) + 1 बैग SSP + 20 kg पोटाश (MOP) + 10 kg जिंक बेसल डालें।",
    fertilizerEn: "Wheat: Basal dose of 1 bag DAP + 1 bag SSP + 20 kg MOP + 10 kg Zinc Sulphate at sowing.",
    weatherTipHi: "गेहूं की पहली सिंचाई बुवाई के 21 दिन बाद (CRI स्टेज - ताज जड़ निकलते समय) अनिवार्य रूप से करें।"
  },
  {
    monthIndex: 11,
    nameHi: "दिसंबर (December)",
    nameEn: "December",
    seasonHi: "रबी विकास व खरपतवार नियंत्रण (Rabi Vegetative & Weed Control)",
    seasonEn: "Winter Vegetative Care",
    sowingHi: "पछेती गेहूं (HD-3086, राज-3765), पछेती मटर, मेथी, धनिया।",
    sowingEn: "Late-sown Wheat (HD-3086), Late Pea, Fenugreek, Coriander.",
    fertilizerHi: "🌾 गेहूं: पहली सिंचाई के 2-3 दिन बाद यूरिया (45 kg/एकड़) डालें। चौड़ी व संकरी पत्ती खरपतवार नाशक का स्प्रे करें।",
    fertilizerEn: "Wheat: Top dress Urea (45 kg/acre) post-first irrigation. Spray recommended weedicides.",
    weatherTipHi: "कड़ाके की ठंड और कोहरे में माहू (Aphids) कीट से बचाव के लिए सरसों के खेतों की नियमित निगरानी करें।"
  }
];

// ==============================================================================
// 🧪 CROP-WISE FERTILIZATION DOSAGE CHART (प्रति एकड़ वैज्ञानिक खाद मात्रा)
// ==============================================================================
const CROP_FERTILIZER_GUIDE = {
  wheat: {
    nameHi: "गेहूं (Wheat)",
    basalHi: "बुवाई के समय: 1 बैग DAP (50 kg) + 20 kg पोटाश (MOP) + 10 kg जिंक सल्फेट",
    firstDoseHi: "21 दिन (CRI स्टेज): पहली सिंचाई के बाद 45 kg यूरिया",
    secondDoseHi: "45 दिन (कल्ले/गांठ अवस्था): 40 kg यूरिया + सल्फर स्प्रे",
    sprayHi: "बालियां निकलते समय: 0:52:34 (1 kg/एकड़) + बोरॉन 20% (100g/एकड़)"
  },
  mustard: {
    nameHi: "सरसों (Mustard)",
    basalHi: "बुवाई के समय: 1 बैग DAP (50 kg) + 15 kg यूरिया + 15 kg सल्फर 90%",
    firstDoseHi: "30 दिन (शाखाएं निकलते समय): सिंचाई के बाद 35 kg यूरिया",
    secondDoseHi: "फूल आने पर: पानी की कमी न होने दें, सल्फर लिक्विड 2 ml/लीटर स्प्रे",
    sprayHi: "माहू कीट नियंत्रण: इमिडाक्लोप्रिड 17.8% (50 ml/100L पानी)"
  },
  paddy: {
    nameHi: "धान (Paddy)",
    basalHi: "रोपाई के समय: 1 बैग DAP (50 kg) + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    firstDoseHi: "25 दिन (टिलरिंग): 35 kg यूरिया + 5 kg जाइम/ह्यूमिक एसिड",
    secondDoseHi: "45 दिन (गोभ अवस्था): 30 kg यूरिया + 10 kg पोटाश",
    sprayHi: "दूधिया अवस्था: 0:0:50 (पोटाश) 1 kg/एकड़ स्प्रे"
  },
  soybean: {
    nameHi: "सोयाबीन (Soybean)",
    basalHi: "बुवाई के समय: 1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    firstDoseHi: "फूल आने से पहले (30 दिन): NPK 19:19:19 (1 kg/एकड़ स्प्रे)",
    secondDoseHi: "फली बनते समय (50 दिन): 0:52:34 (1 kg/एकड़ स्प्रे)",
    sprayHi: "इल्ली नियंत्रण: कोराजन (Chlorantraniliprole) 60 ml/एकड़"
  },
  potato: {
    nameHi: "आलू (Potato)",
    basalHi: "बुवाई के समय: 1 बैग DAP + 1 बैग SSP + 35 kg पोटाश + 20 kg यूरिया",
    firstDoseHi: "मिट्टी चढ़ाते समय (30 दिन): 45 kg यूरिया + 15 kg पोटाश",
    secondDoseHi: "कंद बनने पर: 0:0:50 (पोटेशियम सल्फेट) 1.5 kg/एकड़ स्प्रे",
    sprayHi: "झुलसा रोग (Blight): मैनकोजेब 75% WP (2.5 g/लीटर) स्प्रे"
  }
};

// ==============================================================================
// 📊 COMPREHENSIVE CROP CULTIVATION BUDGET & ROI DATASET (प्रति एकड़ विस्तृत लागत व बजट चार्ट)
// ==============================================================================
const CROP_BUDGET_DATA = {
  wheat: {
    cropKey: "wheat",
    nameHi: "गेहूं (Wheat)",
    nameEn: "Wheat",
    icon: "🌾",
    durationDays: "120 - 135 दिन (4 महीने)",
    seasonHi: "रबी फसल (Rabi)",
    seasonEn: "Rabi Season",
    avgYieldPerAcre: 22,
    yieldRange: "20 - 24 क्विंटल / एकड़",
    mandiPrice: 2750,
    costs: {
      seed: 1800,        // 40 kg certified seed
      ploughing: 2200,   // 2 rotavator + 1 leveller
      fertilizer: 2800,  // DAP + Urea + Zinc + Potash
      irrigation: 1600,  // 4-5 irrigations power/diesel
      pesticides: 1200,  // Weedicides & broad leaf spray
      harvesting: 2600,  // Combine harvester / thresher
      labourOther: 1000  // Sowing labour & misc
    },
    stages: [
      { nameHi: "चरण 1: बुवाई व खेत तैयारी (0-20 दिन)", nameEn: "Stage 1: Sowing & Land Prep", pct: 35, descHi: "जुताई, बीज व बेसल खाद (DAP+पोटाश)" },
      { nameHi: "चरण 2: बढ़वार, सिंचाई व यूरिया (20-80 दिन)", nameEn: "Stage 2: Growth & Urea Top-Dressing", pct: 35, descHi: "यूरिया टॉप-ड्रेसिंग, 3-4 सिंचाई, खरपतवार नियंत्रण" },
      { nameHi: "चरण 3: कटाई, थ्रेशिंग व मंडी परिवहन (80-130 दिन)", nameEn: "Stage 3: Harvest & Transport", pct: 30, descHi: "कंबाइन हार्वेस्टर कटाई, बोरी भराई व मंडी भाड़ा" }
    ],
    tipsHi: "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।"
  },
  mustard: {
    cropKey: "mustard",
    nameHi: "सरसों (Mustard)",
    nameEn: "Mustard",
    icon: "🌿",
    durationDays: "110 - 125 दिन (3.5 - 4 महीने)",
    seasonHi: "रबी फसल (Rabi)",
    seasonEn: "Rabi Season",
    avgYieldPerAcre: 9,
    yieldRange: "8 - 11 क्विंटल / एकड़",
    mandiPrice: 5550,
    costs: {
      seed: 900,         // 1.5 - 2 kg hybrid seed
      ploughing: 2000,   // Deep ploughing + planking
      fertilizer: 2400,  // DAP + Urea + Sulphur 90%
      irrigation: 1200,  // 2-3 irrigations
      pesticides: 1100,  // Aphid (माहू) control spray
      harvesting: 2100,  // Manual harvesting + threshing
      labourOther: 800   // Weeding & misc
    },
    stages: [
      { nameHi: "चरण 1: बुवाई व बेसल पोषण (0-25 दिन)", nameEn: "Stage 1: Sowing & Basal Dose", pct: 40, descHi: "जुताई, हाइब्रिड बीज, सल्फर 90% व DAP" },
      { nameHi: "चरण 2: शाखाएं व सिंचाई (25-75 दिन)", nameEn: "Stage 2: Branching & Light Water", pct: 30, descHi: "सिंचाई, यूरिया व माहू रोकथाम स्प्रे" },
      { nameHi: "चरण 3: पकाई व थ्रेशिंग (75-120 दिन)", nameEn: "Stage 3: Harvesting & Threshing", pct: 30, descHi: "कटाई, सुखाना, थ्रेशर व मंडी लोडिंग" }
    ],
    tipsHi: "सल्फर 15 kg प्रति एकड़ डालने से तेल की मात्रा 3-4% बढ़ती है और मंडी में उच्चतम A+ ग्रेड भाव मिलता है।"
  },
  paddy: {
    cropKey: "paddy",
    nameHi: "धान / चावल (Paddy)",
    nameEn: "Paddy (Rice)",
    icon: "🍚",
    durationDays: "125 - 145 दिन (4 - 4.5 महीने)",
    seasonHi: "खरीफ फसल (Kharif)",
    seasonEn: "Kharif Season",
    avgYieldPerAcre: 26,
    yieldRange: "24 - 30 क्विंटल / एकड़",
    mandiPrice: 2860,
    costs: {
      seed: 1500,        // Nursery seed (Basmati/Hybrid)
      ploughing: 3200,   // Puddling (लेव लगाना) & Tractor
      fertilizer: 3600,  // DAP + Zinc 33% + Urea + Potash
      irrigation: 2600,  // Continuous water / tube-well power
      pesticides: 1800,  // Stem borer / blast fungicides
      harvesting: 3400,  // Combine harvester / reaper
      labourOther: 1400  // Transplanting labour (रोपाई मजदूरी)
    },
    stages: [
      { nameHi: "चरण 1: नर्सरी व खेत लेव/रोपाई (0-30 दिन)", nameEn: "Stage 1: Nursery & Puddling", pct: 40, descHi: "नर्सरी, कद्दू/लेव, रोपाई व बेसल DAP/जिंक" },
      { nameHi: "चरण 2: कल्ले व गोभ अवस्था (30-90 दिन)", nameEn: "Stage 2: Tillering & Water Mgmt", pct: 35, descHi: "यूरिया की दोहरी टॉप-ड्रेसिंग, कीटनाशक व सिंचाई" },
      { nameHi: "चरण 3: दाना भराव व कटाई (90-140 दिन)", nameEn: "Stage 3: Grain Filling & Harvest", pct: 25, descHi: "0:0:50 पोटाश स्प्रे, कंबाइन कटाई व ट्रांसपोर्ट" }
    ],
    tipsHi: "रोपाई के 21-25 दिन पुराने पौधे लगाएं और जिंक सल्फेट जरूर डालें जिससे खैरा रोग से 100% सुरक्षा मिलती है।"
  },
  soybean: {
    cropKey: "soybean",
    nameHi: "सोयाबीन (Soybean)",
    nameEn: "Soybean",
    icon: "🌱",
    durationDays: "90 - 105 दिन (3 - 3.5 महीने)",
    seasonHi: "खरीफ फसल (Kharif)",
    seasonEn: "Kharif Season",
    avgYieldPerAcre: 11,
    yieldRange: "9 - 13 क्विंटल / एकड़",
    mandiPrice: 4850,
    costs: {
      seed: 2600,        // 30-35 kg certified seed
      ploughing: 2200,   // Summer ploughing + seed drill
      fertilizer: 2300,  // 1 Bag DAP + Potash + Sulphur
      irrigation: 600,   // Rainfed / 1 supplemental water
      pesticides: 1800,  // Pre-emergence herbicide + Girdle beetle spray
      harvesting: 2500,  // Thresher / harvester
      labourOther: 900   // Seed treatment & misc
    },
    stages: [
      { nameHi: "चरण 1: बीजोपचार व बुवाई (0-15 दिन)", nameEn: "Stage 1: Seed Sowing", pct: 45, descHi: "राइजोबियम कल्चर उपचार, बुवाई व खरपतवार नाशक स्प्रे" },
      { nameHi: "चरण 2: फूल व फली विकास (15-65 दिन)", nameEn: "Stage 2: Flowering & Pods", pct: 30, descHi: "19:19:19 स्प्रे, इल्ली व तना मक्खी नियंत्रण" },
      { nameHi: "चरण 3: कटाई व थ्रेशिंग (65-100 दिन)", nameEn: "Stage 3: Harvest & Threshing", pct: 25, descHi: "पीली पत्ती गिरने पर तुरंत कटाई व थ्रेशिंग" }
    ],
    tipsHi: "बुवाई के 72 घंटे के भीतर खरपतवार नाशक (क्लोरोम्यूरॉन/पेंडीमेथालिन) स्प्रे करने से 40% निंदाई मजदूरी बचती है।"
  },
  potato: {
    cropKey: "potato",
    nameHi: "आलू (Potato)",
    nameEn: "Potato",
    icon: "🥔",
    durationDays: "85 - 100 दिन (लगभग 3 महीने)",
    seasonHi: "रबी फसल (Rabi)",
    seasonEn: "Rabi Season",
    avgYieldPerAcre: 115,
    yieldRange: "100 - 135 क्विंटल / एकड़",
    mandiPrice: 1580,
    costs: {
      seed: 14500,       // 12-15 Quintals seed tuber (कंद बीज)
      ploughing: 3500,   // Deep rotavator + ridge maker (मेड़ बनाना)
      fertilizer: 6800,  // High Potash + DAP + SSP + Urea
      irrigation: 2800,  // 5-6 light irrigations (Drip / Furrow)
      pesticides: 3200,  // Late blight (झुलसा रोग) prevention
      harvesting: 5800,  // Potato digger + picking labour + grading
      labourOther: 1800  // Sorting, bagging (कट्टा भराई)
    },
    stages: [
      { nameHi: "चरण 1: कंद बीज व मेड़ बुवाई (0-20 दिन)", nameEn: "Stage 1: Planting & Ridge", pct: 50, descHi: "बीज कंद, फफूंदनाशक उपचार, मेड़ बनाना व बेसल पोटाश" },
      { nameHi: "चरण 2: मिट्टी चढ़ाना व सिंचाई (20-60 दिन)", nameEn: "Stage 2: Earthing up & Spray", pct: 25, descHi: "मिट्टी चढ़ाना (Earthing Up), यूरिया व झुलसा रोकथाम" },
      { nameHi: "चरण 3: खुदाई, ग्रेडिंग व कोल्ड स्टोरेज (60-95 दिन)", nameEn: "Stage 3: Digging & Grading", pct: 25, descHi: "आलू खुदाई, साइज अनुसार ग्रेडिंग व मंडी/स्टोरेज लोडिंग" }
    ],
    tipsHi: "पोटेशियम सल्फेट (0:0:50) का छिड़काव करने से आलू का छिलका मजबूत होता है और कोल्ड स्टोरेज में वजन नहीं घटता।"
  },
  onion: {
    cropKey: "onion",
    nameHi: "प्याज (Onion)",
    nameEn: "Onion",
    icon: "🧅",
    durationDays: "120 - 135 दिन (4 महीने)",
    seasonHi: "रबी व खरीफ (Rabi/Kharif)",
    seasonEn: "Rabi/Kharif Season",
    avgYieldPerAcre: 120,
    yieldRange: "105 - 140 क्विंटल / एकड़",
    mandiPrice: 2050,
    costs: {
      seed: 6200,        // Nursery seeds & nursery prep
      ploughing: 3200,   // Flat bed / Raised bed prep
      fertilizer: 5800,  // DAP + MOP + Sulphur + Micro-nutrients
      irrigation: 3200,  // 8-10 light irrigations
      pesticides: 3000,  // Thrips (थ्रिप्स/जूसिया) & purple blotch
      harvesting: 6200,  // Uprooting, leaf cutting (डंठल कटाई) & sorting
      labourOther: 1600  // Transplanting labour (रोपाई मजदूरी)
    },
    stages: [
      { nameHi: "चरण 1: नर्सरी व रोपाई (0-35 दिन)", nameEn: "Stage 1: Nursery & Planting", pct: 40, descHi: "नर्सरी पौध तैयार करना, क्यारी रोपाई व बेसल सल्फर" },
      { nameHi: "चरण 2: कंद भराव व थ्रिप्स नियंत्रण (35-90 दिन)", nameEn: "Stage 2: Bulb Dev & Pest", pct: 35, descHi: "थ्रिप्स कीटनाशक स्प्रे, पोटाश पोषण व नियमित पानी" },
      { nameHi: "चरण 3: तुड़ाई, सुखाना व मंडी (90-130 दिन)", nameEn: "Stage 3: Harvesting & Curing", pct: 25, descHi: "उखाड़ना, 3-4 दिन खेत में सुखाना (Curing) व कटाई" }
    ],
    tipsHi: "उखाड़ने के बाद 3-4 दिन छाया में सुखाकर (Curing) रखने से प्याज 5-6 महीने तक बिना सड़े सुरक्षित रहता है।"
  },
  cotton: {
    cropKey: "cotton",
    nameHi: "कपास / रूई (Cotton)",
    nameEn: "Cotton",
    icon: "☁️",
    durationDays: "150 - 175 दिन (5 - 6 महीने)",
    seasonHi: "खरीफ फसल (Kharif)",
    seasonEn: "Kharif Season",
    avgYieldPerAcre: 12,
    yieldRange: "10 - 14 क्विंटल / एकड़",
    mandiPrice: 7520,
    costs: {
      seed: 2400,        // Bt Cotton hybrid packets
      ploughing: 2800,   // Deep summer ploughing + ridge drill
      fertilizer: 4500,  // High Nitrogen + DAP + Potash + Magnesium
      irrigation: 2600,  // Furrow / drip water
      pesticides: 3800,  // Pink bollworm (गुलाबी सुंडी) & Whitefly spray
      harvesting: 4500,  // 3-4 rounds of manual picking (कपास चुगाई)
      labourOther: 1200  // Weeding & plant protection
    },
    stages: [
      { nameHi: "चरण 1: बुवाई व शुरुआती बढ़वार (0-30 दिन)", nameEn: "Stage 1: Sowing & Emergence", pct: 30, descHi: "Bt बीज बुवाई, गैप फिलिंग व बेसल उर्वरक" },
      { nameHi: "चरण 2: शाखाएं, फूल व टिंडे निर्माण (30-100 दिन)", nameEn: "Stage 2: Squaring & Boll Dev", pct: 40, descHi: "गुलाबी सुंडी व सफेद मक्खी नियंत्रण, मैग्नीशियम स्प्रे" },
      { nameHi: "चरण 3: टिंडे खिलना व चुगाई (100-170 दिन)", nameEn: "Stage 3: Boll Burst & Picking", pct: 30, descHi: "3-4 चरणों में साफ व सूखी कपास की चुगाई" }
    ],
    tipsHi: "गुलाबी सुंडी से बचाव के लिए खेत में 5-6 फेरोमोन ट्रैप (Pheromone Traps) प्रति एकड़ जरूर लगाएं।"
  },
  tomato: {
    cropKey: "tomato",
    nameHi: "टमाटर (Tomato)",
    nameEn: "Tomato",
    icon: "🍅",
    durationDays: "110 - 130 दिन (3.5 - 4 महीने)",
    seasonHi: "रबी व खरीफ (Rabi/Kharif)",
    seasonEn: "Rabi/Kharif Season",
    avgYieldPerAcre: 160,
    yieldRange: "140 - 190 क्विंटल / एकड़",
    mandiPrice: 2520,
    costs: {
      seed: 5500,        // Hybrid certified F1 seeds
      ploughing: 3500,   // Raised beds + mulching film
      fertilizer: 7200,  // Drip fertigation (19:19:19, Calcium, Boron)
      irrigation: 3500,  // Drip irrigation power/maintenance
      pesticides: 4800,  // Leaf curl virus, fruit borer & blight
      harvesting: 8500,  // 6-8 rounds of manual plucking + crating
      labourOther: 2200  // Staking (बांस-तार बंधाई) & sorting
    },
    stages: [
      { nameHi: "चरण 1: नर्सरी, मल्चिंग व रोपाई (0-30 दिन)", nameEn: "Stage 1: Planting & Staking", pct: 40, descHi: "नर्सरी, बेड पर मल्चिंग, रोपाई व बांस-तार बंधाई" },
      { nameHi: "चरण 2: फूल, फल भराव व फर्टिगेशन (30-75 दिन)", nameEn: "Stage 2: Fruiting & Nutrition", pct: 35, descHi: "कैल्शियम नाइट्रेट + बोरॉन स्प्रे, फल छेदक रोकथाम" },
      { nameHi: "चरण 3: फल तुड़ाई व क्रेट पैकिंग (75-125 दिन)", nameEn: "Stage 3: Harvesting & Crates", pct: 25, descHi: "लाल-पक्के टमाटर की क्रेट्स में तुड़ाई व त्वरित मंडी" }
    ],
    tipsHi: "बांस-तार (Staking) पर पौधे चढ़ाने से फल सड़ते नहीं हैं और पैदावार दोगुनी (160+ क्विंटल) मिलती है।"
  },
  gram: {
    cropKey: "gram",
    nameHi: "चना (Gram / Chickpea)",
    nameEn: "Gram (Chickpea)",
    icon: "🫘",
    durationDays: "105 - 120 दिन (3.5 - 4 महीने)",
    seasonHi: "रबी फसल (Rabi)",
    seasonEn: "Rabi Season",
    avgYieldPerAcre: 9.5,
    yieldRange: "8 - 11 क्विंटल / एकड़",
    mandiPrice: 6350,
    costs: {
      seed: 2200,        // 30 kg Desi/Dollar Chana seed
      ploughing: 1800,   // Light ploughing
      fertilizer: 1900,  // SSP (Single Super Phosphate) + DAP
      irrigation: 900,   // 1-2 critical irrigations (फूल से पहले व फली बनते समय)
      pesticides: 1300,  // Pod borer (घेंघा/इल्ली) spray
      harvesting: 1900,  // Harvester / thresher
      labourOther: 700   // Rhizobium seed treatment
    },
    stages: [
      { nameHi: "चरण 1: बीजोपचार व बुवाई (0-20 दिन)", nameEn: "Stage 1: Sowing & Nodules", pct: 45, descHi: "ट्राइकोडर्मा व राइजोबियम बीजोपचार, बुवाई व SSP बेसल" },
      { nameHi: "चरण 2: शाखाएं (Nipping) व सिंचाई (20-65 दिन)", nameEn: "Stage 2: Nipping & Pods", pct: 30, descHi: "30 दिन पर ऊपरी खूंटाई (Nipping), 1 पानी व इल्ली नियंत्रण" },
      { nameHi: "चरण 3: कटाई व थ्रेशिंग (65-115 दिन)", nameEn: "Stage 3: Harvest & Threshing", pct: 25, descHi: "पौधे सूखने पर कटाई, थ्रेशिंग व ग्रेडिंग" }
    ],
    tipsHi: "बुवाई के 30-35 दिन बाद चने की ऊपरी कोमल शाखाओं की खूंटाई (Nipping) करने से अधिक शाखाएं और 25% अधिक पैदावार होती है।"
  },
  maize: {
    cropKey: "maize",
    nameHi: "मक्का (Maize / Corn)",
    nameEn: "Maize (Corn)",
    icon: "🌽",
    durationDays: "95 - 110 दिन (3 - 3.5 महीने)",
    seasonHi: "खरीफ व जायद (Kharif/Zaid)",
    seasonEn: "Kharif/Zaid Season",
    avgYieldPerAcre: 28,
    yieldRange: "25 - 32 क्विंटल / एकड़",
    mandiPrice: 2280,
    costs: {
      seed: 2400,        // 7-8 kg hybrid seed
      ploughing: 2200,   // 2 ploughing + ridger
      fertilizer: 3400,  // High Nitrogen + DAP + Zinc + Potash
      irrigation: 1500,  // 3-4 irrigations
      pesticides: 1600,  // Fall Armyworm (सैनिक कीट) control
      harvesting: 2800,  // Cob plucking + thresher
      labourOther: 1000  // De-husking & bagging
    },
    stages: [
      { nameHi: "चरण 1: बुवाई व शुरुआती बढ़वार (0-20 दिन)", nameEn: "Stage 1: Sowing & Land Prep", pct: 35, descHi: "हाइब्रिड बीज, बुवाई व बेसल DAP/जिंक" },
      { nameHi: "चरण 2: भुट्टा निर्माण व यूरिया (20-70 दिन)", nameEn: "Stage 2: Tasseling & Cob Dev", pct: 40, descHi: "यूरिया टॉप-ड्रेसिंग, सिंचाई व फॉल आर्मीवर्म रोकथाम" },
      { nameHi: "चरण 3: भुट्टा तुड़ाई व थ्रेशिंग (70-105 दिन)", nameEn: "Stage 3: Cob Harvest & Shelling", pct: 25, descHi: "भुट्टा तुड़ाई, दाना निकालना (Shelling) व मंडी" }
    ],
    tipsHi: "मक्का में फॉल आर्मीवर्म (Fall Armyworm) की रोकथाम के लिए इमामेक्टिन बेंजोएट (0.4 g/L) का छिड़काव शुरुआती अवस्था में करें।"
  },
  garlic: {
    cropKey: "garlic",
    nameHi: "लहसुन (Garlic)",
    nameEn: "Garlic",
    icon: "🧄",
    durationDays: "130 - 150 दिन (4.5 - 5 महीने)",
    seasonHi: "रबी फसल (Rabi)",
    seasonEn: "Rabi Season",
    avgYieldPerAcre: 50,
    yieldRange: "45 - 60 क्विंटल / एकड़",
    mandiPrice: 7800,
    costs: {
      seed: 16000,       // 2 Quintals seed cloves (कलियां)
      ploughing: 3500,   // Fine tilth + raised beds
      fertilizer: 6500,  // High Sulphur + DAP + MOP + FYM
      irrigation: 3800,  // 8-10 light irrigations
      pesticides: 3200,  // Thrips & fungal root rot
      harvesting: 6500,  // Uprooting, bundle tying & drying
      labourOther: 2200  // Clove separation & cleaning
    },
    stages: [
      { nameHi: "चरण 1: कली बुवाई व खाद (0-25 दिन)", nameEn: "Stage 1: Clove Planting", pct: 45, descHi: "कली उपचार, बुवाई, बेसल सल्फर व गोबर खाद" },
      { nameHi: "चरण 2: गांठ विकास व थ्रिप्स नियंत्रण (25-100 दिन)", nameEn: "Stage 2: Bulb Dev & Pest", pct: 35, descHi: "पोटाश पोषण, थ्रिप्स स्प्रे व 10 दिन पर पानी" },
      { nameHi: "चरण 3: खुदाई, सुखाना व छंटाई (100-145 दिन)", nameEn: "Stage 3: Digging & Curing", pct: 20, descHi: "उखाड़ना, छाया में सुखाना, गांठ छंटाई व मंडी" }
    ],
    tipsHi: "लहसुन में सल्फर 20 kg प्रति एकड़ डालने से गांठों का आकार बड़ा, चमकदार सफेद और वजनदार बनता है।"
  },
  moong: {
    cropKey: "moong",
    nameHi: "मूंग / उड़द (Moong/Pulses)",
    nameEn: "Green Gram (Moong)",
    icon: "🫛",
    durationDays: "60 - 70 दिन (मात्र 2 महीने)",
    seasonHi: "जायद व खरीफ (Zaid/Kharif)",
    seasonEn: "Zaid/Kharif Season",
    avgYieldPerAcre: 6.5,
    yieldRange: "5.5 - 8 क्विंटल / एकड़",
    mandiPrice: 7600,
    costs: {
      seed: 1400,        // 8-10 kg certified seed
      ploughing: 1600,   // Zero tillage / 1 ploughing
      fertilizer: 1600,  // SSP + 15 kg DAP
      irrigation: 1200,  // 2-3 light irrigations
      pesticides: 1100,  // Yellow Mosaic virus & pod borer
      harvesting: 1800,  // Pod picking / thresher
      labourOther: 600   // Rhizobium culture
    },
    stages: [
      { nameHi: "चरण 1: बीजोपचार व बुवाई (0-15 दिन)", nameEn: "Stage 1: Sowing", pct: 40, descHi: "राइजोबियम कल्चर उपचार, बुवाई व बेसल SSP" },
      { nameHi: "चरण 2: पुष्पन व फली भराव (15-45 दिन)", nameEn: "Stage 2: Flowering & Pods", pct: 35, descHi: "19:19:19 स्प्रे, रस चूसक कीट नियंत्रण व 1 पानी" },
      { nameHi: "चरण 3: फली तुड़ाई व थ्रेशिंग (45-65 दिन)", nameEn: "Stage 3: Harvest", pct: 25, descHi: "सूखी फलियों की तुड़ाई व थ्रेशिंग" }
    ],
    tipsHi: "मात्र 60 दिनों में तैयार होकर जमीन में नाइट्रोजन फिक्स करती है, जिससे अगली फसल में 20% यूरिया की बचत होती है।"
  }
};
