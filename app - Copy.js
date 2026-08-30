// ==============================================================================
// 🌾 AnnapurnaSetu (अन्नपूर्णा सेतु) - Complete Bilingual Controller (app.js)
// 100% Guaranteed Image Loading with Local Fallbacks & Zero Broken Images
// ==============================================================================

// -------------------------------------------------------------
// 1. GLOBAL STATE & CROP IMAGES
// -------------------------------------------------------------
let currentLang = 'hi';       // 'hi' = Hindi, 'en' = English
let selectedCrop = 'all';     // 'all', 'wheat', 'mustard', etc.
let currentUser = null;       // { name, phone, address, state, role: 'farmer' | 'buyer' }
let activeMandi = null;       // Current selected mandi object
let userReviews = [...INITIAL_REVIEWS];

// High Quality Crop Photography URLs with Guaranteed Local Fallback
const CROP_IMAGES = {
    wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=70',      // Golden Wheat Fields
    mustard: 'https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=70',    // Yellow Mustard Flowers
    onion: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=70',      // Fresh Red Onions
    potato: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=70',     // Fresh Farm Potatoes
    paddy: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=600&q=70',      // Lush Green Paddy Field
    cotton: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=70',     // White Cotton Bolls
    soybean: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=70',    // Soybean Crop
    tomato: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=70',     // Ripe Red Tomatoes
    default: 'farmer_hero_bg.png'                                                                                  // Local Fallback
};

// -------------------------------------------------------------
// 2. COMPLETE BILINGUAL DICTIONARY (शब्दकोश)
// -------------------------------------------------------------
const DICT = {
    hi: {
        // Ticker & Header
        tickerText: "आज का ताज़ा मंडी भाव व फसल गुणवत्ता रेटिंग अपडेटेड है (Live Feed)",
        tickerReviews: "सत्यापित गुणवत्ता समीक्षाएं",
        tickerHelp: "हेल्पलाइन: 1800-180-1551",
        tickerCommission: "0% बिचौलिया कमीशन",
        brandTitle: "अन्नपूर्णा सेतु",
        brandTagline: "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु",
        langBtn: "English",
        howToUseBtn: "📖 उपयोग कैसे करें",
        loginBtn: "👤 लॉगिन / रजिस्टर",
        addCropBtn: "➕ नई फसल जोड़ें",
        cropMenuBadge: "फसल मेन्यू (Crop)",
        allCropsLabel: "सभी फसलें",

        // Hero Section (Farmer)
        heroTagFarmer: "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
        heroTitleFarmer: "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!",
        heroDescFarmer: "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।",
        
        // Hero Section (Buyer)
        heroTagBuyer: "🛒 थोक खरीद • सत्यापित A-Grade गुणवत्ता • सीधी डिलीवरी",
        heroTitleBuyer: "थोक फसल खरीदारी पोर्टल - मंडियों से सीधे सर्वोत्तम भाव में खरीदें!",
        heroDescBuyer: "व्यापारी व खरीदार मंडियों से सीधे उच्च गुणवत्ता वाली प्रमाणित फसलें थोक में खरीदें और वेयरहाउस डिलीवरी पाएं।",

        // Metrics
        m1Farmer: "लाइव मंडियां", m1Buyer: "सत्यापित मंडियां",
        m2: "प्रमुख फसलें",
        m3: "औसत गुणवत्ता",
        m4Farmer: "किसान सेवा", m4Buyer: "0% ब्रोकरेज",

        // Search & Filters
        searchPlaceholder: "मंडी, जिला या फसल का नाम खोजें...",
        allStates: "सभी राज्य (All States)",
        sort1: "सबसे अधिक भाव (Highest Price)",
        sort2: "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)",
        sort3: "सबसे नजदीक (Nearest Distance)",
        sort4: "कम भाव पहले (Lowest Price)",

        // Section Titles
        secTitleFarmer: "उपलब्ध मंडियों की तुलना (Mandi Price Comparison):",
        secTitleBuyer: "थोक खरीद के लिए उपलब्ध फसल स्टॉक (Live Crop Inventory):",
        mandisCount: "मंडियां मिलीं",
        topBadge: "🏆 आज का सबसे उच्चतम भाव",
        topBadgeBuyer: "💎 सबसे लोकप्रिय उच्च क्वालिटी स्टॉक",
        
        // Card Labels
        modalPriceLabel: "आज का मॉडल भाव",
        perQuintal: "/ क्विंटल",
        rangeLabel: "सीमा",
        arrivalLabel: "आवक",
        distLabel: "दूरी",
        reviewsSuffix: "समीक्षाएं",
        calcBtn: "🧮 मुनाफा निकालें",
        buyBtn: "🛒 अभी खरीदें",
        feedbackBtn: "गुणवत्ता व समीक्षाएं"
    },
    en: {
        // Ticker & Header
        tickerText: "Live Mandi Rates & Crop Quality Feed is Updated (Live Feed)",
        tickerReviews: "Verified Quality Reviews",
        tickerHelp: "Helpline: 1800-180-1551",
        tickerCommission: "0% Middleman Commission",
        brandTitle: "AnnapurnaSetu",
        brandTagline: "Bridging Farmers to the Fair Price They Deserve",
        langBtn: "हिंदी में देखें",
        howToUseBtn: "📖 How to Use",
        loginBtn: "👤 Login / Register",
        addCropBtn: "➕ Add New Crop",
        cropMenuBadge: "Crop Menu",
        allCropsLabel: "All Crops",

        // Hero Section (Farmer)
        heroTagFarmer: "Fair Price • Crop Quality • Maximum Profit",
        heroTitleFarmer: "Compare Mandi Rates & Quality - Fair Rates, Trusted Buyers!",
        heroDescFarmer: "Farmers discover true market rates while buyers get authentic A-Grade quality ratings and reviews.",
        
        // Hero Section (Buyer)
        heroTagBuyer: "🛒 Wholesale Sourcing • Verified A-Grade Quality • Direct Delivery",
        heroTitleBuyer: "Wholesale Agri-Procurement Portal - Buy Direct from Mandis at Best Rates!",
        heroDescBuyer: "Traders and bulk buyers procure certified high-quality crops directly from mandis with doorstep delivery.",

        // Metrics
        m1Farmer: "Live Mandis", m1Buyer: "Verified Mandis",
        m2: "Major Crops",
        m3: "Avg Quality",
        m4Farmer: "Farmer Service", m4Buyer: "0% Brokerage",

        // Search & Filters
        searchPlaceholder: "Search mandi, district or crop name...",
        allStates: "All States",
        sort1: "Highest Price First",
        sort2: "⭐ Highest Food Quality First",
        sort3: "Nearest Distance First",
        sort4: "Lowest Price First",

        // Section Titles
        secTitleFarmer: "Available Mandi Price Comparison:",
        secTitleBuyer: "Live Crop Inventory for Wholesale Buyers:",
        mandisCount: "Mandis Found",
        topBadge: "🏆 Highest Price Recommendation",
        topBadgeBuyer: "💎 Top Quality Verified Stock",
        
        // Card Labels
        modalPriceLabel: "Today's Modal Rate",
        perQuintal: "/ Quintal",
        rangeLabel: "Range",
        arrivalLabel: "Arrival",
        distLabel: "Distance",
        reviewsSuffix: "reviews",
        calcBtn: "🧮 Profit Calculator",
        buyBtn: "🛒 Buy Now",
        feedbackBtn: "Quality & Reviews"
    }
};

// -------------------------------------------------------------
// 3. PAGE INITIALIZATION
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
    
    if (!currentUser) {
        openModal('loginModal');
    }
});

// -------------------------------------------------------------
// 4. LANGUAGE TOGGLE FUNCTION
// -------------------------------------------------------------
function toggleLanguage() {
    currentLang = (currentLang === 'hi') ? 'en' : 'hi';
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
}

function updateAllTexts() {
    const t = DICT[currentLang];
    const isBuyer = (currentUser && currentUser.role === 'buyer');

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerText = val;
    };

    // 1. Ticker & Header
    setText('tickerText', t.tickerText);
    setText('tickerReviews', t.tickerReviews);
    setText('tickerHelp', t.tickerHelp);
    setText('tickerCommission', t.tickerCommission);
    setText('brandTitle', t.brandTitle);
    setText('brandTagline', t.brandTagline);
    setText('langBtnText', t.langBtn);
    setText('howToUseBtnText', t.howToUseBtn);
    setText('addCropBtnText', t.addCropBtn);
    setText('cropMenuBadgeText', t.cropMenuBadge);
    setText('loginBtnText', t.loginBtn);

    // 2. Hero Section
    if (isBuyer) {
        setText('heroTag', t.heroTagBuyer);
        setText('heroTitle', t.heroTitleBuyer);
        setText('heroDesc', t.heroDescBuyer);
        setText('activeCropTitle', t.secTitleBuyer);
        setText('m1Sub', t.m1Buyer);
        setText('m4Sub', t.m4Buyer);
    } else {
        setText('heroTag', t.heroTagFarmer);
        setText('heroTitle', t.heroTitleFarmer);
        setText('heroDesc', t.heroDescFarmer);
        setText('activeCropTitle', t.secTitleFarmer);
        setText('m1Sub', t.m1Farmer);
        setText('m4Sub', t.m4Farmer);
    }
    setText('m2Sub', t.m2);
    setText('m3Sub', t.m3);

    // 3. Search & Filter Inputs
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    const stateFilter = document.getElementById('stateFilter');
    if (stateFilter && stateFilter.options.length > 0) {
        stateFilter.options[0].text = t.allStates;
    }

    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter && sortFilter.options.length >= 4) {
        sortFilter.options[0].text = t.sort1;
        sortFilter.options[1].text = t.sort2;
        sortFilter.options[2].text = t.sort3;
        sortFilter.options[3].text = t.sort4;
    }

    const addBtn = document.getElementById('addCropNavBtn');
    if (addBtn) addBtn.style.display = isBuyer ? 'none' : 'flex';
}

// -------------------------------------------------------------
// 5. MODAL CONTROLLERS
// -------------------------------------------------------------
function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

// -------------------------------------------------------------
// 6. CROP MENU DRAWER
// -------------------------------------------------------------
function toggleCropMenu() {
    const menu = document.getElementById('cropDropdownList');
    if (menu) menu.classList.toggle('hidden');
}

function closeCropMenu() {
    const menu = document.getElementById('cropDropdownList');
    if (menu) menu.classList.add('hidden');
}

function renderCropMenu() {
    const list = document.getElementById('cropDropdownList');
    if (!list) return;
    list.innerHTML = '';

    const currentCropObj = CROPS_LIST.find(c => c.key === selectedCrop) || CROPS_LIST[0];
    const curName = (currentLang === 'hi') ? currentCropObj.nameHi : currentCropObj.nameEn;
    
    const displayLabel = document.getElementById('currentSelectedCropDisplay');
    if (displayLabel) {
        displayLabel.innerHTML = `<span>${currentCropObj.icon}</span> <span>${curName}</span>`;
    }

    CROPS_LIST.forEach(crop => {
        const name = (currentLang === 'hi') ? crop.nameHi : crop.nameEn;
        const count = (crop.key === 'all') ? MANDI_DATA.length : MANDI_DATA.filter(m => m.cropKey === crop.key).length;
        const isActive = (selectedCrop === crop.key);

        const btn = document.createElement('button');
        btn.className = `w-full flex items-center justify-between px-4 py-2.5 text-left text-xs font-bold border-b border-sand-100 cursor-pointer ${
            isActive ? 'bg-sand-100 text-sage-950 font-black border-l-4 border-sage-600' : 'hover:bg-sand-50 text-sage-900'
        }`;
        btn.innerHTML = `
            <span>${crop.icon} ${name}</span>
            <span class="text-[10px] bg-sand-200 text-sand-900 px-2 py-0.5 rounded-full font-bold">${count}</span>
        `;
        
        btn.onclick = () => {
            selectedCrop = crop.key;
            closeCropMenu();
            renderCropMenu();
            renderMandiCards();
        };
        list.appendChild(btn);
    });
}

// -------------------------------------------------------------
// 7. RENDER MANDI CARDS (With Guaranteed Fallback Image Loading)
// -------------------------------------------------------------
function renderMandiCards() {
    const t = DICT[currentLang];
    const isBuyer = (currentUser && currentUser.role === 'buyer');

    const searchInput = document.getElementById('searchInput');
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const stateFilter = document.getElementById('stateFilter') ? document.getElementById('stateFilter').value : 'all';
    const sortFilter = document.getElementById('sortFilter') ? document.getElementById('sortFilter').value : 'price_desc';

    // फ़िल्टर करें
    let filteredList = MANDI_DATA.filter(item => {
        const matchCrop = (selectedCrop === 'all') || (item.cropKey === selectedCrop);
        const matchState = (stateFilter === 'all') || (item.state === stateFilter);
        const matchSearch = !searchQuery || 
            item.mandiHindi.toLowerCase().includes(searchQuery) ||
            item.mandiEnglish.toLowerCase().includes(searchQuery) ||
            item.cropHindi.toLowerCase().includes(searchQuery) ||
            item.cropEnglish.toLowerCase().includes(searchQuery) ||
            item.district.toLowerCase().includes(searchQuery);

        return matchCrop && matchState && matchSearch;
    });

    // सॉर्ट करें
    if (sortFilter === 'price_desc') filteredList.sort((a, b) => b.modalPrice - a.modalPrice);
    else if (sortFilter === 'price_asc') filteredList.sort((a, b) => a.modalPrice - b.modalPrice);
    else if (sortFilter === 'distance_asc') filteredList.sort((a, b) => a.distanceKm - b.distanceKm);
    else if (sortFilter === 'rating_desc') filteredList.sort((a, b) => b.rating - a.rating);

    const countEl = document.getElementById('mandiCountText');
    if (countEl) countEl.innerText = `${filteredList.length} ${t.mandisCount}`;

    const grid = document.getElementById('mandiGrid');
    const emptyBox = document.getElementById('emptyStateBox');
    const topBanner = document.getElementById('topRecommendationBanner');
    if (!grid) return;

    if (filteredList.length === 0) {
        grid.innerHTML = '';
        if (emptyBox) emptyBox.classList.remove('hidden');
        if (topBanner) topBanner.classList.add('hidden');
        return;
    }

    if (emptyBox) emptyBox.classList.add('hidden');

    // Top Recommendation Banner with Guaranteed Local Fallback
    const bestDeal = [...filteredList].sort((a, b) => b.modalPrice - a.modalPrice)[0];
    if (bestDeal && filteredList.length > 1 && topBanner) {
        topBanner.classList.remove('hidden');
        const bMandi = (currentLang === 'hi') ? bestDeal.mandiHindi : bestDeal.mandiEnglish;
        const bCrop = (currentLang === 'hi') ? bestDeal.cropHindi : bestDeal.cropEnglish;
        const topImg = CROP_IMAGES[bestDeal.cropKey] || 'farmer_hero_bg.png';

        topBanner.innerHTML = `
            <div class="relative rounded-3xl p-5 text-white shadow-xl overflow-hidden border-2 border-amber-300/60" style="background-color: #1b2218; background-image: linear-gradient(to right, rgba(15, 20, 14, 0.94) 0%, rgba(35, 43, 31, 0.85) 60%, rgba(75, 90, 68, 0.65) 100%), url('${topImg}'), url('farmer_hero_bg.png'); background-size: cover; background-position: center;">
                <div class="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-amber-400/20 backdrop-blur-md text-amber-300 border border-amber-400/40 flex items-center justify-center text-2xl shadow">
                            ${isBuyer ? '🛒' : '👑'}
                        </div>
                        <div>
                            <div class="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                                <span>⭐</span> <span>${isBuyer ? t.topBadgeBuyer : t.topBadge}</span>
                            </div>
                            <div class="text-lg sm:text-xl font-black text-white drop-shadow">${bMandi} (${bestDeal.state}) • ${bCrop}</div>
                            <div class="text-xs text-sand-200 mt-0.5 flex items-center gap-2">
                                <span>${t.distLabel}: <strong>${bestDeal.distanceKm} KM</strong></span>
                                <span>•</span>
                                <span class="bg-amber-400/20 px-2 py-0.5 rounded text-amber-200 font-bold border border-amber-300/30">⭐ ${bestDeal.rating} (${bestDeal.qualityGrade})</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-3.5 self-end sm:self-center">
                        <div class="text-right">
                            <div class="text-xs text-sand-200 font-semibold">${t.modalPriceLabel}</div>
                            <div class="text-2xl sm:text-3xl font-black text-amber-300">₹${bestDeal.modalPrice.toLocaleString('en-IN')}<span class="text-xs font-normal text-white"> ${t.perQuintal}</span></div>
                        </div>
                        ${
                            isBuyer 
                            ? `<button onclick="openBuyModal(${bestDeal.id})" class="bg-amber-400 hover:bg-amber-300 text-sage-950 font-black px-4 py-2.5 rounded-xl text-xs transition cursor-pointer shadow-lg border border-amber-200">
                                ${t.buyBtn}
                               </button>`
                            : `<button onclick="openCalculator(${bestDeal.id})" class="bg-amber-400 hover:bg-amber-300 text-sage-950 font-black px-4 py-2.5 rounded-xl text-xs transition cursor-pointer shadow-lg border border-amber-200">
                                ${t.calcBtn}
                               </button>`
                        }
                    </div>
                </div>
            </div>
        `;
    } else if (topBanner) {
        topBanner.classList.add('hidden');
    }

    grid.innerHTML = '';
    const maxPrice = Math.max(...filteredList.map(m => m.modalPrice));

    // हर कार्ड को रेंडर करें
    filteredList.forEach(mandi => {
        const cropName = (currentLang === 'hi') ? mandi.cropHindi : mandi.cropEnglish;
        const mandiName = (currentLang === 'hi') ? mandi.mandiHindi : mandi.mandiEnglish;
        const isTop = (mandi.modalPrice === maxPrice);
        const cropImg = CROP_IMAGES[mandi.cropKey] || 'farmer_hero_bg.png';

        const card = document.createElement('div');
        card.className = `glass-card rounded-3xl overflow-hidden shadow-sm border border-sand-300 bg-white flex flex-col justify-between relative transition-all duration-300 hover:shadow-xl ${
            isTop ? 'best-deal-card' : ''
        }`;

        card.innerHTML = `
            <!-- 1. REAL CROP PHOTOGRAPHY BANNER WITH FAILSAFE ERROR HANDLER -->
            <div class="relative h-28 sm:h-32 w-full overflow-hidden bg-sage-950">
                <img src="${cropImg}" alt="${cropName}" onerror="this.onerror=null; this.src='farmer_hero_bg.png';" class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20"></div>
                
                <!-- Crop Badge & Delete Button -->
                <div class="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center z-10">
                    <span class="bg-black/60 backdrop-blur-md text-amber-200 text-[11px] font-extrabold px-2.5 py-1 rounded-xl border border-white/20 shadow">
                        🌾 ${cropName} (${mandi.variety})
                    </span>
                    ${
                        !isBuyer 
                        ? `<button onclick="deleteMandi(${mandi.id})" class="w-7 h-7 bg-black/60 backdrop-blur hover:bg-rose-600 text-white rounded-xl text-xs transition border border-white/20 flex items-center justify-center cursor-pointer shadow" title="हटाएं">
                            <i class="fa-solid fa-trash-can"></i>
                           </button>`
                        : ''
                    }
                </div>

                <!-- Mandi Name & Location over photo -->
                <div class="absolute bottom-2 left-3 right-3 text-white z-10">
                    <h4 class="text-base sm:text-lg font-black leading-tight drop-shadow-md text-white">${mandiName}</h4>
                    <div class="text-[11px] text-sand-200 font-semibold drop-shadow flex items-center gap-1.5 mt-0.5">
                        <span>📍 ${mandi.district}, ${mandi.state}</span>
                        <span>•</span>
                        <span>🛣️ ${mandi.distanceKm} KM</span>
                    </div>
                </div>

                ${isTop ? `<div class="absolute bottom-2 right-2.5 bg-amber-400 text-sage-950 text-[10px] font-black px-2 py-0.5 rounded-lg shadow border border-amber-200 uppercase z-10">⭐ TOP DEAL</div>` : ''}
            </div>

            <!-- 2. CARD BODY -->
            <div class="p-4 flex flex-col justify-between flex-grow">
                
                <!-- Grade Badge -->
                <div class="flex justify-between items-center bg-sand-50 border border-sand-200 rounded-xl px-2.5 py-1.5 mb-3 text-xs">
                    <span class="font-bold text-sand-900">⭐ ${mandi.rating} (${mandi.reviewCount} ${t.reviewsSuffix})</span>
                    <span class="bg-sage-100 text-sage-900 border border-sage-200 px-2 py-0.5 rounded-lg font-extrabold">${mandi.qualityGrade}</span>
                </div>

                <!-- Price Box -->
                <div class="bg-sand-50/90 border border-sand-200 rounded-2xl p-3 mb-3">
                    <div class="text-[11px] font-bold text-sand-600 uppercase tracking-wide">${t.modalPriceLabel}</div>
                    <div class="text-2xl font-black text-sage-800">₹${mandi.modalPrice.toLocaleString('en-IN')} <span class="text-xs font-normal text-sand-600">${t.perQuintal}</span></div>
                    <div class="text-xs text-sand-700 mt-1.5 flex justify-between border-t border-sand-200 pt-1.5">
                        <span>${t.rangeLabel}: <strong class="text-sage-950">₹${mandi.minPrice} - ₹${mandi.maxPrice}</strong></span>
                        <span>${t.arrivalLabel}: <strong class="text-sage-950">${mandi.arrivalQty}</strong></span>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div>
                    <div class="grid grid-cols-3 gap-2 pt-2 border-t border-sand-200">
                        ${
                            isBuyer
                            ? `<button onclick="openBuyModal(${mandi.id})" class="col-span-2 bg-sage-600 hover:bg-sage-700 text-white font-black py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm">
                                ${t.buyBtn}
                               </button>`
                            : `<button onclick="openCalculator(${mandi.id})" class="col-span-2 bg-sage-600 hover:bg-sage-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm">
                                ${t.calcBtn}
                               </button>`
                        }
                        <button onclick="openChart(${mandi.id})" class="bg-sand-100 hover:bg-sand-200 text-sage-900 font-bold py-2.5 px-2 rounded-xl text-xs flex items-center justify-center cursor-pointer border border-sand-300" title="7-Day Trend">
                            <i class="fa-solid fa-chart-line text-sage-700"></i>
                        </button>
                    </div>

                    <button onclick="openFeedbackModal(${mandi.id})" class="w-full mt-2 bg-sand-50 hover:bg-sand-100 text-sage-900 border border-sand-300 font-bold py-1.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                        <i class="fa-solid fa-comments text-sand-600"></i> <span>${t.feedbackBtn} (${mandi.reviewCount})</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// -------------------------------------------------------------
// 8. PROFIT CALCULATOR
// -------------------------------------------------------------
function openCalculator(mandiId) {
    activeMandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!activeMandi) return;

    const mName = (currentLang === 'hi') ? activeMandi.mandiHindi : activeMandi.mandiEnglish;
    const cName = (currentLang === 'hi') ? activeMandi.cropHindi : activeMandi.cropEnglish;

    document.getElementById('calcMandiTitle').innerText = `${cName} - ${mName}`;
    document.getElementById('calcMandiDist').innerText = (currentLang === 'hi') ? `दूरी: ${activeMandi.distanceKm} KM` : `Distance: ${activeMandi.distanceKm} KM`;
    document.getElementById('calcMandiRate').innerText = `₹${activeMandi.modalPrice} / Q`;

    updateProfit();
    openModal('calcModal');
}

function closeCalculator() {
    closeModal('calcModal');
}

function updateProfit() {
    if (!activeMandi) return;

    const qty = parseInt(document.getElementById('qtySlider').value);
    const vehicleRate = parseFloat(document.getElementById('vehicleSelect').value);
    document.getElementById('qtyValueDisplay').innerText = qty;

    const grossRevenue = qty * activeMandi.modalPrice;
    const roundTripDist = activeMandi.distanceKm * 2;
    const transportCost = Math.round(roundTripDist * vehicleRate);
    const netEarning = grossRevenue - transportCost;

    const localEarning = qty * (activeMandi.modalPrice - 220);
    const extraProfit = Math.max(0, netEarning - localEarning);

    document.getElementById('calcGrossText').innerText = `₹${grossRevenue.toLocaleString('en-IN')}`;
    document.getElementById('calcTransportText').innerText = `- ₹${transportCost.toLocaleString('en-IN')}`;
    document.getElementById('calcNetText').innerText = `₹${netEarning.toLocaleString('en-IN')}`;
    
    if (currentLang === 'hi') {
        document.getElementById('extraProfitMsg').innerText = `लोकल बिचौलिए के मुकाबले आपको ₹${extraProfit.toLocaleString('en-IN')} का अतिरिक्त शुद्ध फायदा होगा!`;
    } else {
        document.getElementById('extraProfitMsg').innerText = `You earn ₹${extraProfit.toLocaleString('en-IN')} extra in-hand profit compared to middlemen!`;
    }
}

// -------------------------------------------------------------
// 9. BUY MODAL
// -------------------------------------------------------------
function openBuyModal(mandiId) {
    activeMandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!activeMandi) return;

    const mName = (currentLang === 'hi') ? activeMandi.mandiHindi : activeMandi.mandiEnglish;
    const cName = (currentLang === 'hi') ? activeMandi.cropHindi : activeMandi.cropEnglish;

    document.getElementById('buyModalTitle').innerText = `${cName} - ${mName}`;
    document.getElementById('buyModalGrade').innerText = `${activeMandi.qualityGrade} • ⭐ ${activeMandi.rating}/5.0`;
    document.getElementById('buyModalRate').innerText = `₹${activeMandi.modalPrice} / Qtl`;

    if (currentUser) {
        document.getElementById('buyerOrderName').value = currentUser.name;
        document.getElementById('buyerOrderPhone').value = currentUser.phone;
        document.getElementById('buyerOrderAddress').value = currentUser.address;
    }

    document.getElementById('buyOrderForm').classList.remove('hidden');
    document.getElementById('buySuccessBox').classList.add('hidden');

    updateBuyTotal();
    openModal('buyModal');
}

function closeBuyModal() {
    closeModal('buyModal');
}

function updateBuyTotal() {
    if (!activeMandi) return;
    const qty = parseInt(document.getElementById('buyQtySlider').value);
    const deliveryRate = parseFloat(document.getElementById('buyDeliverySelect').value);
    document.getElementById('buyQtyDisplay').innerText = qty;

    const baseAmount = qty * activeMandi.modalPrice;
    const deliveryCost = Math.round(qty * deliveryRate);
    const discount = (qty >= 100) ? Math.round(baseAmount * 0.02) : 0;
    const total = baseAmount + deliveryCost - discount;

    document.getElementById('buyBaseText').innerText = `₹${baseAmount.toLocaleString('en-IN')}`;
    document.getElementById('buyDeliveryText').innerText = deliveryCost > 0 ? `+ ₹${deliveryCost.toLocaleString('en-IN')}` : '₹0';
    document.getElementById('buyDiscountText').innerText = discount > 0 ? `- ₹${discount.toLocaleString('en-IN')}` : '₹0';
    document.getElementById('buyTotalText').innerText = `₹${total.toLocaleString('en-IN')}`;
}

function handleConfirmBuyOrder(event) {
    event.preventDefault();
    const orderId = 'AS-ORD-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('orderIdDisplay').innerText = orderId;
    document.getElementById('buyOrderForm').classList.add('hidden');
    document.getElementById('buySuccessBox').classList.remove('hidden');
}

// -------------------------------------------------------------
// 10. AUTH & LOGIN SYSTEM
// -------------------------------------------------------------
function handleSendOTP(event) {
    event.preventDefault();
    const name = document.getElementById('loginName').value;
    const phone = document.getElementById('loginPhone').value;
    const address = document.getElementById('loginAddress').value;
    const state = document.getElementById('loginState').value;
    const role = document.getElementById('loginRole').value;

    currentUser = { name, phone, address, state, role };

    document.getElementById('demoOtpDisplay').innerText = "1234";
    document.getElementById('otpPhoneDisplay').innerText = `+91 ${phone}`;

    document.getElementById('loginStep1').classList.add('hidden');
    document.getElementById('loginStep2').classList.remove('hidden');
}

function handleVerifyOTP(event) {
    event.preventDefault();
    const otp = document.getElementById('otpInput').value;

    if (otp === "1234") {
        document.getElementById('loginStep2').classList.add('hidden');
        document.getElementById('loginSuccessBox').classList.remove('hidden');
        
        document.getElementById('loggedUserNameDisplay').innerText = currentUser.name;
        document.getElementById('loggedUserAddressDisplay').innerText = `${currentUser.address}, ${currentUser.state}`;
        document.getElementById('loggedUserRoleDisplay').innerText = (currentUser.role === 'buyer') ? '🛒 व्यापारी (Verified Buyer)' : '🌾 किसान (Verified Farmer)';

        updateNavbar();
        updateAllTexts();
        renderCropMenu();
        renderMandiCards();

        setTimeout(() => closeModal('loginModal'), 1400);
    } else {
        alert(currentLang === 'hi' ? "गलत OTP! कृपया 1234 डालें।" : "Invalid OTP! Please enter 1234.");
    }
}

function handleGuestLogin(role = 'farmer') {
    if (role === 'buyer') {
        currentUser = { name: "अग्रवाल ट्रेडर्स (व्यापारी)", phone: "9826012345", address: "Indore Mandi", state: "Madhya Pradesh", role: "buyer" };
    } else {
        currentUser = { name: "रमेश कुमार (किसान)", phone: "9876543210", address: "Sanwer, Indore", state: "Madhya Pradesh", role: "farmer" };
    }
    updateNavbar();
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
    closeModal('loginModal');
}

function handleLogout() {
    currentUser = null;
    updateNavbar();
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
    openModal('loginModal');
}

function updateNavbar() {
    const isBuyer = (currentUser && currentUser.role === 'buyer');
    const navContainer = document.getElementById('loginNavContainer');
    if (!navContainer) return;

    if (currentUser) {
        navContainer.innerHTML = `
            <div class="flex items-center gap-2 bg-sand-200 border border-sand-400 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm">
                <span>${isBuyer ? '🛒' : '🌾'}</span>
                <span>${currentUser.name}</span>
                <button onclick="handleLogout()" class="text-rose-600 hover:text-rose-800 ml-1 cursor-pointer" title="Logout">
                    <i class="fa-solid fa-right-from-bracket"></i>
                </button>
            </div>
        `;
    } else {
        navContainer.innerHTML = `
            <button onclick="openModal('loginModal')" class="bg-sand-100 hover:bg-sand-200 text-sand-900 border border-sand-400 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer">
                👤 ${DICT[currentLang].loginBtn}
            </button>
        `;
    }
}

// -------------------------------------------------------------
// 11. DELETE CROP
// -------------------------------------------------------------
function deleteMandi(mandiId) {
    const msg = (currentLang === 'hi') ? "क्या आप सच में इस फसल/मंडी को हटाना चाहते हैं?" : "Are you sure you want to delete this crop entry?";
    if (confirm(msg)) {
        MANDI_DATA = MANDI_DATA.filter(m => m.id !== mandiId);
        renderCropMenu();
        renderMandiCards();
    }
}

// -------------------------------------------------------------
// 12. ADD CROP
// -------------------------------------------------------------
function openAddCropModal() {
    document.getElementById('addCropForm').reset();
    document.getElementById('addCropSuccessAlert').classList.add('hidden');
    openModal('addCropModal');
}

function closeAddCropModal() {
    closeModal('addCropModal');
}

function handleAddCropSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('newCropName').value;
    const mandi = document.getElementById('newMandiName').value;
    const district = document.getElementById('newDistrict').value;
    const state = document.getElementById('newState').value;
    const price = parseInt(document.getElementById('newModalPrice').value);
    const grade = document.getElementById('newQualityGrade').value;

    const newEntry = {
        id: Date.now(),
        cropKey: name.toLowerCase().replace(/\s+/g, '_'),
        cropHindi: name,
        cropEnglish: name,
        variety: "Hybrid / Desi",
        qualityGrade: grade,
        rating: 4.8,
        reviewCount: 1,
        mandiHindi: mandi,
        mandiEnglish: mandi,
        district: district,
        state: state,
        distanceKm: 30,
        minPrice: price - 150,
        maxPrice: price + 200,
        modalPrice: price,
        trend: "up",
        trendDiff: "+₹50",
        arrivalQty: "1,200 Quintals",
        history: [price-100, price-50, price, price]
    };

    MANDI_DATA.unshift(newEntry);
    renderCropMenu();
    renderMandiCards();

    document.getElementById('addCropSuccessAlert').classList.remove('hidden');
    setTimeout(() => closeModal('addCropModal'), 1500);
}

// -------------------------------------------------------------
// 13. 7-DAY PRICE CHART & REVIEWS
// -------------------------------------------------------------
function openChart(mandiId) {
    const mandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!mandi) return;

    const mName = (currentLang === 'hi') ? mandi.mandiHindi : mandi.mandiEnglish;
    const cName = (currentLang === 'hi') ? mandi.cropHindi : mandi.cropEnglish;

    document.getElementById('chartTitleText').innerText = `${cName} - ${mName}`;
    document.getElementById('chartTodayRate').innerText = `Today: ₹${mandi.modalPrice}`;

    const container = document.getElementById('chartBarsContainer');
    container.innerHTML = '';
    const days = ['23 Aug', '24 Aug', '25 Aug', '26 Aug', '27 Aug', '28 Aug', '29 Aug (Today)'];

    mandi.history.forEach((price, idx) => {
        const pct = Math.round((price / 3500) * 100);
        const row = document.createElement('div');
        row.className = 'flex items-center gap-3 text-xs';
        row.innerHTML = `
            <span class="w-24 font-bold text-sage-900">${days[idx] || 'Day'}</span>
            <div class="flex-grow bg-sand-200 h-5 rounded-full overflow-hidden">
                <div class="bg-sage-600 h-full rounded-full" style="width: ${pct}%;"></div>
            </div>
            <span class="w-16 font-extrabold text-sage-800 text-right">₹${price}</span>
        `;
        container.appendChild(row);
    });

    openModal('chartModal');
}

function closeChart() {
    closeModal('chartModal');
}

function openFeedbackModal(mandiId) {
    activeMandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!activeMandi) return;

    const mName = (currentLang === 'hi') ? activeMandi.mandiHindi : activeMandi.mandiEnglish;
    const cName = (currentLang === 'hi') ? activeMandi.cropHindi : activeMandi.cropEnglish;

    document.getElementById('feedbackMandiName').innerText = `${mName} (${activeMandi.state})`;
    document.getElementById('feedbackCropBadge').innerText = (currentLang === 'hi') ? `फसल: ${cName}` : `Crop: ${cName}`;
    document.getElementById('feedbackGradeBadge').innerText = activeMandi.qualityGrade;
    document.getElementById('feedbackRatingValue').innerText = `⭐ ${activeMandi.rating} / 5.0`;

    renderReviews();
    openModal('feedbackModal');
}

function closeFeedbackModal() {
    closeModal('feedbackModal');
}

function renderReviews() {
    const container = document.getElementById('reviewsListContainer');
    container.innerHTML = '';
    const reviews = userReviews.filter(r => r.mandiId === activeMandi.id);

    if (reviews.length === 0) {
        container.innerHTML = `<p class="text-xs text-sand-500 py-3 text-center">${currentLang === 'hi' ? 'अभी कोई समीक्षा नहीं है।' : 'No reviews yet.'}</p>`;
        return;
    }

    reviews.forEach(r => {
        const box = document.createElement('div');
        box.className = 'bg-sand-50 border border-sand-200 rounded-xl p-2.5 text-xs';
        box.innerHTML = `
            <div class="flex justify-between font-bold text-sage-900">
                <span>${r.author}</span>
                <span class="text-sand-600">${'⭐'.repeat(r.rating)}</span>
            </div>
            <p class="text-sand-800 mt-1">${r.comment}</p>
        `;
        container.appendChild(box);
    });
}

function submitFeedback(event) {
    event.preventDefault();
    const name = document.getElementById('reviewerName').value;
    const comment = document.getElementById('reviewerComment').value;
    const rating = parseInt(document.getElementById('reviewerRating').value);

    userReviews.unshift({
        id: Date.now(),
        mandiId: activeMandi.id,
        author: name,
        rating: rating,
        comment: comment,
        date: "Today"
    });

    activeMandi.reviewCount += 1;
    renderReviews();
    renderMandiCards();

    document.getElementById('feedbackAlertBox').classList.remove('hidden');
    document.getElementById('reviewForm').reset();
    setTimeout(() => document.getElementById('feedbackAlertBox').classList.add('hidden'), 3000);
}

// User Guide Modal Functions
function openHowToUseModal() { openModal('howToUseModal'); }
function closeHowToUseModal() { closeModal('howToUseModal'); }
