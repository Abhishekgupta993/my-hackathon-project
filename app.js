// ==============================================================================
// 🌾 AnnapurnaSetu (अन्नपूर्णा सेतु) - Complete Bilingual Controller (app.js)
// Live Weather & Daily Agri-Advisory + Sowing & Fertilization Calendar + KYC PIN
// ==============================================================================


// ==============================================================
// 🛡️ LIFETIME DATA PROTECTION & AUTO-PERSISTENCE ENGINE
// ==============================================================

// 1. Auto-Save Master Backup across localStorage
function saveMasterBackup() {
    try {
        const masterBackup = {
            version: '2026.1.0',
            timestamp: new Date().toISOString(),
            currentUser: currentUser,
            mandiData: MANDI_DATA,
            farmerOrders: getFarmerOrders(),
            aiChatHistory: aiChatHistory,
            aiChatLang: typeof getEffectiveAiLang === 'function' ? getEffectiveAiLang() : 'hi',
            currentLang: currentLang,
            userReviews: userReviews,
            aiProvider: localStorage.getItem('annapurna_ai_provider') || 'antigravity',
            aiKey: localStorage.getItem('annapurna_openai_key') || '',
            aiModel: localStorage.getItem('annapurna_openai_model') || ''
        };

        const jsonStr = JSON.stringify(masterBackup);
        localStorage.setItem('annapurna_master_backup', jsonStr);

        // Also ensure individual storage keys are kept fresh
        if (currentUser) localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
        localStorage.setItem('annapurna_mandi_data', JSON.stringify(MANDI_DATA));
        localStorage.setItem('annapurna_orders', JSON.stringify(getFarmerOrders()));
        localStorage.setItem('annapurna_ai_chat_history', JSON.stringify(aiChatHistory));
        
        return true;
    } catch (e) {
        console.error("Error saving master backup:", e);
        return false;
    }
}

// 2. Restore Master Backup on Load if needed
function restoreMasterBackup() {
    try {
        const backupJson = localStorage.getItem('annapurna_master_backup');
        if (!backupJson) return false;

        const backup = JSON.parse(backupJson);
        if (backup) {
            if (backup.currentUser && !currentUser) {
                currentUser = backup.currentUser;
                localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
            }
            if (backup.mandiData && Array.isArray(backup.mandiData) && backup.mandiData.length > 0) {
                MANDI_DATA = backup.mandiData;
            }
            if (backup.farmerOrders && Array.isArray(backup.farmerOrders)) {
                localStorage.setItem('annapurna_orders', JSON.stringify(backup.farmerOrders));
            }
            if (backup.aiChatHistory && Array.isArray(backup.aiChatHistory) && backup.aiChatHistory.length > 0) {
                aiChatHistory = backup.aiChatHistory;
            }
            if (backup.aiChatLang) {
                aiChatLang = backup.aiChatLang;
                localStorage.setItem('annapurna_ai_chat_lang', backup.aiChatLang);
            }
            return true;
        }
    } catch (e) {
        console.error("Error restoring master backup:", e);
    }
    return false;
}

// 3. 1-Click Export User Data Backup to JSON File
function exportUserDataBackup() {
    saveMasterBackup();
    const backupJson = localStorage.getItem('annapurna_master_backup') || JSON.stringify({
        currentUser: currentUser,
        mandiData: MANDI_DATA,
        orders: getFarmerOrders(),
        timestamp: new Date().toISOString()
    });

    const userName = currentUser ? (currentUser.name || 'User').replace(/[^a-zA-Z0-9]/g, '_') : 'Kisan';
    const filename = `annapurna_backup_${userName}_${new Date().toISOString().slice(0,10)}.json`;

    const blob = new Blob([backupJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Show alert
    const alertBox = document.getElementById('backupActionAlert');
    const alertMsg = document.getElementById('backupActionAlertMsg');
    if (alertBox && alertMsg) {
        alertMsg.innerText = `✅ बैकअप फ़ाइल '${filename}' आपके फ़ोन/कंप्यूटर में डाउनलोड हो गई है!`;
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('hidden'), 4500);
    }

    if (typeof addNotification === 'function') {
        addNotification(`💾 आपका सम्पूर्ण डेटा फ़ाइल '${filename}' में सुरक्षित डाउनलोड हो गया है।`, 'info');
    }
}

// 4. 1-Click Import & Restore User Data Backup from JSON File
function importUserDataBackup(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backup = JSON.parse(e.target.result);
            if (!backup) throw new Error("Invalid backup JSON format");

            if (backup.currentUser) {
                currentUser = backup.currentUser;
                localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
            }
            if (backup.mandiData && Array.isArray(backup.mandiData)) {
                MANDI_DATA = backup.mandiData;
                localStorage.setItem('annapurna_mandi_data', JSON.stringify(MANDI_DATA));
            }
            if (backup.farmerOrders && Array.isArray(backup.farmerOrders)) {
                localStorage.setItem('annapurna_orders', JSON.stringify(backup.farmerOrders));
            }
            if (backup.aiChatHistory && Array.isArray(backup.aiChatHistory)) {
                aiChatHistory = backup.aiChatHistory;
                localStorage.setItem('annapurna_ai_chat_history', JSON.stringify(aiChatHistory));
            }
            if (backup.aiChatLang) {
                aiChatLang = backup.aiChatLang;
                localStorage.setItem('annapurna_ai_chat_lang', backup.aiChatLang);
            }

            saveMasterBackup();

            // Refresh UI
            if (typeof updateNavbar === 'function') updateNavbar();
            if (typeof renderMandiCards === 'function') renderMandiCards();
            if (typeof renderCropMenu === 'function') renderCropMenu();
            if (typeof renderAiChat === 'function') renderAiChat();

            const alertBox = document.getElementById('backupActionAlert');
            const alertMsg = document.getElementById('backupActionAlertMsg');
            if (alertBox && alertMsg) {
                alertMsg.innerText = `🎉 डेटा सफलतापूर्वक रीस्टोर हो गया! आपकी सभी फसलें, PIN, बैंक खाता व आर्डर सुरक्षित वापस आ गए हैं।`;
                alertBox.classList.remove('hidden');
                setTimeout(() => alertBox.classList.add('hidden'), 5000);
            }

            if (typeof addNotification === 'function') {
                addNotification(`🎉 बैकअप फ़ाइल से 100% डेटा (प्रोफाइल, PIN, फसलें, आर्डर) सफलतापूर्वक रीस्टोर हो गया!`, 'info');
            }

            alert("🎉 डेटा रीस्टोर सफल! आपका सम्पूर्ण प्रोफाइल, 4-डिजिट PIN, फसलें और आर्डर इतिहास सफलतापूर्वक वापस आ गया है।");
        } catch (err) {
            alert("❌ माफ़ करें, यह बैकअप फ़ाइल सही नहीं है या करप्ट है। कृपया सही Annapurna JSON फ़ाइल चुनें।");
        }
    };
    reader.readAsText(file);
}

// Auto-Save on page unload
window.addEventListener('beforeunload', function() {
    saveMasterBackup();
});


// -------------------------------------------------------------
// 1. GLOBAL STATE & CROP IMAGES
// -------------------------------------------------------------
let aiChatLang = localStorage.getItem('annapurna_ai_chat_lang') || 'hi'; // AI Chatbot dynamic language
let currentLang = 'hi';           // 'hi' = Hindi, 'en' = English
let selectedCrop = 'all';         // 'all', 'wheat', 'mustard', etc.
let currentUser = null;           // { name, phone, address, state, role: 'farmer' | 'buyer', pin, accountNo, ifsc, bankName, upiId, aadhaarNo, isAadhaarVerified }
let tempRegistrationUser = null;  // Temporary store during OTP verification
let activeMandi = null;           // Current selected mandi object
let userReviews = [...INITIAL_REVIEWS];
let currentGeneratedOtp = "1234"; // Dynamic random OTP store

// Current Active Weather State
let currentWeatherState = "Madhya Pradesh";
let currentWeatherData = {
    city: "इंदौर (Indore)",
    temp: 28,
    humidity: 72,
    condition: "Partly Cloudy",
    conditionHi: "⛅ आंशिक बादल",
    icon: "⛅",
    rainProb: 25,
    wind: 14,
    alertHi: "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।",
    alertEn: "Favorable weather for sowing and light irrigation. Top dress Urea during morning/evening hours."
};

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
    gram: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=600&q=70',       // Chana / Pulses
    default: 'farmer_hero_bg.png'                                                                                  // Local Fallback
};

// -------------------------------------------------------------
// Supported Indian Regional Languages
const SUPPORTED_LANGUAGES = [
    { code: 'hi', name: 'हिन्दी', englishName: 'Hindi', flag: '🇮🇳', region: 'उत्तर व मध्य भारत (North & Central)' },
    { code: 'en', name: 'English', englishName: 'English', flag: '🇬🇧', region: 'All India / Global' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', flag: '🌾', region: 'ਪੰਜਾਬ, ਹਰਿਆਣਾ (Punjab & Haryana)' },
    { code: 'mr', name: 'मराठी', englishName: 'Marathi', flag: '🌾', region: 'महाराष्ट्र (Maharashtra)' },
    { code: 'gu', name: 'ગુજરાતી', englishName: 'Gujarati', flag: '🌾', region: 'ગુજરાત (Gujarat)' },
    { code: 'bn', name: 'বাংলা', englishName: 'Bengali', flag: '🌾', region: 'পশ্চিমবঙ্গ (West Bengal)' },
    { code: 'te', name: 'తెలుగు', englishName: 'Telugu', flag: '🌾', region: 'ఆంధ్రప్రదేశ్, తెలంగాణ (Andhra & Telangana)' },
    { code: 'ta', name: 'தமிழ்', englishName: 'Tamil', flag: '🌾', region: 'தமிழ்நாடு (Tamil Nadu)' },
    { code: 'kn', name: 'ಕನ್ನಡ', englishName: 'Kannada', flag: '🌾', region: 'ಕರ್ನಾಟಕ (Karnataka)' }
];

// -------------------------------------------------------------
// 2. COMPLETE MULTILINGUAL DICTIONARY (9 भारतीय भाषाएं)
// -------------------------------------------------------------
const DICT = {
    "hi": {
        "cropPhotoLabel": "फसल फोटो सत्यापन",
        "viewPhotoBtn": "देखें",
        "liveCameraBtn": "लाइव कैमरा",
        "changeFileBtn": "बदलें",
        "fileBtn": "अपलोड",
        "verifiedLotLabel": "✅ सत्यापित",
        "voiceInfoBtn": "🔊 जानकारी सुनें",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 सूचनाएं",
        "notifEmpty": "कोई नई सूचना नहीं",
        "notifCropAdded": "नई फसल जोड़ी गई",
        "notifVoicePlaying": "फसल जानकारी सुनाई जा रही है",
        "notifClearAll": "सभी हटाएं",
        "tickerText": "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)",
        "tickerReviews": "सत्यापित समीक्षाएं",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% कमीशन",
        "brandTitle": "अन्नपूर्णा सेतु",
        "brandTagline": "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु",
        "langBtn": "🌐 भाषा / Language ▾",
        "loginLangBtn": "🌐 भाषा चुनें",
        "aboutUsNavBtn": "ℹ️ अबाउट",
        "howToUseBtn": "📖 गाइड",
        "loginBtn": "लॉगिन",
        "addCropBtn": "➕ नई फसल",
        "addCropMobile": "फसल जोड़ें",
        "cropMenuBadge": "फसल मेन्यू",
        "allCropsLabel": "सभी फसलें",
        "aboutUsModalTitle": "अन्नपूर्णा सेतु — हमारे बारे में",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "फसल व खाद सलाह ➔",
        "weatherModalTitle": "मौसम पूर्वानुमान व फसल-खाद सलाहकार",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "फसल लागत, समय व बजट कैलकुलेटर",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "फसल चुनें (Select Crop):",
        "budgetAreaLabel": "कुल खेती का रकबा (Farm Area):",
        "budgetDurationSub": "कुल समय (Duration)",
        "budgetTotalCostSub": "आवश्यक बजट / कुल खर्च",
        "budgetGrossYieldSuffix": "क्विंटल कुल पैदावार",
        "budgetRoiPrefix": "शुद्ध मुनाफा",
        "budgetTableTitle": "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):",
        "budgetTimelineTitle": "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):",
        "budgetTipHeader": "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):",
        "heroTagFarmer": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
        "heroTitleFarmer": "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!",
        "heroDescFarmer": "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।",
        "heroTagBuyer": "🛒 थोक खरीद • सत्यापित A-Grade गुणवत्ता • सीधी डिलीवरी",
        "heroTitleBuyer": "थोक फसल खरीदारी पोर्टल - मंडियों से सीधे सर्वोत्तम भाव में खरीदें!",
        "heroDescBuyer": "व्यापारी व खरीदार मंडियों से सीधे उच्च गुणवत्ता वाली प्रमाणित फसलें थोक में खरीदें और वेयरहाउस डिलीवरी पाएं।",
        "m1Farmer": "लाइव मंडियां",
        "m1Buyer": "सत्यापित मंडियां",
        "m2": "प्रमुख फसलें",
        "m3": "औसत गुणवत्ता",
        "m4Farmer": "मौसम व बजट",
        "m4Buyer": "0% ब्रोकरेज",
        "searchPlaceholder": "मंडी, जिला या फसल खोजें...",
        "allStates": "सभी राज्य (All States)",
        "sort1": "सबसे अधिक भाव (Highest Price)",
        "sort2": "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)",
        "sort3": "सबसे नजदीक (Nearest Distance)",
        "sort4": "कम भाव पहले (Lowest Price)",
        "secTitleFarmer": "उपलब्ध मंडियों की तुलना:",
        "secTitleBuyer": "थोक खरीद के लिए उपलब्ध स्टॉक:",
        "mandisCount": "मंडियां मिलीं",
        "topBadge": "🏆 आज का सबसे उच्चतम भाव",
        "topBadgeBuyer": "💎 सबसे लोकप्रिय उच्च क्वालिटी स्टॉक",
        "modalPriceLabel": "आज का मॉडल भाव",
        "perQuintal": "/ क्विंटल",
        "rangeLabel": "सीमा",
        "arrivalLabel": "आवक",
        "distLabel": "दूरी",
        "reviewsSuffix": "समीक्षाएं",
        "calcBtn": "🧮 मुनाफा निकालें",
        "buyBtn": "🛒 अभी खरीदें",
        "feedbackBtn": "गुणवत्ता व समीक्षाएं",
        "agriMenuBtnTitle": "कृषि सेवाएं मेन्यू",
        "loginHeaderTitle": "किसान व खरीदार लॉगिन",
        "loginHeaderSub": "4-अंकों का PIN लॉगिन व OTP सुरक्षा",
        "quickPinLabel": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
        "quickPinBtn": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
        "loginWelcomeTitle": "अन्नपूर्णा सेतु में स्वागत है!",
        "loginWelcomeDesc": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
        "loginRoleLabel": "आप कौन हैं (Select Role): *",
        "loginRoleFarmer": "🌾 मैं किसान हूँ (Farmer)",
        "loginRoleBuyer": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
        "loginNameLabel": "पूरा नाम (Full Name): *",
        "loginPhoneLabel": "मोबाइल नंबर (Mobile Number): *",
        "loginStateLabel": "राज्य (State): * (अनिवार्य)",
        "loginAddressLabel": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
        "loginPinCreateLabel": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
        "loginSendOtpBtn": "📲 OTP भेजें व पिन सेट करें",
        "loginFarmerDemoBtn": "🌾 किसान डेमो (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 व्यापारी डेमो (PIN: 2222)",
        "loginOtpTitle": "नया OTP कोड:",
        "loginOtpSub": "स्क्रीन पर दिया कोड डालें",
        "loginOtpSentTo": "OTP इस नंबर पर भेजा गया है:",
        "loginOtpInputLabel": "4-अंकों का OTP दर्ज करें:",
        "loginChangeBtn": "↺ बदलें",
        "loginVerifyBtn": "सत्यापित करें व पिन सेव करें",
        "loginBackBtn": "वापस जाएं",
        "profileModalTitle": "प्रोफाइल, बैंक खाता व आधार KYC",
        "profileModalSub": "खाता संख्या, IFSC, UPI व आधार सत्यापन",
        "profSec1Title": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
        "profSec2Title": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
        "profSec3Title": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ आधार सत्यापित करें",
        "saveProfBtnText": "💾 प्रोफाइल व बैंक विवरण सेव करें",
        "kycVerifiedText": "✅ आधार सत्यापित (KYC Verified)",
        "kycPendingText": "⚠️ आधार सत्यापन लंबित (KYC Pending)",
        "savedUserRoleFarmer": "🌾 पंजीकृत किसान",
        "savedUserRoleBuyer": "🛒 पंजीकृत व्यापारी",
        "loginSwitchUserText": "बदलें (Switch)",
        "loginCreateNewPinText": "➕ नया खाता / नया पिन बनाएं",
        "loginForgotPinText": "पिन भूल गए? (Reset via OTP)",
        "loginJudgeDemoLabel": "जज डेमो के लिए डायरेक्ट लॉगिन:",
        "quickPinFarmerDemoText": "🌾 किसान डेमो (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 व्यापारी डेमो (PIN: 2222)",
        "loginFarmerDemoText": "🌾 किसान डेमो",
        "loginBuyerDemoText": "🛒 व्यापारी डेमो",
        "loginFooterSecureText": "100% सुरक्षित अन्नपूर्णा सेतु",
        "loginFooterModeText": "पिन / OTP लॉगिन",
        "loginChangeNumberText": "↺ बदलें",
        "loginVerifyOtpText": "सत्यापित करें व पिन सेव करें",
        "loginSuccessTitle": "लॉगिन व पिन सेटअप सफल रहा!",
        "loginSuccessHint": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
        "calcModalTitle": "मुनाफा व परिवहन कैलकुलेटर",
        "calcMandiLabel": "मंडी:",
        "calcRateLabel": "भाव",
        "calcCropQtyLabel": "फसल मात्रा:",
        "calcTransportLabel": "परिवहन साधन:",
        "calcGrossLabel": "कुल बिक्री:",
        "calcFreightLabel": "अनुमानित भाड़ा:",
        "calcNetEarnLabel": "शुद्ध इन-हैंड कमाई:",
        "calcCloseBtnText": "वापस जाएं",
        "chartModalTitle": "7 दिनों का भाव इतिहास",
        "chartCloseBtnText": "वापस जाएं",
        "feedbackModalTitle": "फसल गुणवत्ता समीक्षाएं व रेटिंग",
        "feedbackReviewsHeader": "समीक्षाएं (Reviews):",
        "feedbackGiveHeader": "फीडबैक दें:",
        "feedbackSubmitBtnText": "सबमिट करें",
        "feedbackCloseBtnText": "वापस जाएं",
        "cropPhotoModalTitle": "असली फसल फोटो प्रमाणीकरण",
        "cropPhotoDoneBtnText": "ठीक है (Done)",
        "liveCameraModalTitle": "लाइव कैमरा से फसल फोटो लें",
        "liveCameraSwitchBtnText": "कैमरा बदलें",
        "liveCameraCaptureBtnText": "📸 फोटो खींचें (Capture)",
        "liveCameraRetakeBtnText": "↺ दोबारा लें",
        "liveCameraSaveBtnText": "✓ यह फोटो सेव करें (Save)",
        "weatherDoneBtnText": "समझ गए (Done)",
        "budgetDoneBtnText": "समझ गए (Done)",
        "aboutUsDoneBtnText": "समझ गए (Done)",
        "navMandisLabel": "मंडियां",
        "navCropsLabel": "प्रमुख फसलें",
        "agriToolsMenuHeader": "किसान कृषि टूल्स मेन्यू",
        "agriMenuWeatherTitle": "लाइव मौसम व फसल सलाह",
        "agriMenuWeatherSub": "12-महीने बुवाई व खाद पंचांग",
        "agriMenuBudgetTitle": "फसल बजट व लागत चार्ट",
        "agriMenuBudgetSub": "खर्च, समय अवधि व शुद्ध मुनाफा",
        "agriMenuCameraTitle": "लाइव कैमरा फसल स्नैप",
        "agriMenuCameraSub": "सीधे कैमरे से फोटो लें व सत्यापित करें",
        "agriMenuOrdersTitle": "प्राप्त आर्डर व स्वीकृति",
        "agriMenuOrdersSub": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
        "demoFarmerName": "रमेश कुमार (किसान)",
        "demoBuyerName": "अग्रवाल ट्रेडर्स (व्यापारी)",
        "aiFloatingBtnTitle": "अन्नपूर्णा AI साथी",
        "aiFloatingBtnSub": "बातचीत व कृषि सलाह",
        "aiChatbotTitle": "अन्नपूर्णा AI साथी (किसान AI मित्र)",
        "aiChatbotSub": "ChatGPT व स्मार्ट कृषि ज्ञानकोष",
        "aiOnlineBadge": "लाइव",
        "aiInputPlaceholder": "अपना सवाल पूछें या बोलें... (खाद, भाव, आर्डर)",
        "aiQuickPrompt1": "🌾 सबसे अच्छा गेहूं भाव?",
        "aiQuickPrompt2": "🧪 सरसों खाद चार्ट?",
        "aiQuickPrompt3": "💳 आर्डर व पेमेंट?",
        "aiQuickPrompt4": "💸 किसान DBT निकासी?",
        "aiTypingText": "अन्नपूर्णा साथी विचार कर रहा है..."
    },
    "en": {
        "cropPhotoLabel": "Crop Photo Verification",
        "viewPhotoBtn": "View",
        "liveCameraBtn": "Live Camera",
        "changeFileBtn": "Change",
        "fileBtn": "Upload",
        "verifiedLotLabel": "✅ Verified",
        "voiceInfoBtn": "🔊 Listen Info",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 Notifications",
        "notifEmpty": "No new notifications",
        "notifCropAdded": "New crop added",
        "notifVoicePlaying": "Playing crop information",
        "notifClearAll": "Clear All",
        "tickerText": "Live Mandi Rates & Crop Quality Feed is Updated (Live Feed)",
        "tickerReviews": "Verified Reviews",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% Commission",
        "brandTitle": "AnnapurnaSetu",
        "brandTagline": "Bridging Farmers to the Fair Price They Deserve",
        "langBtn": "🌐 Language / भाषा ▾",
        "loginLangBtn": "🌐 Select Language",
        "aboutUsNavBtn": "ℹ️ About",
        "howToUseBtn": "📖 Guide",
        "loginBtn": "Login",
        "addCropBtn": "➕ Add Crop",
        "addCropMobile": "Add Crop",
        "cropMenuBadge": "Crop Menu",
        "allCropsLabel": "All Crops",
        "aboutUsModalTitle": "About Us — AnnapurnaSetu",
        "aboutUsModalSub": "India's Direct Agri-Trading & Price Intelligence Platform",
        "weatherNavDesc": "Crop & Fertilizer Advisory ➔",
        "weatherModalTitle": "Live Weather & Agri-Advisory",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "Crop Cultivation Budget & ROI Calculator",
        "budgetModalHeaderSub": "Itemized Expenses, Duration, Yield & Net Profit Estimator",
        "budgetCropSelectLabel": "Select Crop:",
        "budgetAreaLabel": "Farm Land Area:",
        "budgetDurationSub": "Total Duration",
        "budgetTotalCostSub": "Total Required Budget",
        "budgetGrossYieldSuffix": "Quintals Total Yield",
        "budgetRoiPrefix": "Net Profit",
        "budgetTableTitle": "Itemized Cost Breakdown (Per Acre & Total):",
        "budgetTimelineTitle": "Phase-wise Cash Flow Requirement:",
        "budgetTipHeader": "Expert Tips for Cost-Cutting & Maximizing ROI:",
        "heroTagFarmer": "Fair Price • Crop Quality • Maximum Profit",
        "heroTitleFarmer": "Compare Mandi Rates & Quality - Fair Rates, Trusted Buyers!",
        "heroDescFarmer": "Farmers discover true market rates while buyers get authentic A-Grade quality ratings and reviews.",
        "heroTagBuyer": "🛒 Wholesale Sourcing • Verified A-Grade Quality • Direct Delivery",
        "heroTitleBuyer": "Wholesale Agri-Procurement Portal - Buy Direct from Mandis at Best Rates!",
        "heroDescBuyer": "Traders and bulk buyers procure certified high-quality crops directly from mandis with doorstep delivery.",
        "m1Farmer": "Live Mandis",
        "m1Buyer": "Verified Mandis",
        "m2": "Major Crops",
        "m3": "Avg Quality",
        "m4Farmer": "Weather & Budget",
        "m4Buyer": "0% Brokerage",
        "searchPlaceholder": "Search mandi, district or crop...",
        "allStates": "All States",
        "sort1": "Highest Price First",
        "sort2": "⭐ Highest Food Quality First",
        "sort3": "Nearest Distance First",
        "sort4": "Lowest Price First",
        "secTitleFarmer": "Available Mandi Rates:",
        "secTitleBuyer": "Live Crop Inventory for Buyers:",
        "mandisCount": "Mandis Found",
        "topBadge": "🏆 Highest Price Recommendation",
        "topBadgeBuyer": "💎 Top Quality Verified Stock",
        "modalPriceLabel": "Today's Modal Rate",
        "perQuintal": "/ Quintal",
        "rangeLabel": "Range",
        "arrivalLabel": "Arrival",
        "distLabel": "Distance",
        "reviewsSuffix": "reviews",
        "calcBtn": "🧮 Profit Calculator",
        "buyBtn": "🛒 Buy Now",
        "feedbackBtn": "Quality & Reviews",
        "agriMenuBtnTitle": "Agri Services Menu",
        "loginHeaderTitle": "Farmer & Buyer Login",
        "loginHeaderSub": "4-Digit PIN Quick Login & OTP Security",
        "quickPinLabel": "Enter your 4-digit Security PIN:",
        "quickPinBtn": "⚡ Quick Login with PIN",
        "loginWelcomeTitle": "Welcome to AnnapurnaSetu!",
        "loginWelcomeDesc": "Setup your profile & 4-digit login PIN:",
        "loginRoleLabel": "Who are you (Select Role): *",
        "loginRoleFarmer": "🌾 I am a Farmer (Sell & Compare)",
        "loginRoleBuyer": "🛒 I am a Buyer (Wholesale Purchase)",
        "loginNameLabel": "Full Name / Business: *",
        "loginPhoneLabel": "Mobile Number: *",
        "loginStateLabel": "State: * (Mandatory)",
        "loginAddressLabel": "Full Address / Village / Warehouse: * (Mandatory)",
        "loginPinCreateLabel": "🔑 Create 4-Digit Login PIN: *",
        "loginSendOtpBtn": "📲 Send OTP & Save PIN",
        "loginFarmerDemoBtn": "🌾 Farmer Demo (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 Buyer Demo (PIN: 2222)",
        "loginOtpTitle": "New OTP Code:",
        "loginOtpSub": "Enter code shown above",
        "loginOtpSentTo": "OTP has been sent to:",
        "loginOtpInputLabel": "Enter 4-Digit OTP:",
        "loginChangeBtn": "↺ Change",
        "loginVerifyBtn": "Verify & Save PIN",
        "loginBackBtn": "Back",
        "profileModalTitle": "Profile, Banking & Aadhaar KYC",
        "profileModalSub": "Account No, IFSC, UPI & Aadhaar Verification",
        "profSec1Title": "1. Personal & Login Details",
        "profSec2Title": "2. Banking & DBT Payment Details",
        "profSec3Title": "3. Aadhaar Verification & KYC",
        "verifyAadhaarBtnText": "🛡️ Verify Aadhaar",
        "saveProfBtnText": "💾 Save Profile & Bank Details",
        "kycVerifiedText": "✅ KYC Verified",
        "kycPendingText": "⚠️ KYC Pending",
        "savedUserRoleFarmer": "🌾 Verified Farmer",
        "savedUserRoleBuyer": "🛒 Verified Buyer",
        "loginSwitchUserText": "Switch User",
        "loginCreateNewPinText": "➕ Create New Account / PIN",
        "loginForgotPinText": "Forgot PIN? (Reset via OTP)",
        "loginJudgeDemoLabel": "Direct Login for Judge Demo:",
        "quickPinFarmerDemoText": "🌾 Farmer Demo (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 Buyer Demo (PIN: 2222)",
        "loginFarmerDemoText": "🌾 Farmer Demo",
        "loginBuyerDemoText": "🛒 Buyer Demo",
        "loginFooterSecureText": "100% Secure AnnapurnaSetu",
        "loginFooterModeText": "PIN / OTP Login",
        "loginChangeNumberText": "↺ Change",
        "loginVerifyOtpText": "Verify OTP & Save PIN",
        "loginSuccessTitle": "Login & PIN Setup Successful!",
        "loginSuccessHint": "✨ Next time you can login instantly with your 4-digit PIN!",
        "calcModalTitle": "Net Profit & Transport Calculator",
        "calcMandiLabel": "Mandi:",
        "calcRateLabel": "Price",
        "calcCropQtyLabel": "Crop Quantity:",
        "calcTransportLabel": "Transport Vehicle:",
        "calcGrossLabel": "Total Revenue:",
        "calcFreightLabel": "Estimated Freight:",
        "calcNetEarnLabel": "Net In-Hand Earnings:",
        "calcCloseBtnText": "Go Back",
        "chartModalTitle": "7-Day Price History Trend",
        "chartCloseBtnText": "Go Back",
        "feedbackModalTitle": "Crop Quality Reviews & Rating",
        "feedbackReviewsHeader": "Verified Reviews:",
        "feedbackGiveHeader": "Submit Feedback:",
        "feedbackSubmitBtnText": "Submit Review",
        "feedbackCloseBtnText": "Go Back",
        "cropPhotoModalTitle": "Original Crop Photo Verification",
        "cropPhotoDoneBtnText": "Done",
        "liveCameraModalTitle": "Capture Live Crop Photo",
        "liveCameraSwitchBtnText": "Switch Camera",
        "liveCameraCaptureBtnText": "📸 Capture Photo",
        "liveCameraRetakeBtnText": "↺ Retake",
        "liveCameraSaveBtnText": "✓ Save Photo",
        "weatherDoneBtnText": "Got it (Done)",
        "budgetDoneBtnText": "Got it (Done)",
        "aboutUsDoneBtnText": "Got it (Done)",
        "navMandisLabel": "Mandis",
        "navCropsLabel": "Major Crops",
        "agriToolsMenuHeader": "Farmer Agri Tools Menu",
        "agriMenuWeatherTitle": "Live Weather & Advisory",
        "agriMenuWeatherSub": "12-Month Sowing & Fertilizer Almanac",
        "agriMenuBudgetTitle": "Crop Budget & Cost Chart",
        "agriMenuBudgetSub": "Cost, Duration & Net Profit",
        "agriMenuCameraTitle": "Live Camera Crop Snap",
        "agriMenuCameraSub": "Snap & verify directly from live camera",
        "agriMenuOrdersTitle": "Received Orders & Acceptance",
        "agriMenuOrdersSub": "Accept buyer orders & view payouts",
        "demoFarmerName": "Ramesh Kumar (Farmer)",
        "demoBuyerName": "Agrawal Traders (Buyer)",
        "aiFloatingBtnTitle": "Annapurna AI Friend",
        "aiFloatingBtnSub": "Chat & Agri Advice",
        "aiChatbotTitle": "Annapurna AI Friend (Kisan Advisor)",
        "aiChatbotSub": "ChatGPT & Smart Agri Knowledge Engine",
        "aiOnlineBadge": "Live",
        "aiInputPlaceholder": "Ask anything or speak... (Rates, fertilizer, order)",
        "aiQuickPrompt1": "🌾 Best Wheat Rate?",
        "aiQuickPrompt2": "🧪 Mustard Fertilizer Chart?",
        "aiQuickPrompt3": "💳 Order & Payment?",
        "aiQuickPrompt4": "💸 Farmer DBT Payout?",
        "aiTypingText": "Annapurna Assistant is thinking..."
    },
    "pa": {
        "cropPhotoLabel": "ਫ਼ਸਲ ਫੋਟੋ ਤਸਦੀਕ",
        "viewPhotoBtn": "ਦੇਖੋ",
        "liveCameraBtn": "ਲਾਈਵ ਕੈਮਰਾ",
        "changeFileBtn": "ਬਦਲੋ",
        "fileBtn": "ਅੱਪਲੋਡ",
        "verifiedLotLabel": "✅ ਤਸਦੀਕਸ਼ੁਦਾ",
        "voiceInfoBtn": "🔊 ਜਾਣਕਾਰੀ ਸੁਣੋ",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 ਸੂਚਨਾਵਾਂ",
        "notifEmpty": "ਕੋਈ ਨਵੀਂ ਸੂਚਨਾ ਨਹੀਂ",
        "notifCropAdded": "ਨਵੀਂ ਫ਼ਸਲ ਜੋੜੀ ਗਈ",
        "notifVoicePlaying": "ਫ਼ਸਲ ਜਾਣਕਾਰੀ ਸੁਣਾਈ ਜਾ ਰਹੀ ਹੈ",
        "notifClearAll": "ਸਭ ਹਟਾਓ",
        "tickerText": "ਅੱਜ ਦਾ ਤਾਜ਼ਾ ਮੰਡੀ ਭਾਅ ਅਤੇ ਫਸਲ ਗੁਣਵੱਤਾ ਲਾਈਵ ਅੱਪਡੇਟ ਹੈ (Live Feed)",
        "tickerReviews": "ਪ੍ਰਮਾਣਿਤ ਸਮੀਖਿਆਵਾਂ",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% ਕਮਿਸ਼ਨ",
        "brandTitle": "ਅੰਨਪੂਰਨਾ ਸੇਤੂ",
        "brandTagline": "ਕਿਸਾਨ ਦੇ ਪਸੀਨੇ ਤੋਂ... ਸਹੀ ਮੁਨਾਫ਼ੇ ਤੱਕ ਦਾ ਸੇਤੂ",
        "langBtn": "🌐 ਭਾਸ਼ਾ / Language ▾",
        "loginLangBtn": "🌐 ਭਾਸ਼ਾ ਚੁਣੋ",
        "aboutUsNavBtn": "ℹ️ ਸਾਡੇ ਬਾਰੇ",
        "howToUseBtn": "📖 ਗਾਈਡ",
        "loginBtn": "ਲਾਗਇਨ",
        "addCropBtn": "➕ ਨਵੀਂ ਫ਼ਸਲ",
        "addCropMobile": "ਫ਼ਸਲ ਜੋੜੋ",
        "cropMenuBadge": "ਫ਼ਸਲ ਮੇਨੂ",
        "allCropsLabel": "ਸਾਰੀਆਂ ਫ਼ਸਲਾਂ",
        "aboutUsModalTitle": "ਅੰਨਪੂਰਨਾ ਸੇਤੂ — ਸਾਡੇ ਬਾਰੇ",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "ਫ਼ਸਲ ਤੇ ਖਾਦ ਸਲਾਹ ➔",
        "weatherModalTitle": "ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ ਅਤੇ ਫ਼ਸਲ-ਖਾਦ ਸਲਾਹਕਾਰ",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "ਫ਼ਸਲ ਲਾਗਤ, ਸਮਾਂ ਅਤੇ ਬਜਟ ਕੈਲਕੁਲੇਟਰ",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "ਫ਼ਸਲ ਚੁਣੋ (Select Crop):",
        "budgetAreaLabel": "ਕੁੱਲ ਖੇਤੀ ਰਕਬਾ (Farm Area):",
        "budgetDurationSub": "ਕੁੱਲ ਸਮਾਂ (Duration)",
        "budgetTotalCostSub": "ਲੋੜੀਂਦਾ ਬਜਟ / ਕੁੱਲ ਖਰਚ",
        "budgetGrossYieldSuffix": "ਕੁਇੰਟਲ ਕੁੱਲ ਪੈਦਾਵਾਰ",
        "budgetRoiPrefix": "ਸ਼ੁੱਧ ਮੁਨਾਫ਼ਾ",
        "budgetTableTitle": "ਪ੍ਰਤੀ ਏਕੜ ਵਿਸਤ੍ਰਿਤ ਖਰਚ ਸਾਰਣੀ (Cost Breakdown):",
        "budgetTimelineTitle": "ਪੜਾਅਵਾਰ ਬਜਟ ਲੋੜ (Phase-wise Cash Flow):",
        "budgetTipHeader": "ਲਾਗਤ ਘਟਾਉਣ ਅਤੇ ਮੁਨਾਫ਼ਾ ਵਧਾਉਣ ਦੇ ਤਰੀਕੇ (Expert Tips):",
        "heroTagFarmer": "ਸੱਚਾ ਭਾਅ • ਫ਼ਸਲ ਗੁਣਵੱਤਾ • ਵੱਧ ਮੁਨਾਫ਼ਾ",
        "heroTitleFarmer": "ਫ਼ਸਲ ਭਾਅ ਅਤੇ ਗੁਣਵੱਤਾ ਦੀ ਤੁਲਨਾ ਕਰੋ - ਸਹੀ ਕੀਮਤ, ਭਰੋਸੇਯੋਗ ਖਰੀਦਦਾਰ!",
        "heroDescFarmer": "ਕਿਸਾਨਾਂ ਨੂੰ ਮਿਲੇ ਮੰਡੀ ਦਾ ਸੱਚਾ ਭਾਅ ਅਤੇ ਵਪਾਰੀਆਂ ਨੂੰ ਮਿਲੇ ਅਸਲੀ A-Grade ਗੁਣਵੱਤਾ ਰੇਟਿੰਗ।",
        "heroTagBuyer": "🛒 ਥੋਕ ਖਰੀਦ • ਪ੍ਰਮਾਣਿਤ A-Grade ਗੁਣਵੱਤਾ • ਸਿੱਧੀ ਡਿਲਿਵਰੀ",
        "heroTitleBuyer": "ਥੋਕ ਫ਼ਸਲ ਖਰੀਦ ਪੋਰਟਲ - ਮੰਡੀਆਂ ਤੋਂ ਸਿੱਧੇ ਸਭ ਤੋਂ ਵਧੀਆ ਭਾਅ 'ਤੇ ਖਰੀਦੋ!",
        "heroDescBuyer": "ਵਪਾਰੀ ਮੰਡੀਆਂ ਤੋਂ ਸਿੱਧੇ ਉੱਚ ਗੁਣਵੱਤਾ ਵਾਲੀਆਂ ਪ੍ਰਮਾਣਿਤ ਫ਼ਸਲਾਂ ਥੋਕ ਵਿੱਚ ਖਰੀਦਣ।",
        "m1Farmer": "ਲਾਈਵ ਮੰਡੀਆਂ",
        "m1Buyer": "ਪ੍ਰਮਾਣਿਤ ਮੰਡੀਆਂ",
        "m2": "ਮੁੱਖ ਫ਼ਸਲਾਂ",
        "m3": "ਔਸਤ ਗੁਣਵੱਤਾ",
        "m4Farmer": "ਮੌਸਮ ਤੇ ਬਜਟ",
        "m4Buyer": "0% ਬ੍ਰੋਕਰੇਜ",
        "searchPlaceholder": "ਮੰਡੀ, ਜ਼ਿਲ੍ਹਾ ਜਾਂ ਫ਼ਸਲ ਖੋਜੋ...",
        "allStates": "ਸਾਰੇ ਰਾਜ (All States)",
        "sort1": "ਸਭ ਤੋਂ ਵੱਧ ਭਾਅ ਪਹਿਲਾਂ (Highest Price)",
        "sort2": "⭐ ਸਭ ਤੋਂ ਵਧੀਆ ਗੁਣਵੱਤਾ (Highest Rating)",
        "sort3": "ਸਭ ਤੋਂ ਨਜ਼ਦੀਕ (Nearest Distance)",
        "sort4": "ਘੱਟ ਭਾਅ ਪਹਿਲਾਂ (Lowest Price)",
        "secTitleFarmer": "ਉਪਲਬਧ ਮੰਡੀਆਂ ਦੀ ਤੁਲਨਾ:",
        "secTitleBuyer": "ਥੋਕ ਖਰੀਦ ਲਈ ਉਪਲਬਧ ਸਟਾਕ:",
        "mandisCount": "ਮੰਡੀਆਂ ਮਿਲੀਆਂ",
        "topBadge": "🏆 ਅੱਜ ਦਾ ਸਭ ਤੋਂ ਵੱਧ ਭਾਅ",
        "topBadgeBuyer": "💎 ਪ੍ਰਮੁੱਖ ਗੁਣਵੱਤਾ ਪ੍ਰਮਾਣਿਤ ਸਟਾਕ",
        "modalPriceLabel": "ਅੱਜ ਦਾ ਮਾਡਲ ਭਾਅ",
        "perQuintal": "/ ਕੁਇੰਟਲ",
        "rangeLabel": "ਸੀਮਾ",
        "arrivalLabel": "ਆਮਦ",
        "distLabel": "ਦੂਰੀ",
        "reviewsSuffix": "ਸਮੀਖਿਆਵਾਂ",
        "calcBtn": "🧮 ਮੁਨਾਫ਼ਾ ਕੱਢੋ",
        "buyBtn": "🛒 ਹੁਣੇ ਖਰੀਦੋ",
        "feedbackBtn": "ਗੁਣਵੱਤਾ ਤੇ ਸਮੀਖਿਆਵਾਂ",
        "agriMenuBtnTitle": "ਖੇਤੀ ਸੇਵਾਵਾਂ ਮੇਨੂ",
        "loginHeaderTitle": "ਕਿਸਾਨ ਤੇ ਖਰੀਦਦਾਰ ਲਾਗਇਨ",
        "loginHeaderSub": "4-ਅੰਕਾਂ ਦਾ PIN ਲਾਗਇਨ ਅਤੇ OTP ਸੁਰੱਖਿਆ",
        "quickPinLabel": "ਆਪਣਾ 4-ਅੰਕਾਂ ਦਾ ਸਕਿਓਰਿਟੀ ਪਿੰਨ (PIN) ਦਰਜ ਕਰੋ:",
        "quickPinBtn": "⚡ ਪਿੰਨ ਨਾਲ ਤੁਰੰਤ ਲਾਗਇਨ ਕਰੋ (Quick Login)",
        "loginWelcomeTitle": "ਅੰਨਪੂਰਨਾ ਸੇਤੂ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ!",
        "loginWelcomeDesc": "ਆਪਣੀ ਪ੍ਰੋਫਾਈਲ ਅਤੇ 4-ਅੰਕਾਂ ਦਾ ਲਾਗਇਨ ਪਿੰਨ ਸੈੱਟ ਕਰੋ:",
        "loginRoleLabel": "ਤੁਸੀਂ ਕੌਣ ਹੋ (Select Role): *",
        "loginRoleFarmer": "🌾 ਮੈਂ ਕਿਸਾਨ ਹਾਂ (Farmer)",
        "loginRoleBuyer": "🛒 ਮੈਂ ਵਪਾਰੀ / ਖਰੀਦਦਾਰ ਹਾਂ (Buyer)",
        "loginNameLabel": "ਪੂਰਾ ਨਾਮ (Full Name): *",
        "loginPhoneLabel": "ਮੋਬਾਈਲ ਨੰਬਰ (Mobile Number): *",
        "loginStateLabel": "ਰਾਜ (State): * (ਲਾਜ਼ਮੀ)",
        "loginAddressLabel": "ਪੂਰਾ ਪਤਾ / ਪਿੰਡ / ਵੇਅਰਹਾਊਸ: *",
        "loginPinCreateLabel": "🔑 4-ਅੰਕਾਂ ਦਾ ਲਾਗਇਨ ਪਿੰਨ ਬਣਾਓ: *",
        "loginSendOtpBtn": "📲 OTP ਭੇਜੋ ਤੇ ਪਿੰਨ ਸੈੱਟ ਕਰੋ",
        "loginFarmerDemoBtn": "🌾 ਕਿਸਾਨ ਡੈਮੋ (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 ਵਪਾਰੀ ਡੈਮੋ (PIN: 2222)",
        "loginOtpTitle": "ਨਵਾਂ OTP ਕੋਡ:",
        "loginOtpSub": "ਸਕ੍ਰੀਨ 'ਤੇ ਦਿੱਤਾ ਕੋਡ ਦਰਜ ਕਰੋ",
        "loginOtpSentTo": "OTP ਇਸ ਨੰਬਰ 'ਤੇ ਭੇਜਿਆ ਗਿਆ ਹੈ:",
        "loginOtpInputLabel": "4-ਅੰਕਾਂ ਦਾ OTP ਦਰਜ ਕਰੋ:",
        "loginChangeBtn": "↺ ਬਦਲੋ",
        "loginVerifyBtn": "ਪ੍ਰਮਾਣਿਤ ਕਰੋ ਤੇ ਪਿੰਨ ਸੇਵ ਕਰੋ",
        "loginBackBtn": "ਵਾਪਸ ਜਾਓ",
        "profileModalTitle": "ਪ੍ਰੋਫਾਈਲ, ਬੈਂਕ ਖਾਤਾ ਅਤੇ ਆਧਾਰ KYC",
        "profileModalSub": "ਖਾਤਾ ਨੰਬਰ, IFSC, UPI ਅਤੇ ਆਧਾਰ ਪ੍ਰਮਾਣੀਕਰਨ",
        "profSec1Title": "1. ਨਿੱਜੀ ਅਤੇ ਲਾਗਇਨ ਜਾਣਕਾਰੀ (Personal Details)",
        "profSec2Title": "2. ਬੈਂਕ ਖਾਤਾ ਅਤੇ UPI ਵੇਰਵੇ (Banking Details)",
        "profSec3Title": "3. ਆਧਾਰ ਪ੍ਰਮਾਣੀਕਰਨ ਤੇ KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ ਆਧਾਰ ਪ੍ਰਮਾਣਿਤ ਕਰੋ",
        "saveProfBtnText": "💾 ਪ੍ਰੋਫਾਈਲ ਤੇ ਬੈਂਕ ਵੇਰਵੇ ਸੇਵ ਕਰੋ",
        "kycVerifiedText": "✅ ਆਧਾਰ ਪ੍ਰਮਾਣਿਤ (KYC Verified)",
        "kycPendingText": "⚠️ ਆਧਾਰ ਪ੍ਰਮਾਣੀਕਰਨ ਬਾਕੀ (KYC Pending)",
        "savedUserRoleFarmer": "🌾 ਰਜਿਸਟਰਡ ਕਿਸਾਨ",
        "savedUserRoleBuyer": "🛒 ਰਜਿਸਟਰਡ ਵਪਾਰੀ",
        "loginSwitchUserText": "ਬਦਲੋ (Switch)",
        "loginCreateNewPinText": "➕ ਨਵਾਂ ਖਾਤਾ / ਨਵਾਂ ਪਿੰਨ ਬਣਾਓ",
        "loginForgotPinText": "ਪਿੰਨ ਭੁੱਲ ਗਏ? (Reset via OTP)",
        "loginJudgeDemoLabel": "ਜੱਜ ਡੈਮੋ ਲਈ ਸਿੱਧਾ ਲਾਗਇਨ:",
        "quickPinFarmerDemoText": "🌾 ਕਿਸਾਨ ਡੈਮੋ (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 ਵਪਾਰੀ ਡੈਮੋ (PIN: 2222)",
        "loginFarmerDemoText": "🌾 ਕਿਸਾਨ ਡੈਮੋ",
        "loginBuyerDemoText": "🛒 ਵਪਾਰੀ ਡੈਮੋ",
        "loginFooterSecureText": "100% ਸੁਰੱਖਿਅਤ ਅੰਨਪੂਰਣਾ ਸੇਤੂ",
        "loginFooterModeText": "ਪਿੰਨ / OTP ਲਾਗਇਨ",
        "loginChangeNumberText": "↺ ਬਦਲੋ",
        "loginVerifyOtpText": "ਪੁਸ਼ਟੀ ਕਰੋ ਤੇ ਪਿੰਨ ਸੇਵ ਕਰੋ",
        "loginSuccessTitle": "ਲਾਗਇਨ ਤੇ ਪਿੰਨ ਸੈੱਟਅੱਪ ਸਫ਼ਲ ਰਿਹਾ!",
        "loginSuccessHint": "✨ ਅਗਲੀ ਵਾਰ ਤੁਸੀਂ 4-ਅੰਕਾਂ ਦੇ ਪਿੰਨ ਨਾਲ ਤੁਰੰਤ ਲਾਗਇਨ ਕਰ ਸਕੋਗੇ!",
        "calcModalTitle": "ਮੁਨਾਫ਼ਾ ਤੇ ਆਵਾਜਾਈ ਕੈਲਕੁਲੇਟਰ",
        "calcMandiLabel": "ਮੰਡੀ:",
        "calcRateLabel": "ਭਾਅ",
        "calcCropQtyLabel": "ਫ਼ਸਲ ਮਾਤਰਾ:",
        "calcTransportLabel": "ਆਵਾਜਾਈ ਸਾਧਨ:",
        "calcGrossLabel": "ਕੁੱਲ ਵਿਕਰੀ:",
        "calcFreightLabel": "ਅੰਦਾਜ਼ਨ ਕਿਰਾਇਆ:",
        "calcNetEarnLabel": "ਸ਼ੁੱਧ ਕਮਾਈ:",
        "calcCloseBtnText": "ਵਾਪਸ ਜਾਓ",
        "chartModalTitle": "7 ਦਿਨਾਂ ਦਾ ਭਾਅ ਇਤਿਹਾਸ",
        "chartCloseBtnText": "ਵਾਪਸ ਜਾਓ",
        "feedbackModalTitle": "ਫ਼ਸਲ ਗੁਣਵੱਤਾ ਸਮੀਖਿਆਵਾਂ",
        "feedbackReviewsHeader": "ਸਮੀਖਿਆਵਾਂ:",
        "feedbackGiveHeader": "ਫੀਡਬੈਕ ਦਿਓ:",
        "feedbackSubmitBtnText": "ਸਬਮਿਟ ਕਰੋ",
        "feedbackCloseBtnText": "ਵਾਪਸ ਜਾਓ",
        "cropPhotoModalTitle": "ਅਸਲ ਫ਼ਸਲ ਫੋਟੋ ਪੁਸ਼ਟੀ",
        "cropPhotoDoneBtnText": "ਠੀਕ ਹੈ (Done)",
        "liveCameraModalTitle": "ਲਾਈਵ ਕੈਮਰੇ ਨਾਲ ਫੋਟੋ ਲਓ",
        "liveCameraSwitchBtnText": "ਕੈਮਰਾ ਬਦਲੋ",
        "liveCameraCaptureBtnText": "📸 ਫੋਟੋ ਖਿੱਚੋ",
        "liveCameraRetakeBtnText": "↺ ਦੁਬਾਰਾ ਲਓ",
        "liveCameraSaveBtnText": "✓ ਫੋਟੋ ਸੇਵ ਕਰੋ",
        "weatherDoneBtnText": "ਸਮਝ ਗਏ (Done)",
        "budgetDoneBtnText": "ਸਮਝ ਗਏ (Done)",
        "aboutUsDoneBtnText": "ਸਮਝ ਗਏ (Done)",
        "navMandisLabel": "ਮੰਡੀਆਂ",
        "navCropsLabel": "ਮੁੱਖ ਫ਼ਸਲਾਂ",
        "agriToolsMenuHeader": "ਕਿਸਾਨ ਖੇਤੀ ਟੂਲ ਮੀਨੂ",
        "agriMenuWeatherTitle": "ਲਾਈਵ ਮੌਸਮ ਤੇ ਫ਼ਸਲ ਸਲਾਹ",
        "agriMenuWeatherSub": "12-ਮਹੀਨੇ ਬਿਜਾਈ ਤੇ ਖਾਦ ਪੰਚਾਂਗ",
        "agriMenuBudgetTitle": "ਫ਼ਸਲ ਬਜਟ ਤੇ ਲਾਗਤ ਚਾਰਟ",
        "agriMenuBudgetSub": "ਖ਼ਰਚਾ, ਸਮਾਂ ਤੇ ਸ਼ੁੱਧ ਮੁਨਾਫ਼ਾ",
        "agriMenuCameraTitle": "ਲਾਈਵ ਕੈਮਰਾ ਫ਼ਸਲ ਸਨੈਪ",
        "agriMenuCameraSub": "ਕੈਮਰੇ ਨਾਲ ਸਿੱਧੀ ਫੋਟੋ ਲਓ ਤੇ ਪੁਸ਼ਟੀ ਕਰੋ",
        "agriMenuOrdersTitle": "ਪ੍ਰਾਪਤ ਆਰਡਰ ਤੇ ਸਵੀਕ੍ਰਿਤੀ",
        "agriMenuOrdersSub": "ਖਰੀਦਦਾਰਾਂ ਦੇ ਆਰਡਰ ਸਵੀਕਾਰੋ ਤੇ ਪੇਮੈਂਟ ਦੇਖੋ",
        "demoFarmerName": "ਰਮੇਸ਼ ਕੁਮਾਰ (ਕਿਸਾਨ)",
        "demoBuyerName": "ਅਗਰਵਾਲ ਟਰੇਡਰਜ਼ (ਵਪਾਰੀ)",
        "aiFloatingBtnTitle": "ਅੰਨਪੂਰਣਾ AI ਸਾਥੀ",
        "aiFloatingBtnSub": "ਗੱਲਬਾਤ ਤੇ ਖੇਤੀ ਸਲਾਹ",
        "aiChatbotTitle": "ਅੰਨਪੂਰਣਾ AI ਸਾਥੀ (ਕਿਸਾਨ AI ਮਿੱਤਰ)",
        "aiChatbotSub": "ChatGPT ਤੇ ਸਮਾਰਟ ਖੇਤੀ ਗਿਆਨਕੋਸ਼",
        "aiOnlineBadge": "ਲਾਈਵ",
        "aiInputPlaceholder": "ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ ਜਾਂ ਬੋਲੋ... (ਭਾਅ, ਖਾਦ, ਆਰਡਰ)",
        "aiQuickPrompt1": "🌾 ਸਭ ਤੋਂ ਵਧੀਆ ਕਣਕ ਭਾਅ?",
        "aiQuickPrompt2": "🧪 ਸਰ੍ਹੋਂ ਖਾਦ ਚਾਰਟ?",
        "aiQuickPrompt3": "💳 ਆਰਡਰ ਤੇ ਪੇਮੈਂਟ?",
        "aiQuickPrompt4": "💸 ਕਿਸਾਨ DBT ਨਿਕਾਸੀ?",
        "aiTypingText": "ਅੰਨਪੂਰਣਾ ਸਾਥੀ ਸੋਚ ਰਿਹਾ ਹੈ..."
    },
    "mr": {
        "cropPhotoLabel": "पीक फोटो सत्यापन",
        "viewPhotoBtn": "पहा",
        "liveCameraBtn": "लाइव्ह कॅमेरा",
        "changeFileBtn": "बदला",
        "fileBtn": "अपलोड",
        "verifiedLotLabel": "✅ सत्यापित",
        "voiceInfoBtn": "🔊 माहिती ऐका",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 सूचना",
        "notifEmpty": "नवीन सूचना नाही",
        "notifCropAdded": "नवीन पीक जोडले",
        "notifVoicePlaying": "पीक माहिती ऐकवली जात आहे",
        "notifClearAll": "सर्व हटवा",
        "tickerText": "आजचे ताजे बाजारभाव आणि पीक गुणवत्ता थेट अपडेट (Live Feed)",
        "tickerReviews": "सत्यापित पुनरावलोकने",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% कमिशन",
        "brandTitle": "अन्नपूर्णा सेतू",
        "brandTagline": "शेतकऱ्यांच्या कष्टापासून... योग्य नफ्यापर्यंतचा सेतू",
        "langBtn": "🌐 भाषा / Language ▾",
        "loginLangBtn": "🌐 भाषा निवडा",
        "aboutUsNavBtn": "ℹ️ आमच्याबद्दल",
        "howToUseBtn": "📖 मार्गदर्शक",
        "loginBtn": "लॉगिन",
        "addCropBtn": "➕ नवीन पीक",
        "addCropMobile": "पीक जोडा",
        "cropMenuBadge": "पीक मेनू",
        "allCropsLabel": "सर्व पिके",
        "aboutUsModalTitle": "अन्नपूर्णा सेतू — आमच्याबद्दल",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "पीक व खत सल्ला ➔",
        "weatherModalTitle": "हवामान अंदाज व पीक-खत सल्लागार",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "पीक खर्च, कालावधी व बजेट कॅल्क्युलेटर",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "पीक निवडा (Select Crop):",
        "budgetAreaLabel": "एकूण शेती क्षेत्र (Farm Area):",
        "budgetDurationSub": "एकूण कालावधी (Duration)",
        "budgetTotalCostSub": "आवश्यक बजेट / एकूण खर्च",
        "budgetGrossYieldSuffix": "क्विंटल एकूण उत्पादन",
        "budgetRoiPrefix": "निव्वळ नफा",
        "budgetTableTitle": "प्रति एकर सविस्तर खर्च तक्ता (Cost Breakdown):",
        "budgetTimelineTitle": "टप्प्याटप्प्याने लागणारा निधी (Phase-wise Cash Flow):",
        "budgetTipHeader": "खर्च कमी करण्याचे व नफा वाढवण्याचे उपाय (Expert Tips):",
        "heroTagFarmer": "योग्य भाव • पीक गुणवत्ता • जास्तीत जास्त नफा",
        "heroTitleFarmer": "बाजारभाव आणि पीक गुणवत्तेची तुलना करा - योग्य भाव, विश्वासू व्यापारी!",
        "heroDescFarmer": "शेतकऱ्यांना मिळो बाजाराचा खरा भाव आणि व्यापाऱ्यांना मिळो अस्सल A-Grade गुणवत्ता रेटिंग.",
        "heroTagBuyer": "🛒 घाऊक खरेदी • प्रमाणित A-Grade गुणवत्ता • थेट डिलिव्हरी",
        "heroTitleBuyer": "घाऊक पीक खरेदी पोर्टल - थेट मंडईतून सर्वोत्तम भावात खरेदी करा!",
        "heroDescBuyer": "व्यापारी मंडईतून थेट उच्च दर्जाची प्रमाणित पिके घाऊक दरात खरेदी करू शकतात.",
        "m1Farmer": "थेट मंडया",
        "m1Buyer": "सत्यापित मंडया",
        "m2": "प्रमुख पिके",
        "m3": "सरासरी गुणवत्ता",
        "m4Farmer": "हवामान व बजेट",
        "m4Buyer": "0% ब्रोकरेज",
        "searchPlaceholder": "मंडई, जिल्हा किंवा पीक शोधा...",
        "allStates": "सर्व राज्ये (All States)",
        "sort1": "सर्वात जास्त भाव आधी (Highest Price)",
        "sort2": "⭐ सर्वोत्तम गुणवत्ता (Highest Rating)",
        "sort3": "सर्वात जवळची मंडई (Nearest Distance)",
        "sort4": "कमी भाव आधी (Lowest Price)",
        "secTitleFarmer": "उपलब्ध मंडयांची तुलना:",
        "secTitleBuyer": "घाऊक खरेदीसाठी उपलब्ध स्टॉक:",
        "mandisCount": "मंडया सापडल्या",
        "topBadge": "🏆 आजचा सर्वोच्च भाव",
        "topBadgeBuyer": "💎 उच्च गुणवत्ता प्रमाणित स्टॉक",
        "modalPriceLabel": "आजचा मॉडेल भाव",
        "perQuintal": "/ क्विंटल",
        "rangeLabel": "कक्षा",
        "arrivalLabel": "आवक",
        "distLabel": "अंतर",
        "reviewsSuffix": "पुनरावलोकने",
        "calcBtn": "🧮 नफा काढा",
        "buyBtn": "🛒 आता खरेदी करा",
        "feedbackBtn": "गुणवत्ता व पुनरावलोकने",
        "agriMenuBtnTitle": "कृषी सेवा मेनू",
        "loginHeaderTitle": "शेतकरी व व्यापारी लॉगिन",
        "loginHeaderSub": "4-अंकी PIN लॉगिन आणि OTP सुरक्षा",
        "quickPinLabel": "तुमचा 4-अंकी सिक्युरिटी पिन (PIN) टाका:",
        "quickPinBtn": "⚡ पिनने त्वरित लॉगिन करा (Quick Login)",
        "loginWelcomeTitle": "अन्नपूर्णा सेतू मध्ये आपले स्वागत आहे!",
        "loginWelcomeDesc": "तुमचे प्रोफाइल आणि 4-अंकी लॉगिन पिन सेट करा:",
        "loginRoleLabel": "आपण कोण आहात (Select Role): *",
        "loginRoleFarmer": "🌾 मी शेतकरी आहे (Farmer)",
        "loginRoleBuyer": "🛒 मी व्यापारी / खरेदीदार आहे (Buyer)",
        "loginNameLabel": "पूर्ण नाव (Full Name): *",
        "loginPhoneLabel": "मोबाईल नंबर (Mobile Number): *",
        "loginStateLabel": "राज्य (State): * (अनिवार्य)",
        "loginAddressLabel": "पूर्ण पत्ता / गाव / वेअरहाऊस: *",
        "loginPinCreateLabel": "🔑 4-अंकी लॉगिन पिन तयार करा: *",
        "loginSendOtpBtn": "📲 OTP पाठवा आणि पिन सेट करा",
        "loginFarmerDemoBtn": "🌾 शेतकरी डेमो (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 व्यापारी डेमो (PIN: 2222)",
        "loginOtpTitle": "नवीन OTP कोड:",
        "loginOtpSub": "स्क्रीनवर दिलेला कोड टाका",
        "loginOtpSentTo": "OTP या नंबरवर पाठवला आहे:",
        "loginOtpInputLabel": "4-अंकी OTP टाका:",
        "loginChangeBtn": "↺ बदला",
        "loginVerifyBtn": "सत्यापित करा आणि पिन जतन करा",
        "loginBackBtn": "मागे जा",
        "profileModalTitle": "प्रोफाइल, बँक खाते व आधार KYC",
        "profileModalSub": "खाते क्रमांक, IFSC, UPI व आधार पडताळणी",
        "profSec1Title": "1. वैयक्तिक व लॉगिन माहिती (Personal Details)",
        "profSec2Title": "2. बँक खाते व UPI तपशील (Banking Details)",
        "profSec3Title": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ आधार सत्यापित करा",
        "saveProfBtnText": "💾 प्रोफाइल व बँक माहिती सेव्ह करा",
        "kycVerifiedText": "✅ आधार सत्यापित (KYC Verified)",
        "kycPendingText": "⚠️ आधार पडताळणी प्रलंबित (KYC Pending)",
        "savedUserRoleFarmer": "🌾 नोंदणीकृत शेतकरी",
        "savedUserRoleBuyer": "🛒 नोंदणीकृत व्यापारी",
        "loginSwitchUserText": "बदला (Switch)",
        "loginCreateNewPinText": "➕ नवीन खाते / नवीन पिन तयार करा",
        "loginForgotPinText": "पिन विसरलात? (Reset via OTP)",
        "loginJudgeDemoLabel": "परीक्षक डेमोसाठी थेट लॉगिन:",
        "quickPinFarmerDemoText": "🌾 शेतकरी डेमो (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 व्यापारी डेमो (PIN: 2222)",
        "loginFarmerDemoText": "🌾 शेतकरी डेमो",
        "loginBuyerDemoText": "🛒 व्यापारी डेमो",
        "loginFooterSecureText": "100% सुरक्षित अन्नपूर्णा सेतू",
        "loginFooterModeText": "पिन / OTP लॉगिन",
        "loginChangeNumberText": "↺ बदला",
        "loginVerifyOtpText": "पडताळा व पिन सेव्ह करा",
        "loginSuccessTitle": "लॉगिन व पिन सेटअप यशस्वी!",
        "loginSuccessHint": "✨ पुढच्या वेळी तुम्ही तुमच्या 4-अंकी पिनने लगेच लॉगिन करू शकाल!",
        "calcModalTitle": "नफा व वाहतूक गणक",
        "calcMandiLabel": "बाजार:",
        "calcRateLabel": "दर",
        "calcCropQtyLabel": "पीक प्रमाण:",
        "calcTransportLabel": "वाहतूक साधन:",
        "calcGrossLabel": "एकूण विक्री:",
        "calcFreightLabel": "अंदाजे भाडे:",
        "calcNetEarnLabel": "निव्वळ मिळकत:",
        "calcCloseBtnText": "मागे जा",
        "chartModalTitle": "7 दिवसांचा भाव इतिहास",
        "chartCloseBtnText": "मागे जा",
        "feedbackModalTitle": "पीक गुणवत्ता पुनरावलोकने",
        "feedbackReviewsHeader": "पुनरावलोकने:",
        "feedbackGiveHeader": "अभिप्राय द्या:",
        "feedbackSubmitBtnText": "सबमिट करा",
        "feedbackCloseBtnText": "मागे जा",
        "cropPhotoModalTitle": "खरे पीक फोटो प्रमाणीकरण",
        "cropPhotoDoneBtnText": "ठीक आहे (Done)",
        "liveCameraModalTitle": "थेट कॅमेऱ्याने फोटो घ्या",
        "liveCameraSwitchBtnText": "कॅमेरा बदला",
        "liveCameraCaptureBtnText": "📸 फोटो घ्या",
        "liveCameraRetakeBtnText": "↺ पुन्हा घ्या",
        "liveCameraSaveBtnText": "✓ फोटो सेव्ह करा",
        "weatherDoneBtnText": "समजले (Done)",
        "budgetDoneBtnText": "समजले (Done)",
        "aboutUsDoneBtnText": "समजले (Done)",
        "navMandisLabel": "बाजार",
        "navCropsLabel": "प्रमुख पिके",
        "agriToolsMenuHeader": "शेतकरी कृषी टूल्स मेनू",
        "agriMenuWeatherTitle": "थेट हवामान व पीक सल्ला",
        "agriMenuWeatherSub": "12-महिन्यांचे पेरणी व खत पंचांग",
        "agriMenuBudgetTitle": "पीक बजेट व खर्च तक्ता",
        "agriMenuBudgetSub": "खर्च, कालावधी व निव्वळ नफा",
        "agriMenuCameraTitle": "थेट कॅमेरा पीक स्नॅप",
        "agriMenuCameraSub": "थेट कॅमेऱ्याने फोटो घ्या व पडताळा",
        "agriMenuOrdersTitle": "प्राप्त ऑर्डर्स व स्वीकृती",
        "agriMenuOrdersSub": "खरेदीदारांचे ऑर्डर्स स्वीकारा व पेमेंट पहा",
        "demoFarmerName": "रमेश कुमार (शेतकरी)",
        "demoBuyerName": "अग्रवाल ट्रेडर्स (व्यापारी)",
        "aiFloatingBtnTitle": "अन्नपूर्णा AI मित्र",
        "aiFloatingBtnSub": "संभाषण व कृषी सल्ला",
        "aiChatbotTitle": "अन्नपूर्णा AI मित्र (शेतकरी AI सल्लागार)",
        "aiChatbotSub": "ChatGPT व स्मार्ट कृषी ज्ञानकोश",
        "aiOnlineBadge": "थेट",
        "aiInputPlaceholder": "तुमचा प्रश्न विचारा किंवा बोला... (भाव, खत, ऑर्डर)",
        "aiQuickPrompt1": "🌾 सर्वोत्तम गहू भाव?",
        "aiQuickPrompt2": "🧪 मोहरी खत तक्ता?",
        "aiQuickPrompt3": "💳 ऑर्डर व पेमेंट?",
        "aiQuickPrompt4": "💸 शेतकरी DBT पैसे?",
        "aiTypingText": "अन्नपूर्णा मित्र विचार करत आहे..."
    },
    "gu": {
        "cropPhotoLabel": "પાક ફોટો ચકાસણી",
        "viewPhotoBtn": "જુઓ",
        "liveCameraBtn": "લાઈવ કેમેરા",
        "changeFileBtn": "બદલો",
        "fileBtn": "અપલોડ",
        "verifiedLotLabel": "✅ ચકાસાયેલ",
        "voiceInfoBtn": "🔊 માહિતી સાંભળો",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 સૂચનાઓ",
        "notifEmpty": "કોઈ નવી સૂચના નથી",
        "notifCropAdded": "નવો પાક ઉમેરાયો",
        "notifVoicePlaying": "પાક માહિતી સંભળાવવામાં આવી રહી છે",
        "notifClearAll": "બધું હટાવો",
        "tickerText": "આજનો તાજો બજાર ભાવ અને પાકની ગુણવત્તા લાઇવ અપડેટ (Live Feed)",
        "tickerReviews": "ચકાસાયેલ સમીક્ષાઓ",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% કમિશન",
        "brandTitle": "અન્નપૂર્ણા સેતુ",
        "brandTagline": "ખેડૂતના પરસેવાથી... સાચા નફા સુધીનો સેતુ",
        "langBtn": "🌐 ભાષા / Language ▾",
        "loginLangBtn": "🌐 ભાષા પસંદ કરો",
        "aboutUsNavBtn": "ℹ️ અમારા વિશે",
        "howToUseBtn": "📖 માર્ગદર્શિકા",
        "loginBtn": "લૉગિન",
        "addCropBtn": "➕ નવો પાક",
        "addCropMobile": "પાક ઉમેરો",
        "cropMenuBadge": "પાક મેનૂ",
        "allCropsLabel": "બધા પાકો",
        "aboutUsModalTitle": "અન્નપૂર્ણા સેતુ — અમારા વિશે",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "પાક અને ખાતર સલાહ ➔",
        "weatherModalTitle": "હવામાન આગાહી અને પાક-ખાતર સલાહકાર",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "પાક ખર્ચ, સમયગાળો અને બજેટ કેલ્ક્યુલેટર",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "પાક પસંદ કરો (Select Crop):",
        "budgetAreaLabel": "કુલ ખેતી વિસ્તાર (Farm Area):",
        "budgetDurationSub": "કુલ સમયગાળો (Duration)",
        "budgetTotalCostSub": "જરૂરી બજેટ / કુલ ખર્ચ",
        "budgetGrossYieldSuffix": "ક્વિન્ટલ કુલ ઉપજ",
        "budgetRoiPrefix": "ચોખ્ખો નફો",
        "budgetTableTitle": "પ્રતિ એકર વિગતવાર ખર્ચ કોષ્ટક (Cost Breakdown):",
        "budgetTimelineTitle": "તબક્કાવાર બજેટ જરૂરિયાત (Phase-wise Cash Flow):",
        "budgetTipHeader": "ખર્ચ ઘટાડવા અને નફો વધારવાના ઉપાયો (Expert Tips):",
        "heroTagFarmer": "સાચો ભાવ • પાકની ગુણવત્તા • વધુ નફો",
        "heroTitleFarmer": "પાકના ભાવ અને ગુણવત્તાની સરખામણી કરો - સાચો ભાવ, વિશ્વાસુ વેપારી!",
        "heroDescFarmer": "ખેડૂતોને મળે બજારનો સાચો ભાવ અને વેપારીઓને મળે અસલી A-Grade ગુણવત્તા રેટિંગ.",
        "heroTagBuyer": "🛒 જથ્થાબંધ ખરીદી • પ્રમાણિત A-Grade ગુણવત્તા • સીધી ડિલિવરી",
        "heroTitleBuyer": "જથ્થાબંધ પાક ખરીદી પોર્ટલ - માર્કેટિંગ યાર્ડમાંથી સીધા શ્રેષ્ઠ ભાવે ખરીદો!",
        "heroDescBuyer": "વેપારીઓ યાર્ડમાંથી સીધા ઉચ્ચ ગુણવત્તાવાળા પ્રમાણિત પાકની જથ્થાબંધ ખરીદી કરી શકે છે.",
        "m1Farmer": "લાઇવ માર્કેટો",
        "m1Buyer": "ચકાસાયેલ માર્કેટો",
        "m2": "મુખ્ય પાકો",
        "m3": "સરેરાશ ગુણવત્તા",
        "m4Farmer": "હવામાન અને બજેટ",
        "m4Buyer": "0% દલાલી",
        "searchPlaceholder": "માર્કેટિંગ યાર્ડ, જિલ્લો અથવા પાક શોધો...",
        "allStates": "બધા રાજ્યો (All States)",
        "sort1": "સૌથી વધુ ભાવ પહેલા (Highest Price)",
        "sort2": "⭐ શ્રેષ્ઠ ગુણવત્તા (Highest Rating)",
        "sort3": "સૌથી નજીકનું માર્કેટ (Nearest Distance)",
        "sort4": "ઓછો ભાવ પહેલા (Lowest Price)",
        "secTitleFarmer": "ઉપલબ્ધ માર્કેટોની સરખામણી:",
        "secTitleBuyer": "જથ્થાબંધ ખરીદી માટે ઉપલબ્ધ સ્ટોક:",
        "mandisCount": "માર્કેટો મળ્યા",
        "topBadge": "🏆 આજનો સૌથી ઊંચો ભાવ",
        "topBadgeBuyer": "💎 ઉચ્ચ ગુણવત્તા પ્રમાણિત સ્ટોક",
        "modalPriceLabel": "આજનો મોડેલ ભાવ",
        "perQuintal": "/ ક્વિન્ટલ",
        "rangeLabel": "મર્યાદા",
        "arrivalLabel": "આવક",
        "distLabel": "અંતર",
        "reviewsSuffix": "સમીક્ષાઓ",
        "calcBtn": "🧮 નફો ગણો",
        "buyBtn": "🛒 અત્યારે ખરીદો",
        "feedbackBtn": "ગુણવત્તા અને સમીક્ષાઓ",
        "agriMenuBtnTitle": "કૃષિ સેવાઓ મેનૂ",
        "loginHeaderTitle": "ખેડૂત અને વેપારી લૉગિન",
        "loginHeaderSub": "4-અંકનો PIN લૉગિન અને OTP સુરક્ષા",
        "quickPinLabel": "તમારો 4-અંકનો સિક્યુરિટી પિન (PIN) દાખલ કરો:",
        "quickPinBtn": "⚡ પિનથી ઝડપી લૉગિન કરો (Quick Login)",
        "loginWelcomeTitle": "અન્નપૂર્ણા સેતુમાં આપનું સ્વાગત છે!",
        "loginWelcomeDesc": "તમારી પ્રોફાઇલ અને 4-અંકનો લૉગિન પિન સેટ કરો:",
        "loginRoleLabel": "તમે કોણ છો (Select Role): *",
        "loginRoleFarmer": "🌾 હું ખેડૂત છું (Farmer)",
        "loginRoleBuyer": "🛒 હું વેપારી / ખરીદદાર છું (Buyer)",
        "loginNameLabel": "પૂરું નામ (Full Name): *",
        "loginPhoneLabel": "મોબાઇલ નંબર (Mobile Number): *",
        "loginStateLabel": "રાજ્ય (State): * (ફરજિયાત)",
        "loginAddressLabel": "પૂરું સરનામું / ગામ / વેરહાઉસ: *",
        "loginPinCreateLabel": "🔑 4-અંકનો લૉગિન પિન બનાવો: *",
        "loginSendOtpBtn": "📲 OTP મોકલો અને પિન સેટ કરો",
        "loginFarmerDemoBtn": "🌾 ખેડૂત ડેમો (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 વેપારી ડેમો (PIN: 2222)",
        "loginOtpTitle": "નવો OTP કોડ:",
        "loginOtpSub": "સ્ક્રીન પર દર્શાવેલ કોડ દાખલ કરો",
        "loginOtpSentTo": "OTP આ નંબર પર મોકલવામાં આવ્યો છે:",
        "loginOtpInputLabel": "4-અંકનો OTP દાખલ કરો:",
        "loginChangeBtn": "↺ બદલો",
        "loginVerifyBtn": "ચકાસો અને પિન સેવ કરો",
        "loginBackBtn": "પાછા જાઓ",
        "profileModalTitle": "પ્રોફાઇલ, બેંક ખાતું અને આધાર KYC",
        "profileModalSub": "ખાતા નંબર, IFSC, UPI અને આધાર ચકાસણી",
        "profSec1Title": "1. વ્યક્તિગત અને લૉગિન વિગતો (Personal Details)",
        "profSec2Title": "2. બેંક ખાતું અને UPI વિગતો (Banking Details)",
        "profSec3Title": "3. આધાર પ્રમાણીકરણ અને KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ આધાર ચકાસો",
        "saveProfBtnText": "💾 પ્રોફાઇલ અને બેંક વિગતો સાચવો",
        "kycVerifiedText": "✅ આધાર ચકાસાયેલ (KYC Verified)",
        "kycPendingText": "⚠️ આધાર ચકાસણી બાકી (KYC Pending)",
        "savedUserRoleFarmer": "🌾 નોંધાયેલ ખેડૂત",
        "savedUserRoleBuyer": "🛒 નોંધાયેલ વેપારી",
        "loginSwitchUserText": "બદલો (Switch)",
        "loginCreateNewPinText": "➕ નવું ખાતું / નવો પિન બનાવો",
        "loginForgotPinText": "પિન ભૂલી ગયા? (Reset via OTP)",
        "loginJudgeDemoLabel": "ન્યાયાધીશ ડેમો માટે સીધું લૉગિન:",
        "quickPinFarmerDemoText": "🌾 ખેડૂત ડેમો (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 વેપારી ડેમો (PIN: 2222)",
        "loginFarmerDemoText": "🌾 ખેડૂત ડેમો",
        "loginBuyerDemoText": "🛒 વેપારી ડેમો",
        "loginFooterSecureText": "100% સુરક્ષિત અન્નપૂર્ણા સેતુ",
        "loginFooterModeText": "પિન / OTP લૉગિન",
        "loginChangeNumberText": "↺ બદલો",
        "loginVerifyOtpText": "ચકાસો અને પિન સાચવો",
        "loginSuccessTitle": "લૉગિન અને પિન સેટઅપ સફળ!",
        "loginSuccessHint": "✨ આગલી વખતે તમે તમારા 4-અંકના પિનથી તરત જ લૉગિન કરી શકશો!",
        "calcModalTitle": "નફો અને પરિવહન ગણતરી",
        "calcMandiLabel": "માર્કેટ:",
        "calcRateLabel": "ભાવ",
        "calcCropQtyLabel": "પાક જથ્થો:",
        "calcTransportLabel": "પરિવહન વાહન:",
        "calcGrossLabel": "કુલ વેચાણ:",
        "calcFreightLabel": "અંદાજિત ભાડું:",
        "calcNetEarnLabel": "ચોખ્ખી આવક:",
        "calcCloseBtnText": "પાછા જાઓ",
        "chartModalTitle": "7 દિવસનો ભાવ ઇતિહાસ",
        "chartCloseBtnText": "પાછા જાઓ",
        "feedbackModalTitle": "પાક ગુણવત્તા સમીક્ષાઓ",
        "feedbackReviewsHeader": "સમીક્ષાઓ:",
        "feedbackGiveHeader": "પ્રતિસાદ આપો:",
        "feedbackSubmitBtnText": "સબમિટ કરો",
        "feedbackCloseBtnText": "પાછા જાઓ",
        "cropPhotoModalTitle": "અસલી પાક ફોટો ચકાસણી",
        "cropPhotoDoneBtnText": "બરાબર (Done)",
        "liveCameraModalTitle": "લાઈવ કેમેરાથી ફોટો લો",
        "liveCameraSwitchBtnText": "કેમેરો બદલો",
        "liveCameraCaptureBtnText": "📸 ફોટો લો",
        "liveCameraRetakeBtnText": "↺ ફરીથી લો",
        "liveCameraSaveBtnText": "✓ ફોટો સાચવો",
        "weatherDoneBtnText": "સમજાઈ ગયું (Done)",
        "budgetDoneBtnText": "સમજાઈ ગયું (Done)",
        "aboutUsDoneBtnText": "સમજાઈ ગયું (Done)",
        "navMandisLabel": "માર્કેટો",
        "navCropsLabel": "મુખ્ય પાક",
        "agriToolsMenuHeader": "ખેડૂત કૃષિ ટૂલ્સ મેનૂ",
        "agriMenuWeatherTitle": "લાઈવ હવામાન અને પાક સલાહ",
        "agriMenuWeatherSub": "12-મહિનાનું વાવણી અને ખાતર પંચાંગ",
        "agriMenuBudgetTitle": "પાક બજેટ અને ખર્ચ ચાર્ટ",
        "agriMenuBudgetSub": "ખર્ચ, સમયગાળો અને ચોખ્ખો નફો",
        "agriMenuCameraTitle": "લાઈવ કેમેરા પાક સ્નેપ",
        "agriMenuCameraSub": "સીધા કેમેરાથી ફોટો લો અને ચકાસો",
        "agriMenuOrdersTitle": "મળેલા ઓર્ડર અને સ્વીકૃતિ",
        "agriMenuOrdersSub": "ખરીદદારોના ઓર્ડર સ્વીકારો અને ચુકવણી જુઓ",
        "demoFarmerName": "રમેશ કુમાર (ખેડૂત)",
        "demoBuyerName": "અગ્રવાલ ટ્રેડર્સ (વેપારી)",
        "aiFloatingBtnTitle": "અન્નપૂર્ણા AI સાથી",
        "aiFloatingBtnSub": "વાતચીત અને કૃષિ સલાહ",
        "aiChatbotTitle": "અન્નપૂર્ણા AI સાથી (ખેડૂત AI મિત્ર)",
        "aiChatbotSub": "ChatGPT અને સ્માર્ટ કૃષિ જ્ઞાનકોશ",
        "aiOnlineBadge": "લાઈવ",
        "aiInputPlaceholder": "તમારો પ્રશ્ન પૂછો અથવા બોલો... (ભાવ, ખાતર, ઓર્ડર)",
        "aiQuickPrompt1": "🌾 શ્રેષ્ઠ ઘઉં ભાવ?",
        "aiQuickPrompt2": "🧪 રાયડો ખાતર ચાર્ટ?",
        "aiQuickPrompt3": "💳 ઓર્ડર અને ચુકવણી?",
        "aiQuickPrompt4": "💸 ખેડૂત DBT ચુકવણી?",
        "aiTypingText": "અન્નપૂર્ણા સાથી વિચારી રહ્યો છે..."
    },
    "bn": {
        "cropPhotoLabel": "ফসল ফটো যাচাই",
        "viewPhotoBtn": "দেখুন",
        "liveCameraBtn": "লাইভ ক্যামেরা",
        "changeFileBtn": "পরিবর্তন",
        "fileBtn": "আপলোড",
        "verifiedLotLabel": "✅ যাচাইকৃত",
        "voiceInfoBtn": "🔊 তথ্য শুনুন",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 বিজ্ঞপ্তি",
        "notifEmpty": "কোনো নতুন বিজ্ঞপ্তি নেই",
        "notifCropAdded": "নতুন ফসল যোগ হয়েছে",
        "notifVoicePlaying": "ফসল তথ্য শোনানো হচ্ছে",
        "notifClearAll": "সব মুছুন",
        "tickerText": "আজকের তাজা মণ্ডির দর এবং ফসলের মান লাইভ আপডেট (Live Feed)",
        "tickerReviews": "যাচাইকৃত পর্যালোচনা",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% কমিশন",
        "brandTitle": "অন্নপূর্ণা সেতু",
        "brandTagline": "চাষীর ঘাম থেকে... সঠিক লাভ পর্যন্ত ডিজিটাল সেতু",
        "langBtn": "🌐 ভাষা / Language ▾",
        "loginLangBtn": "🌐 ভাষা নির্বাচন করুন",
        "aboutUsNavBtn": "ℹ️ আমাদের সম্পর্কে",
        "howToUseBtn": "📖 গাইড",
        "loginBtn": "লগইন",
        "addCropBtn": "➕ নতুন ফসল",
        "addCropMobile": "ফসল যোগ করুন",
        "cropMenuBadge": "ফসল মেনু",
        "allCropsLabel": "সমস্ত ফসল",
        "aboutUsModalTitle": "অন্নপূর্ণা সেতু — আমাদের সম্পর্কে",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "ফসল ও সার পরামর্শ ➔",
        "weatherModalTitle": "আবহাওয়ার পূর্বাভাস ও ফসল-সার পরামর্শদাতা",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "ফসল খরচ, সময়কাল ও বাজেট ক্যালকুলেটর",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "ফসল বেছে নিন (Select Crop):",
        "budgetAreaLabel": "মোট চাষের জমি (Farm Area):",
        "budgetDurationSub": "মোট সময়কাল (Duration)",
        "budgetTotalCostSub": "প্রয়োজনীয় বাজেট / মোট খরচ",
        "budgetGrossYieldSuffix": "কুইন্টাল মোট ফলন",
        "budgetRoiPrefix": "খাঁটি লাভ",
        "budgetTableTitle": "প্রতি একরে বিস্তারিত খরচ সারণী (Cost Breakdown):",
        "budgetTimelineTitle": "পর্যায়ক্রমিক বাজেট প্রয়োজন (Phase-wise Cash Flow):",
        "budgetTipHeader": "খরচ কমানো এবং লাভ বাড়ানোর বৈজ্ঞানিক উপায়:",
        "heroTagFarmer": "সঠিক দাম • ফসলের মান • সর্বাধিক লাভ",
        "heroTitleFarmer": "ফসলের দাম ও মান তুলনা করুন - সঠিক দাম, বিশ্বস্ত ক্রেতা!",
        "heroDescFarmer": "কৃষকরা পান মণ্ডির আসল দাম এবং ক্রেতারা পান খাঁটি A-Grade গুণমানের রেটিং।",
        "heroTagBuyer": "🛒 পাইকারি ক্রয় • প্রত্যয়িত A-Grade মান • সরাসরি ডেলিভারি",
        "heroTitleBuyer": "পাইকারি ফসল ক্রয় পোর্টাল - সরাসরি সেরা দামে কিনুন!",
        "heroDescBuyer": "ব্যবসায়ীরা সরাসরি মানসম্পন্ন প্রত্যয়িত ফসল পাইকারি দরে কিনতে পারবেন।",
        "m1Farmer": "লাইভ মণ্ডি",
        "m1Buyer": "যাচাইকৃত মণ্ডি",
        "m2": "প্রধান ফসল",
        "m3": "গড় গুণমান",
        "m4Farmer": "আবহাওয়া ও বাজেট",
        "m4Buyer": "0% ব্রোকারেজ",
        "searchPlaceholder": "মণ্ডি, জেলা বা ফসল অনুসন্ধান করুন...",
        "allStates": "সমস্ত রাজ্য (All States)",
        "sort1": "সর্বোচ্চ দাম আগে (Highest Price)",
        "sort2": "⭐ সেরা গুণমান (Highest Rating)",
        "sort3": "নিকটতম মণ্ডি (Nearest Distance)",
        "sort4": "কম দাম আগে (Lowest Price)",
        "secTitleFarmer": "উপলব্ধ মণ্ডির তুলনা:",
        "secTitleBuyer": "পাইকারি ক্রয়ের জন্য উপলব্ধ স্টক:",
        "mandisCount": "মণ্ডি পাওয়া গেছে",
        "topBadge": "🏆 আজকের সর্বোচ্চ দাম",
        "topBadgeBuyer": "💎 শীর্ষ মানের প্রত্যয়িত স্টক",
        "modalPriceLabel": "আজকের মডেল দর",
        "perQuintal": "/ কুইন্টাল",
        "rangeLabel": "সীমা",
        "arrivalLabel": "আমদানি",
        "distLabel": "দূরত্ব",
        "reviewsSuffix": "পর্যালোচনা",
        "calcBtn": "🧮 লাভ গণনা করুন",
        "buyBtn": "🛒 এখনই কিনুন",
        "feedbackBtn": "গুণমান ও পর্যালোচনা",
        "agriMenuBtnTitle": "কৃষি পরিষেবা মেনু",
        "loginHeaderTitle": "কৃষক ও ক্রেতা লগইন",
        "loginHeaderSub": "4-সংখ্যার PIN লগইন ও OTP সুরক্ষা",
        "quickPinLabel": "আপনার 4-সংখ্যার সিকিউরিটি পিন (PIN) লিখুন:",
        "quickPinBtn": "⚡ পিন দিয়ে দ্রুত লগইন করুন (Quick Login)",
        "loginWelcomeTitle": "অন্নপূর্ণা সেতুতে স্বাগতম!",
        "loginWelcomeDesc": "আপনার প্রোফাইল এবং 4-সংখ্যার লগইন পিন সেট করুন:",
        "loginRoleLabel": "আপনি কে (Select Role): *",
        "loginRoleFarmer": "🌾 আমি কৃষক (Farmer)",
        "loginRoleBuyer": "🛒 আমি ব্যবসায়ী / ক্রেতা (Buyer)",
        "loginNameLabel": "পুরো নাম (Full Name): *",
        "loginPhoneLabel": "মোবাইল নম্বর (Mobile Number): *",
        "loginStateLabel": "রাজ্য (State): * (বাধ্যতামূলক)",
        "loginAddressLabel": "সম্পূর্ণ ঠিকানা / গ্রাম / গুদাম: *",
        "loginPinCreateLabel": "🔑 4-সংখ্যার লগইন পিন তৈরি করুন: *",
        "loginSendOtpBtn": "📲 OTP পাঠান এবং পিন সেট করুন",
        "loginFarmerDemoBtn": "🌾 কৃষক ডেমো (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 ব্যবসায়ী ডেমো (PIN: 2222)",
        "loginOtpTitle": "নতুন OTP কোড:",
        "loginOtpSub": "স্ক্রিনে প্রদর্শিত কোডটি লিখুন",
        "loginOtpSentTo": "OTP এই নম্বরে পাঠানো হয়েছে:",
        "loginOtpInputLabel": "4-সংখ্যার OTP লিখুন:",
        "loginChangeBtn": "↺ পরিবর্তন",
        "loginVerifyBtn": "যাচাই করুন এবং পিন সংরক্ষণ করুন",
        "loginBackBtn": "ফিরে যান",
        "profileModalTitle": "প্রোফাইল, ব্যাঙ্ক অ্যাকাউন্ট ও আধার KYC",
        "profileModalSub": "অ্যাকাউন্ট নম্বর, IFSC, UPI ও আধার যাচাইকরণ",
        "profSec1Title": "1. ব্যক্তিগত ও লগইন তথ্য (Personal Details)",
        "profSec2Title": "2. ব্যাঙ্ক অ্যাকাউন্ট ও UPI বিবরণ (Banking Details)",
        "profSec3Title": "3. আধার প্রমাণীকরণ ও KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ আধার যাচাই করুন",
        "saveProfBtnText": "💾 প্রোফাইল ও ব্যাঙ্ক তথ্য সংরক্ষণ করুন",
        "kycVerifiedText": "✅ আধার যাচাইকৃত (KYC Verified)",
        "kycPendingText": "⚠️ আধার যাচাইকরণ বাকি (KYC Pending)",
        "savedUserRoleFarmer": "🌾 নিবন্ধিত কৃষক",
        "savedUserRoleBuyer": "🛒 নিবন্ধিত ব্যবসায়ী",
        "loginSwitchUserText": "পরিবর্তন (Switch)",
        "loginCreateNewPinText": "➕ নতুন অ্যাকাউন্ট / পিন তৈরি করুন",
        "loginForgotPinText": "পিন ভুলে গেছেন? (Reset via OTP)",
        "loginJudgeDemoLabel": "বিচারক ডেমোর জন্য সরাসরি লগইন:",
        "quickPinFarmerDemoText": "🌾 কৃষক ডেমো (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 ব্যবসায়ী ডেমো (PIN: 2222)",
        "loginFarmerDemoText": "🌾 কৃষক ডেমো",
        "loginBuyerDemoText": "🛒 ব্যবসায়ী ডেমো",
        "loginFooterSecureText": "100% সুরক্ষিত অন্নপূর্ণা সেতু",
        "loginFooterModeText": "পিন / OTP লগইন",
        "loginChangeNumberText": "↺ পরিবর্তন",
        "loginVerifyOtpText": "যাচাই করুন ও পিন সংরক্ষণ করুন",
        "loginSuccessTitle": "লগইন ও পিন সেটআপ সফল হয়েছে!",
        "loginSuccessHint": "✨ পরের বার আপনি আপনার 4-সংখ্যার পিন দিয়ে তাৎক্ষণিক লগইন করতে পারবেন!",
        "calcModalTitle": "লাভ ও পরিবহন ক্যালকুলেটর",
        "calcMandiLabel": "মান্ডি:",
        "calcRateLabel": "দর",
        "calcCropQtyLabel": "ফসলের পরিমাণ:",
        "calcTransportLabel": "পরিবহন মাধ্যম:",
        "calcGrossLabel": "মোট বিক্রয়:",
        "calcFreightLabel": "আনুমানিক ভাড়া:",
        "calcNetEarnLabel": "মোট লাভ:",
        "calcCloseBtnText": "ফিরে যান",
        "chartModalTitle": "7 দিনের দামের ইতিহাস",
        "chartCloseBtnText": "ফিরে যান",
        "feedbackModalTitle": "ফসলের গুণমান পর্যালোচনা",
        "feedbackReviewsHeader": "পর্যালোচনা:",
        "feedbackGiveHeader": "মতামত দিন:",
        "feedbackSubmitBtnText": "জমা দিন",
        "feedbackCloseBtnText": "ফিরে যান",
        "cropPhotoModalTitle": "আসল ফসলের ছবি যাচাইকরণ",
        "cropPhotoDoneBtnText": "ঠিক আছে (Done)",
        "liveCameraModalTitle": "লাইভ ক্যামেরা দিয়ে ছবি তুলুন",
        "liveCameraSwitchBtnText": "ক্যামেরা পরিবর্তন",
        "liveCameraCaptureBtnText": "📸 ছবি তুলুন",
        "liveCameraRetakeBtnText": "↺ পুনরায় তুলুন",
        "liveCameraSaveBtnText": "✓ ছবি সংরক্ষণ করুন",
        "weatherDoneBtnText": "বুঝেছি (Done)",
        "budgetDoneBtnText": "বুঝেছি (Done)",
        "aboutUsDoneBtnText": "বুঝেছি (Done)",
        "navMandisLabel": "মান্ডি",
        "navCropsLabel": "প্রধান ফসল",
        "agriToolsMenuHeader": "কৃষক কৃষি টুলস মেনু",
        "agriMenuWeatherTitle": "লাইভ আবহাওয়া ও ফসল পরামর্শ",
        "agriMenuWeatherSub": "১২ মাসের বপন ও সার পঞ্জিকা",
        "agriMenuBudgetTitle": "ফসলের বাজেট ও ব্যয় চার্ট",
        "agriMenuBudgetSub": "খরচ, সময়কাল ও মোট লাভ",
        "agriMenuCameraTitle": "লাইভ ক্যামেরা ফসল স্ন্যাপ",
        "agriMenuCameraSub": "ক্যামেরা থেকে সরাসরি ছবি তুলে যাচাই করুন",
        "agriMenuOrdersTitle": "প্রাপ্ত অর্ডার ও গ্রহণযোগ্যতা",
        "agriMenuOrdersSub": "ক্রেতাদের অর্ডার গ্রহণ করুন ও পেমেন্ট দেখুন",
        "demoFarmerName": "রমেশ কুমার (কৃষক)",
        "demoBuyerName": "আগরওয়াল ট্রেডার্স (ব্যবসায়ী)",
        "aiFloatingBtnTitle": "অন্নপূর্ণা AI সঙ্গী",
        "aiFloatingBtnSub": "কথোপকথন ও কৃষি পরামর্শ",
        "aiChatbotTitle": "অন্নপূর্ণা AI সঙ্গী (কৃষক AI উপদেষ্টা)",
        "aiChatbotSub": "ChatGPT ও স্মার্ট কৃষি জ্ঞানকোষ",
        "aiOnlineBadge": "লাইভ",
        "aiInputPlaceholder": "আপনার প্রশ্ন লিখুন বা বলুন... (দাম, সার, অর্ডার)",
        "aiQuickPrompt1": "🌾 সেরা গমের দাম?",
        "aiQuickPrompt2": "🧪 সরিষা সার চার্ট?",
        "aiQuickPrompt3": "💳 অর্ডার ও পেমেন্ট?",
        "aiQuickPrompt4": "💸 কৃষক DBT পেআউট?",
        "aiTypingText": "অন্নপূর্ণা সঙ্গী চিন্তা করছে..."
    },
    "te": {
        "cropPhotoLabel": "పంట ఫోటో ధ్రువీకరణ",
        "viewPhotoBtn": "చూడండి",
        "liveCameraBtn": "లైవ్ కెమెరా",
        "changeFileBtn": "మార్చండి",
        "fileBtn": "అప్‌లోడ్",
        "verifiedLotLabel": "✅ ధ్రువీకృతం",
        "voiceInfoBtn": "🔊 సమాచారం వినండి",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 నోటిఫికేషన్లు",
        "notifEmpty": "కొత్త నోటిఫికేషన్లు లేవు",
        "notifCropAdded": "కొత్త పంట చేర్చబడింది",
        "notifVoicePlaying": "పంట సమాచారం వినిపించబడుతోంది",
        "notifClearAll": "అన్నీ తొలగించు",
        "tickerText": "నేటి తాజా మార్కెట్ ధరలు మరియు పంట నాణ్యత లైవ్ అప్‌డేట్ (Live Feed)",
        "tickerReviews": "ధృవీకరించబడిన సమీక్షలు",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% కమీషన్",
        "brandTitle": "అన్నపూర్ణ సేతు",
        "brandTagline": "రైతు కష్టం నుండి... సరైన లాభం వరకు వారధి",
        "langBtn": "🌐 భాష / Language ▾",
        "loginLangBtn": "🌐 భాషను ఎంచుకోండి",
        "aboutUsNavBtn": "ℹ️ మా గురించి",
        "howToUseBtn": "📖 గైడ్",
        "loginBtn": "లాగిన్",
        "addCropBtn": "➕ కొత్త పంట",
        "addCropMobile": "పంట జోడించండి",
        "cropMenuBadge": "పంటల మెనూ",
        "allCropsLabel": "అన్ని పంటలు",
        "aboutUsModalTitle": "అన్నపూర్ణ సేతు — మా గురించి",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "పంట & ఎరువుల సలహా ➔",
        "weatherModalTitle": "వాతావరణ అంచనా & పంట-ఎరువుల సలహాదారు",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "పంట సాగు ఖర్చు, కాలపరిమితి & బడ్జెట్ కాలిక్యులేటర్",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "పంటను ఎంచుకోండి (Select Crop):",
        "budgetAreaLabel": "మొత్తం వ్యవసాయ విస్తీర్ణం (Farm Area):",
        "budgetDurationSub": "మొత్తం సమయం (Duration)",
        "budgetTotalCostSub": "అవసరమైన బడ్జెట్ / మొత్తం ఖర్చు",
        "budgetGrossYieldSuffix": "క్వింటాళ్ల మొత్తం దిగుబడి",
        "budgetRoiPrefix": "నికర లాభం",
        "budgetTableTitle": "ఎకరాకు సమగ్ర ఖర్చుల పట్టిక (Cost Breakdown):",
        "budgetTimelineTitle": "దశలవారీగా అవసరమయ్యే నిధులు (Phase-wise Cash Flow):",
        "budgetTipHeader": "ఖర్చులు తగ్గించి లాభాలు పెంచే నిపుణుల సూచనలు:",
        "heroTagFarmer": "సరైన ధర • పంట నాణ్యత • గరిష్ట లాభం",
        "heroTitleFarmer": "పంట ధరలు మరియు నాణ్యతను సరిపోల్చండి - సరైన ధర, నమ్మకమైన కొనుగోలుదారులు!",
        "heroDescFarmer": "రైతులకు మార్కెట్ నిజమైన ధర మరియు వ్యాపారులకు నిజమైన A-Grade నాణ్యత రేటింగ్ లభిస్తుంది.",
        "heroTagBuyer": "🛒 హోల్‌సేల్ కొనుగోలు • ధృవీకరించబడిన నాణ్యత • డైరెక్ట్ డెలివరీ",
        "heroTitleBuyer": "హోల్‌సేల్ పంట కొనుగోలు పోర్టల్ - నేరుగా మార్కెట్ల నుండి ఉత్తమ ధరలకు కొనండి!",
        "heroDescBuyer": "వ్యాపారులు మార్కెట్ల నుండి నేరుగా ధృవీకరించబడిన నాణ్యమైన పంటలను కొనుగోలు చేయవచ్చు.",
        "m1Farmer": "లైవ్ మార్కెట్లు",
        "m1Buyer": "ధృవీకరించబడిన మార్కెట్లు",
        "m2": "ప్రధాన పంటలు",
        "m3": "సగటు నాణ్యత",
        "m4Farmer": "వాతావరణం & బడ్జెట్",
        "m4Buyer": "0% బ్రోకరేజ్",
        "searchPlaceholder": "మార్కెట్, జిల్లా లేదా పంటను వెతకండి...",
        "allStates": "అన్ని రాష్ట్రాలు (All States)",
        "sort1": "అత్యధిక ధర ముందుగా (Highest Price)",
        "sort2": "⭐ అత్యుత్తమ నాణ్యత (Highest Rating)",
        "sort3": "సమీప మార్కెట్ (Nearest Distance)",
        "sort4": "తక్కువ ధర ముందుగా (Lowest Price)",
        "secTitleFarmer": "అందుబాటులో ఉన్న మార్కెట్ల పోలిక:",
        "secTitleBuyer": "హోల్‌సేల్ కొనుగోలుకు అందుబాటులో ఉన్న స్టాక్:",
        "mandisCount": "మార్కెట్లు దొరికాయి",
        "topBadge": "🏆 నేటి అత్యధిక ధర",
        "topBadgeBuyer": "💎 టాప్ క్వాలిటీ వెరిఫైడ్ స్టాక్",
        "modalPriceLabel": "నేటి మోడల్ ధర",
        "perQuintal": "/ క్వింటాల్",
        "rangeLabel": "పరిధి",
        "arrivalLabel": "రాక",
        "distLabel": "దూరం",
        "reviewsSuffix": "సమీక్షలు",
        "calcBtn": "🧮 లాభాన్ని లెక్కించండి",
        "buyBtn": "🛒 ఇప్పుడే కొనండి",
        "feedbackBtn": "నాణ్యత & సమీక్షలు",
        "agriMenuBtnTitle": "వ్యవసాయ సేవల మెనూ",
        "loginHeaderTitle": "రైతు & వ్యాపారి లాగిన్",
        "loginHeaderSub": "4-అంకెల PIN లాగిన్ & OTP భద్రత",
        "quickPinLabel": "మీ 4-అంకెల సెక్యూరిటీ పిన్ (PIN) నమోదు చేయండి:",
        "quickPinBtn": "⚡ పిన్‌తో త్వరిత లాగిన్ (Quick Login)",
        "loginWelcomeTitle": "అన్నపూర్ణ సేతుకు స్వాగతం!",
        "loginWelcomeDesc": "మీ ప్రొఫైల్ మరియు 4-అంకెల లాగిన్ పిన్ సెట్ చేయండి:",
        "loginRoleLabel": "మీరు ఎవరు (Select Role): *",
        "loginRoleFarmer": "🌾 నేను రైతును (Farmer)",
        "loginRoleBuyer": "🛒 నేను వ్యాపారిని / కొనుగోలుదారుని (Buyer)",
        "loginNameLabel": "పూర్తి పేరు (Full Name): *",
        "loginPhoneLabel": "మొబైల్ నంబర్ (Mobile Number): *",
        "loginStateLabel": "రాష్ట్రం (State): * (తప్పనిసరి)",
        "loginAddressLabel": "పూర్తి చిరునామా / గ్రామం / వేర్‌హౌస్: *",
        "loginPinCreateLabel": "🔑 4-అంకెల లాగిన్ పిన్ సృష్టించండి: *",
        "loginSendOtpBtn": "📲 OTP పంపండి & పిన్ సెట్ చేయండి",
        "loginFarmerDemoBtn": "🌾 రైతు డెమో (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 వ్యాపారి డెమో (PIN: 2222)",
        "loginOtpTitle": "కొత్త OTP కోడ్:",
        "loginOtpSub": "స్క్రీన్‌పై చూపిన కోడ్‌ను నమోదు చేయండి",
        "loginOtpSentTo": "OTP ఈ నంబర్‌కు పంపబడింది:",
        "loginOtpInputLabel": "4-అంకెల OTP నమోదు చేయండి:",
        "loginChangeBtn": "↺ మార్చండి",
        "loginVerifyBtn": "ధృవీకరించండి & పిన్ సేవ్ చేయండి",
        "loginBackBtn": "వెనక్కి వెళ్ళండి",
        "profileModalTitle": "ప్రొఫైల్, బ్యాంక్ ఖాతా & ఆధార్ KYC",
        "profileModalSub": "ఖాతా సంఖ్య, IFSC, UPI & ఆధార్ ధృవీకరణ",
        "profSec1Title": "1. వ్యక్తిగత & లాగిన్ వివరాలు (Personal Details)",
        "profSec2Title": "2. బ్యాంక్ ఖాతా & UPI వివరాలు (Banking Details)",
        "profSec3Title": "3. ఆధార్ ధృవీకరణ & KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ ఆధార్ ధృవీకరించండి",
        "saveProfBtnText": "💾 ప్రొఫైల్ & బ్యాంక్ వివరాలను సేవ్ చేయండి",
        "kycVerifiedText": "✅ ఆధార్ ధృవీకరించబడింది (KYC Verified)",
        "kycPendingText": "⚠️ ఆధార్ ధృవీకరణ పెండింగ్‌లో ఉంది (KYC Pending)",
        "savedUserRoleFarmer": "🌾 నమోదిత రైతు",
        "savedUserRoleBuyer": "🛒 నమోదిత వ్యాపారి",
        "loginSwitchUserText": "మార్చండి (Switch)",
        "loginCreateNewPinText": "➕ కొత్త ఖాతా / పిన్ సృష్టించండి",
        "loginForgotPinText": "పిన్ మర్చిపోయారా? (Reset via OTP)",
        "loginJudgeDemoLabel": "న్యాయనిర్ణేత డెమో కోసం డైరెక్ట్ లాగిన్:",
        "quickPinFarmerDemoText": "🌾 రైతు డెమో (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 వ్యాపారి డెమో (PIN: 2222)",
        "loginFarmerDemoText": "🌾 రైతు డెమో",
        "loginBuyerDemoText": "🛒 వ్యాపారి డెమో",
        "loginFooterSecureText": "100% సురక్షిత అన్నపూర్ణ సేతు",
        "loginFooterModeText": "పిన్ / OTP లాగిన్",
        "loginChangeNumberText": "↺ మార్చండి",
        "loginVerifyOtpText": "ధృవీకరించండి & పిన్ సేవ్ చేయండి",
        "loginSuccessTitle": "లాగిన్ & పిన్ సెటప్ విజయవంతమైంది!",
        "loginSuccessHint": "✨ తదుపరిసారి మీరు మీ 4-అంకెల పిన్‌తో తక్షణమే లాగిన్ అవ్వవచ్చు!",
        "calcModalTitle": "లాభం & రవాణా కాలిక్యులేటర్",
        "calcMandiLabel": "మార్కెట్:",
        "calcRateLabel": "ధర",
        "calcCropQtyLabel": "పంట పరిమాణం:",
        "calcTransportLabel": "రవాణా వాహనం:",
        "calcGrossLabel": "మొత్తం అమ్మకం:",
        "calcFreightLabel": "అంచనా రవాణా ఖర్చు:",
        "calcNetEarnLabel": "నికర ఆదాయం:",
        "calcCloseBtnText": "వెనక్కి వెళ్ళండి",
        "chartModalTitle": "7 రోజుల ధర చరిత్ర",
        "chartCloseBtnText": "వెనక్కి వెళ్ళండి",
        "feedbackModalTitle": "పంట నాణ్యత సమీక్షలు",
        "feedbackReviewsHeader": "సమీక్షలు:",
        "feedbackGiveHeader": "ఫీడ్‌బ్యాక్ ఇవ్వండి:",
        "feedbackSubmitBtnText": "సమర్పించండి",
        "feedbackCloseBtnText": "వెనక్కి వెళ్ళండి",
        "cropPhotoModalTitle": "నిజమైన పంట ఫోటో ధృవీకరణ",
        "cropPhotoDoneBtnText": "సరే (Done)",
        "liveCameraModalTitle": "లైవ్ కెమెరాతో ఫోటో తీయండి",
        "liveCameraSwitchBtnText": "కెమెరా మార్చండి",
        "liveCameraCaptureBtnText": "📸 ఫోటో తీయండి",
        "liveCameraRetakeBtnText": "↺ మళ్ళీ తీయండి",
        "liveCameraSaveBtnText": "✓ ఫోటో సేవ్ చేయండి",
        "weatherDoneBtnText": "అర్థమైంది (Done)",
        "budgetDoneBtnText": "అర్థమైంది (Done)",
        "aboutUsDoneBtnText": "అర్థమైంది (Done)",
        "navMandisLabel": "మార్కెట్లు",
        "navCropsLabel": "ప్రధాన పంటలు",
        "agriToolsMenuHeader": "రైతు వ్యవసాయ సాధనాల మెనూ",
        "agriMenuWeatherTitle": "లైవ్ వాతావరణం & పంట సలహా",
        "agriMenuWeatherSub": "12 నెలల విత్తన & ఎరువుల క్యాలెండర్",
        "agriMenuBudgetTitle": "పంట బడ్జెట్ & ఖర్చు చార్ట్",
        "agriMenuBudgetSub": "ఖర్చు, కాలపరిమితి & నికర లాభం",
        "agriMenuCameraTitle": "లైవ్ కెమెరా పంట స్నాప్",
        "agriMenuCameraSub": "కెమెరాతో నేరుగా ఫోటో తీసి ధృవీకరించండి",
        "agriMenuOrdersTitle": "అందుకున్న ఆర్డర్‌లు & అంగీకారం",
        "agriMenuOrdersSub": "కొనుగోలుదారుల ఆర్డర్‌లను ఆమోదించండి & చెల్లింపులు చూడండి",
        "demoFarmerName": "రమేష్ కుమార్ (రైతు)",
        "demoBuyerName": "అగర్వాల్ ట్రేడర్స్ (వ్యాపారి)",
        "aiFloatingBtnTitle": "అన్నపూర్ణా AI సహచరుడు",
        "aiFloatingBtnSub": "చర్చ & వ్యవసాయ సలహా",
        "aiChatbotTitle": "అన్నపూర్ణా AI సహచరుడు (రైతు AI సలహాదారు)",
        "aiChatbotSub": "ChatGPT & స్మార్ట్ వ్యవసాయ విజ్ఞానకోశం",
        "aiOnlineBadge": "లైవ్",
        "aiInputPlaceholder": "మీ ప్రశ్న అడగండి లేదా మాట్లాడండి... (ధర, ఎరువు, ఆర్డర్)",
        "aiQuickPrompt1": "🌾 ఉత్తమ గోధుమ ధర?",
        "aiQuickPrompt2": "🧪 ఆవాల ఎరువుల చార్ట్?",
        "aiQuickPrompt3": "💳 ఆర్డర్ & చెల్లింపు?",
        "aiQuickPrompt4": "💸 రైతు DBT చెల్లింపు?",
        "aiTypingText": "అన్నపూర్ణా సహచరుడు ఆలోచిస్తున్నాడు..."
    },
    "ta": {
        "cropPhotoLabel": "பயிர் புகைப்படம் சரிபார்ப்பு",
        "viewPhotoBtn": "பார்",
        "liveCameraBtn": "லைவ் கேமரா",
        "changeFileBtn": "மாற்று",
        "fileBtn": "பதிவேற்று",
        "verifiedLotLabel": "✅ சரிபார்க்கப்பட்டது",
        "voiceInfoBtn": "🔊 தகவல் கேளுங்கள்",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 அறிவிப்புகள்",
        "notifEmpty": "புதிய அறிவிப்புகள் இல்லை",
        "notifCropAdded": "புதிய பயிர் சேர்க்கப்பட்டது",
        "notifVoicePlaying": "பயிர் தகவல் கேட்கப்படுகிறது",
        "notifClearAll": "அனைத்தையும் நீக்கு",
        "tickerText": "இன்றைய நேரடி மண்டி விலை மற்றும் பயிர் தரம் (Live Feed)",
        "tickerReviews": "சரிபார்க்கப்பட்ட மதிப்புரைகள்",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% கமிஷன்",
        "brandTitle": "அன்னபூர்ணா சேது",
        "brandTagline": "விவசாயியின் வியர்வையிலிருந்து... நியாயமான லாபம் வரை",
        "langBtn": "🌐 மொழி / Language ▾",
        "loginLangBtn": "🌐 மொழியைத் தேர்ந்தெடுக்கவும்",
        "aboutUsNavBtn": "ℹ️ எங்களை பற்றி",
        "howToUseBtn": "📖 வழிகாட்டி",
        "loginBtn": "உள்நுழைவு",
        "addCropBtn": "➕ புதிய பயிர்",
        "addCropMobile": "பயிர் சேர்க்க",
        "cropMenuBadge": "பயிர் மெனு",
        "allCropsLabel": "அனைத்து பயிர்கள்",
        "aboutUsModalTitle": "அன்னபூர்ணா சேது — எங்களை பற்றி",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "பயிர் & உர ஆலோசனை ➔",
        "weatherModalTitle": "வானிலை முன்னறிவிப்பு மற்றும் பயிர்-உர ஆலோசகர்",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "பயிர் சாகுபடி செலவு & பட்ஜெட் கால்குலேட்டர்",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "பயிரைத் தேர்ந்தெடுக்கவும் (Select Crop):",
        "budgetAreaLabel": "மொத்த விவசாய நிலம் (Farm Area):",
        "budgetDurationSub": "மொத்த காலம் (Duration)",
        "budgetTotalCostSub": "தேவையான பட்ஜெட் / மொத்த செலவு",
        "budgetGrossYieldSuffix": "குவிண்டால் மொத்த விளைச்சல்",
        "budgetRoiPrefix": "நிகர லாபம்",
        "budgetTableTitle": "ஏக்கருக்கு விரிவான செலவு விவரம் (Cost Breakdown):",
        "budgetTimelineTitle": "படிப்படியான நிதி தேவை (Phase-wise Cash Flow):",
        "budgetTipHeader": "செலவைக் குறைத்து லாபத்தை அதிகரிக்கும் வழிமுறைகள்:",
        "heroTagFarmer": "நியாயமான விலை • பயிர் தரம் • அதிகபட்ச லாபம்",
        "heroTitleFarmer": "பயிர் விலை மற்றும் தரத்தை ஒப்பிடுங்கள் - நியாயமான விலை, நம்பகமான வாங்குபவர்கள்!",
        "heroDescFarmer": "விவசாயிகளுக்கு உண்மையான சந்தை விலையும், வாங்குபவர்களுக்கு A-Grade தர மதிப்பீடும் கிடைக்கும்.",
        "heroTagBuyer": "🛒 மொத்த கொள்முதல் • சான்றளிக்கப்பட்ட தரம் • நேரடி விநியோகம்",
        "heroTitleBuyer": "மொத்த பயிர் கொள்முதல் போர்டல் - மண்டிகளிலிருந்து சிறந்த விலையில் வாங்குங்கள்!",
        "heroDescBuyer": "வணிகர்கள் நேரடியாக மண்டிகளிலிருந்து உயர் தர சான்றளிக்கப்பட்ட பயிர்களை மொத்தமாக வாங்கலாம்.",
        "m1Farmer": "நேரடி மண்டிகள்",
        "m1Buyer": "சரிபார்க்கப்பட்ட மண்டிகள்",
        "m2": "முக்கிய பயிர்கள்",
        "m3": "சராசரி தரம்",
        "m4Farmer": "வானிலை & பட்ஜெட்",
        "m4Buyer": "0% தரகு",
        "searchPlaceholder": "மண்டி, மாவட்டம் அல்லது பயிரைத் தேடுங்கள்...",
        "allStates": "அனைத்து மாநிலங்கள் (All States)",
        "sort1": "அதிகபட்ச விலை முதலில் (Highest Price)",
        "sort2": "⭐ சிறந்த தரம் (Highest Rating)",
        "sort3": "அருகிலுள்ள மண்டி (Nearest Distance)",
        "sort4": "குறைந்த விலை முதலில் (Lowest Price)",
        "secTitleFarmer": "கிடைக்கும் மண்டிகளின் ஒப்பீடு:",
        "secTitleBuyer": "மொத்த கொள்முதலுக்கு கிடைக்கும் இருப்பு:",
        "mandisCount": "மண்டிகள் கிடைத்தன",
        "topBadge": "🏆 இன்றைய அதிகபட்ச விலை",
        "topBadgeBuyer": "💎 உயர்தர சான்றளிக்கப்பட்ட இருப்பு",
        "modalPriceLabel": "இன்றைய மாதிரி விலை",
        "perQuintal": "/ குவிண்டால்",
        "rangeLabel": "வரம்பு",
        "arrivalLabel": "வரத்து",
        "distLabel": "தூரம்",
        "reviewsSuffix": "மதிப்புரைகள்",
        "calcBtn": "🧮 லாபத்தை கணக்கிடுங்கள்",
        "buyBtn": "🛒 இப்போது வாங்கவும்",
        "feedbackBtn": "தரம் & மதிப்புரைகள்",
        "agriMenuBtnTitle": "விவசாய சேவைகள் மெனு",
        "loginHeaderTitle": "விவசாயி & வாங்குபவர் உள்நுழைவு",
        "loginHeaderSub": "4-இலக்க PIN உள்நுழைவு & OTP பாதுகாப்பு",
        "quickPinLabel": "உங்கள் 4-இலக்க பாதுகாப்பு பின்னை (PIN) உள்ளிடவும்:",
        "quickPinBtn": "⚡ பின் மூலம் விரைவு உள்நுழைவு (Quick Login)",
        "loginWelcomeTitle": "அன்னபூர்ணா சேதுவிற்கு நல்வரவு!",
        "loginWelcomeDesc": "உங்கள் சுயவிவரம் மற்றும் 4-இலக்க பின்னை அமைக்கவும்:",
        "loginRoleLabel": "நீங்கள் யார் (Select Role): *",
        "loginRoleFarmer": "🌾 நான் விவசாயி (Farmer)",
        "loginRoleBuyer": "🛒 நான் வாங்குபவர் / வியாபாரி (Buyer)",
        "loginNameLabel": "முழு பெயர் (Full Name): *",
        "loginPhoneLabel": "மொபைல் எண் (Mobile Number): *",
        "loginStateLabel": "மாநிலம் (State): * (கட்டாயம்)",
        "loginAddressLabel": "முழு முகவரி / கிராமம் / கிடங்கு: *",
        "loginPinCreateLabel": "🔑 4-இலக்க உள்நுழைவு பின்னை உருவாக்கவும்: *",
        "loginSendOtpBtn": "📲 OTP அனுப்பி பின்னை அமைக்கவும்",
        "loginFarmerDemoBtn": "🌾 விவசாயி டெமோ (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 வியாபாரி டெமோ (PIN: 2222)",
        "loginOtpTitle": "புதிய OTP குறியீடு:",
        "loginOtpSub": "திரையில் உள்ள குறியீட்டை உள்ளிடவும்",
        "loginOtpSentTo": "OTP இந்த எண்ணுக்கு அனுப்பப்பட்டது:",
        "loginOtpInputLabel": "4-இலக்க OTP ஐ உள்ளிடவும்:",
        "loginChangeBtn": "↺ மாற்றவும்",
        "loginVerifyBtn": "சரிபார்த்து பின்னை சேமிக்கவும்",
        "loginBackBtn": "பின்செல்லவும்",
        "profileModalTitle": "சுயவிவரம், வங்கி கணக்கு & ஆதார் KYC",
        "profileModalSub": "கணக்கு எண், IFSC, UPI & ஆதார் சரிபார்ப்பு",
        "profSec1Title": "1. தனிப்பட்ட & உள்நுழைவு விவரங்கள் (Personal Details)",
        "profSec2Title": "2. வங்கி கணக்கு & UPI விவரங்கள் (Banking Details)",
        "profSec3Title": "3. ஆதார் சரிபார்ப்பு & KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ ஆதாரை சரிபார்க்கவும்",
        "saveProfBtnText": "💾 சுயவிவரம் & வங்கி விவரங்களை சேமிக்கவும்",
        "kycVerifiedText": "✅ ஆதார் சரிபார்க்கப்பட்டது (KYC Verified)",
        "kycPendingText": "⚠️ ஆதார் சரிபார்ப்பு நிலுவையில் உள்ளது (KYC Pending)",
        "savedUserRoleFarmer": "🌾 பதிவுசெய்த விவசாயி",
        "savedUserRoleBuyer": "🛒 பதிவுசெய்த வியாபாரி",
        "loginSwitchUserText": "மாற்றவும் (Switch)",
        "loginCreateNewPinText": "➕ புதிய கணக்கு / பின்னை உருவாக்கவும்",
        "loginForgotPinText": "பின்னை மறந்துவிட்டீர்களா? (Reset via OTP)",
        "loginJudgeDemoLabel": "நீதிபதி டெமோவிற்கான நேரடி உள்நுழைவு:",
        "quickPinFarmerDemoText": "🌾 விவசாயி டெமோ (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 வியாபாரி டெமோ (PIN: 2222)",
        "loginFarmerDemoText": "🌾 விவசாயி டெமோ",
        "loginBuyerDemoText": "🛒 வியாபாரி டெமோ",
        "loginFooterSecureText": "100% பாதுகாப்பான அன்னபூர்ணா சேது",
        "loginFooterModeText": "பின் / OTP உள்நுழைவு",
        "loginChangeNumberText": "↺ மாற்றவும்",
        "loginVerifyOtpText": "சரிபார்த்து பின்னை சேமிக்கவும்",
        "loginSuccessTitle": "உள்நுழைவு & பின் அமைப்பு வெற்றிகரமானது!",
        "loginSuccessHint": "✨ அடுத்த முறை உங்கள் 4-இலக்க பின் மூலம் உடனடியாக உள்நுழையலாம்!",
        "calcModalTitle": "லாபம் & போக்குவரத்து கால்குலேட்டர்",
        "calcMandiLabel": "சந்தை:",
        "calcRateLabel": "விலை",
        "calcCropQtyLabel": "பயிர் அளவு:",
        "calcTransportLabel": "போக்குவரத்து வாகனம்:",
        "calcGrossLabel": "மொத்த விற்பனை:",
        "calcFreightLabel": "மதிப்பிடப்பட்ட வாடகை:",
        "calcNetEarnLabel": "நிகர வருமானம்:",
        "calcCloseBtnText": "பின்செல்க",
        "chartModalTitle": "7 நாள் விலை வரலாறு",
        "chartCloseBtnText": "பின்செல்க",
        "feedbackModalTitle": "பயிர் தர மதிப்புரைகள்",
        "feedbackReviewsHeader": "மதிப்புரைகள்:",
        "feedbackGiveHeader": "கருத்து தெரிவிக்கவும்:",
        "feedbackSubmitBtnText": "சமர்ப்பிக்கவும்",
        "feedbackCloseBtnText": "பின்செல்க",
        "cropPhotoModalTitle": "உண்மையான பயிர் புகைப்பட சரிபார்ப்பு",
        "cropPhotoDoneBtnText": "சரி (Done)",
        "liveCameraModalTitle": "நேரலை கேமராவில் படம் எடுக்கவும்",
        "liveCameraSwitchBtnText": "கேமராவை மாற்றவும்",
        "liveCameraCaptureBtnText": "📸 படம் எடுக்கவும்",
        "liveCameraRetakeBtnText": "↺ மீண்டும் எடுக்கவும்",
        "liveCameraSaveBtnText": "✓ புகைப்படத்தை சேமிக்கவும்",
        "weatherDoneBtnText": "புரிந்தது (Done)",
        "budgetDoneBtnText": "புரிந்தது (Done)",
        "aboutUsDoneBtnText": "புரிந்தது (Done)",
        "navMandisLabel": "சந்தைகள்",
        "navCropsLabel": "முக்கிய பயிர்கள்",
        "agriToolsMenuHeader": "விவசாய கருவிகள் மெனு",
        "agriMenuWeatherTitle": "நேரலை வானிலை & பயிர் ஆலோசனை",
        "agriMenuWeatherSub": "12 மாத விதைப்பு & உரம் நாட்காட்டி",
        "agriMenuBudgetTitle": "பயிர் பட்ஜெட் & செலவு அட்டவணை",
        "agriMenuBudgetSub": "செலவு, காலம் & நிகர லாபம்",
        "agriMenuCameraTitle": "நேரலை கேமரா பயிர் படம்",
        "agriMenuCameraSub": "கேமராவிலிருந்து நேரடியாக படம் எடுத்து சரிபார்க்கவும்",
        "agriMenuOrdersTitle": "பெறப்பட்ட ஆர்டர்கள் & ஏற்பு",
        "agriMenuOrdersSub": "வாங்குபவர்களின் ஆர்டர்களை ஏற்கவும் & கட்டணங்களைப் பார்க்கவும்",
        "demoFarmerName": "ரமேஷ் குமார் (விவசாயி)",
        "demoBuyerName": "அக்ரவால் வர்த்தகர்கள் (வியாபாரி)",
        "aiFloatingBtnTitle": "அன்னபூர்ணா AI தோழன்",
        "aiFloatingBtnSub": "உரையாடல் & விவசாய ஆலோசனை",
        "aiChatbotTitle": "அன்னபூர்ணா AI தோழன் (விவசாயி AI ஆலோசகர்)",
        "aiChatbotSub": "ChatGPT & ஸ்மார்ட் விவசாய தகவல் தளம்",
        "aiOnlineBadge": "நேரலை",
        "aiInputPlaceholder": "உங்கள் கேள்வியைக் கேளுங்கள் அல்லது பேசுங்கள்... (விலை, உரம், ஆர்டர்)",
        "aiQuickPrompt1": "🌾 சிறந்த கோதுமை விலை?",
        "aiQuickPrompt2": "🧪 கடுகு உர அட்டவணை?",
        "aiQuickPrompt3": "💳 ஆர்டர் & கட்டணம்?",
        "aiQuickPrompt4": "💸 விவசாயி DBT பணம்?",
        "aiTypingText": "அன்னபூர்ணா தோழர் சிந்திக்கிறார்..."
    },
    "kn": {
        "cropPhotoLabel": "ಬೆಳೆ ಫೋಟೋ ಪರಿಶೀಲನೆ",
        "viewPhotoBtn": "ನೋಡಿ",
        "liveCameraBtn": "ಲೈವ್ ಕ್ಯಾಮೆರಾ",
        "changeFileBtn": "ಬದಲಿಸಿ",
        "fileBtn": "ಅಪ್‌ಲೋಡ್",
        "verifiedLotLabel": "✅ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
        "voiceInfoBtn": "🔊 ಮಾಹಿತಿ ಕೇಳಿ",
        "voiceInfoBtnShort": "🔊",
        "notifTitle": "🔔 ಅಧಿಸೂಚನೆಗಳು",
        "notifEmpty": "ಯಾವುದೇ ಹೊಸ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ",
        "notifCropAdded": "ಹೊಸ ಬೆಳೆ ಸೇರಿಸಲಾಗಿದೆ",
        "notifVoicePlaying": "ಬೆಳೆ ಮಾಹಿತಿ ಕೇಳಿಸಲಾಗುತ್ತಿದೆ",
        "notifClearAll": "ಎಲ್ಲಾ ತೆಗೆದುಹಾಕಿ",
        "tickerText": "ಇಂದಿನ ತಾಜಾ ಮಾರುಕಟ್ಟೆ ದರ ಮತ್ತು ಬೆಳೆ ಗುಣಮಟ್ಟ ಲೈವ್ ನವೀಕರಣ (Live Feed)",
        "tickerReviews": "ಪರಿಶೀಲಿಸಿದ ವಿಮರ್ಶೆಗಳು",
        "tickerHelp": "1800-180-1551",
        "tickerCommission": "0% ಕಮಿಷನ್",
        "brandTitle": "ಅನ್ನಪೂರ್ಣ ಸೇತು",
        "brandTagline": "ರೈತನ ಬೆವರಿನಿಂದ... ನ್ಯಾಯಯುತ ಲಾಭದವರೆಗಿನ ಸೇತು",
        "langBtn": "🌐 ಭಾಷೆ / Language ▾",
        "loginLangBtn": "🌐 ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        "aboutUsNavBtn": "ℹ️ ನಮ್ಮ ಬಗ್ಗೆ",
        "howToUseBtn": "📖 ಮಾರ್ಗದರ್ಶಿ",
        "loginBtn": "ಲಾಗಿನ್",
        "addCropBtn": "➕ ಹೊಸ ಬೆಳೆ",
        "addCropMobile": "ಬೆಳೆ ಸೇರಿಸಿ",
        "cropMenuBadge": "ಬೆಳೆ ಮೆನು",
        "allCropsLabel": "ಎಲ್ಲಾ ಬೆಳೆಗಳು",
        "aboutUsModalTitle": "ಅನ್ನಪೂರ್ಣ ಸೇತು — ನಮ್ಮ ಬಗ್ಗೆ",
        "aboutUsModalSub": "About AnnapurnaSetu • Agri-Tech Direct Platform",
        "weatherNavDesc": "ಬೆಳೆ & ಗೊಬ್ಬರ ಸಲಹೆ ➔",
        "weatherModalTitle": "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಮತ್ತು ಬೆಳೆ-ಗೊಬ್ಬರ ಸಲಹೆಗಾರ",
        "weatherModalSub": "Live Weather & Crop Sowing / Fertilizer Calendar",
        "budgetModalHeaderTitle": "ಬೆಳೆ ವೆಚ್ಚ, ಅವಧಿ ಮತ್ತು ಬಜೆಟ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
        "budgetModalHeaderSub": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
        "budgetCropSelectLabel": "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ (Select Crop):",
        "budgetAreaLabel": "ಒಟ್ಟು ಕೃಷಿ ಭೂಮಿ (Farm Area):",
        "budgetDurationSub": "ಒಟ್ಟು ಅವಧಿ (Duration)",
        "budgetTotalCostSub": "ಅಗತ್ಯವಿರುವ ಬಜೆಟ್ / ಒಟ್ಟು ವೆಚ್ಚ",
        "budgetGrossYieldSuffix": "ಕ್ವಿಂಟಾಲ್ ಒಟ್ಟು ಇಳುವರಿ",
        "budgetRoiPrefix": "ನಿವ್ವಳ ಲಾಭ",
        "budgetTableTitle": "ಪ್ರತಿ ಎಕರೆಗೆ ವಿವರವಾದ ವೆಚ್ಚ ಪಟ್ಟಿ (Cost Breakdown):",
        "budgetTimelineTitle": "ಹಂತ ಹಂತವಾಗಿ ಬೇಕಾಗುವ ಹಣ (Phase-wise Cash Flow):",
        "budgetTipHeader": "ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಿ ಲಾಭ ಹೆಚ್ಚಿಸುವ ತಜ್ಞರ ಸಲಹೆಗಳು:",
        "heroTagFarmer": "ನ್ಯಾಯಯುತ ಬೆಲೆ • ಬೆಳೆ ಗುಣಮಟ್ಟ • ಗರಿಷ್ಠ ಲಾಭ",
        "heroTitleFarmer": "ಬೆಳೆ ದರ ಮತ್ತು ಗುಣಮಟ್ಟವನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ - ಸೂಕ್ತ ಬೆಲೆ, ವಿಶ್ವಾಸಾರ್ಹ ಖರೀದಿದಾರರು!",
        "heroDescFarmer": "ರೈತರಿಗೆ ಮಾರುಕಟ್ಟೆಯ ನೈಜ ಬೆಲೆ ಮತ್ತು ಖರೀದಿದಾರರಿಗೆ A-Grade ಗುಣಮಟ್ಟದ ರೇಟಿಂಗ್ ಸಿಗುತ್ತದೆ.",
        "heroTagBuyer": "🛒 ಸಗಟು ಖರೀದಿ • ಪ್ರಮಾಣೀಕೃತ ಗುಣಮಟ್ಟ • ನೇರ ವಿತರಣೆ",
        "heroTitleBuyer": "ಸಗಟು ಬೆಳೆ ಖರೀದಿ ಪೋರ್ಟಲ್ - ಮಾರುಕಟ್ಟೆಯಿಂದ ನೇರವಾಗಿ ಉತ್ತಮ ಬೆಲೆಗೆ ಖರೀದಿಸಿ!",
        "heroDescBuyer": "ವ್ಯಾಪಾರಿಗಳು ನೇರವಾಗಿ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಪ್ರಮಾಣೀಕೃತ ಬೆಳೆಗಳನ್ನು ಸಗಟು ದರದಲ್ಲಿ ಖರೀದಿಸಬಹುದು.",
        "m1Farmer": "ಲೈವ್ ಮಾರುಕಟ್ಟೆಗಳು",
        "m1Buyer": "ಪರಿಶೀಲಿಸಿದ ಮಾರುಕಟ್ಟೆಗಳು",
        "m2": "ಪ್ರಮುಖ ಬೆಳೆಗಳು",
        "m3": "ಸರಾಸರಿ ಗುಣಮಟ್ಟ",
        "m4Farmer": "ಹವಾಮಾನ & ಬಜೆಟ್",
        "m4Buyer": "0% ದಲ್ಲಾಳಿ ಶುಲ್ಕ",
        "searchPlaceholder": "ಮಾರುಕಟ್ಟೆ, ಜಿಲ್ಲೆ ಅಥವಾ ಬೆಳೆಯನ್ನು ಹುಡುಕಿ...",
        "allStates": "ಎಲ್ಲಾ ರಾಜ್ಯಗಳು (All States)",
        "sort1": "ಗರಿಷ್ಠ ಬೆಲೆ ಮೊದಲು (Highest Price)",
        "sort2": "⭐ ಉತ್ತಮ ಗುಣಮಟ್ಟ (Highest Rating)",
        "sort3": "ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ (Nearest Distance)",
        "sort4": "ಕಡಿಮೆ ಬೆಲೆ ಮೊದಲು (Lowest Price)",
        "secTitleFarmer": "ಲಭ್ಯವಿರುವ ಮಾರುಕಟ್ಟೆಗಳ ಹೋಲಿಕೆ:",
        "secTitleBuyer": "ಸಗಟು ಖರೀದಿಗೆ ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು:",
        "mandisCount": "ಮಾರುಕಟ್ಟೆಗಳು ಸಿಕ್ಕಿವೆ",
        "topBadge": "🏆 ಇಂದಿನ ಗರಿಷ್ಠ ಬೆಲೆ",
        "topBadgeBuyer": "💎 ಉನ್ನತ ಗುಣಮಟ್ಟದ ಪರಿಶೀಲಿಸಿದ ದಾಸ್ತಾನು",
        "modalPriceLabel": "ಇಂದಿನ ಮಾದರಿ ದರ",
        "perQuintal": "/ ಕ್ವಿಂಟಾಲ್",
        "rangeLabel": "ಮಿತಿ",
        "arrivalLabel": "ಆವಕ",
        "distLabel": "ದೂರ",
        "reviewsSuffix": "ವಿಮರ್ಶೆಗಳು",
        "calcBtn": "🧮 ಲಾಭ ಲೆಕ್ಕ ಹಾಕಿ",
        "buyBtn": "🛒 ಈಗಲೇ ಖರೀದಿಸಿ",
        "feedbackBtn": "ಗುಣಮಟ್ಟ & ವಿಮರ್ಶೆಗಳು",
        "agriMenuBtnTitle": "ಕೃಷಿ ಸೇವೆಗಳ ಮೆನು",
        "loginHeaderTitle": "ರೈತ ಮತ್ತು ಖರೀದಿದಾರರ ಲಾಗಿನ್",
        "loginHeaderSub": "4-ಅಂಕಿಯ PIN ಲಾಗಿನ್ ಮತ್ತು OTP ಭದ್ರತೆ",
        "quickPinLabel": "ನಿಮ್ಮ 4-ಅಂಕಿಯ ಭದ್ರತಾ ಪಿನ್ (PIN) ನಮೂದಿಸಿ:",
        "quickPinBtn": "⚡ ಪಿನ್ ಮೂಲಕ ತ್ವರಿತ ಲಾಗಿನ್ (Quick Login)",
        "loginWelcomeTitle": "ಅನ್ನಪೂರ್ಣ ಸೇತುಗೆ ಸ್ವಾಗತ!",
        "loginWelcomeDesc": "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮತ್ತು 4-ಅಂಕಿಯ ಲಾಗಿನ್ ಪಿನ್ ಹೊಂದಿಸಿ:",
        "loginRoleLabel": "ನೀವು ಯಾರು (Select Role): *",
        "loginRoleFarmer": "🌾 ನಾನು ರೈತ (Farmer)",
        "loginRoleBuyer": "🛒 ನಾನು ವ್ಯಾಪಾರಿ / ಖರೀದಿದಾರ (Buyer)",
        "loginNameLabel": "ಪೂರ್ಣ ಹೆಸರು (Full Name): *",
        "loginPhoneLabel": "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (Mobile Number): *",
        "loginStateLabel": "ರಾಜ್ಯ (State): * (ಕಡ್ಡಾಯ)",
        "loginAddressLabel": "ಪೂರ್ಣ ವಿಳಾಸ / ಗ್ರಾಮ / ಗೋದಾಮು: *",
        "loginPinCreateLabel": "🔑 4-ಅಂಕಿಯ ಲಾಗಿನ್ ಪಿನ್ ರಚಿಸಿ: *",
        "loginSendOtpBtn": "📲 OTP ಕಳುಹಿಸಿ ಮತ್ತು ಪಿನ್ ಹೊಂದಿಸಿ",
        "loginFarmerDemoBtn": "🌾 ರೈತ ಡೆಮೊ (PIN: 1111)",
        "loginBuyerDemoBtn": "🛒 ವ್ಯಾಪಾರಿ ಡೆಮೊ (PIN: 2222)",
        "loginOtpTitle": "ಹೊಸ OTP ಕೋಡ್:",
        "loginOtpSub": "ಪರದೆಯ ಮೇಲೆ ತೋರಿಸಿರುವ ಕೋಡ್ ನಮೂದಿಸಿ",
        "loginOtpSentTo": "OTP ಈ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ:",
        "loginOtpInputLabel": "4-ಅಂಕಿಯ OTP ನಮೂದಿಸಿ:",
        "loginChangeBtn": "↺ ಬದಲಾಯಿಸಿ",
        "loginVerifyBtn": "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪಿನ್ ಉಳಿಸಿ",
        "loginBackBtn": "ಹಿಂದೆ ಹೋಗಿ",
        "profileModalTitle": "ಪ್ರೊಫೈಲ್, ಬ್ಯಾಂಕ್ ಖಾತೆ & ಆಧಾರ್ KYC",
        "profileModalSub": "ಖಾತೆ ಸಂಖ್ಯೆ, IFSC, UPI & ಆಧಾರ್ ಪರಿಶೀಲನೆ",
        "profSec1Title": "1. ವೈಯಕ್ತಿಕ ಮತ್ತು ಲಾಗಿನ್ ವಿವರಗಳು (Personal Details)",
        "profSec2Title": "2. ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು UPI ವಿವರಗಳು (Banking Details)",
        "profSec3Title": "3. ಆಧಾರ್ ಪರಿಶೀಲನೆ & KYC (Aadhaar Verification)",
        "verifyAadhaarBtnText": "🛡️ ಆಧಾರ್ ಪರಿಶೀಲಿಸಿ",
        "saveProfBtnText": "💾 ಪ್ರೊಫೈಲ್ & ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಉಳಿಸಿ",
        "kycVerifiedText": "✅ ಆಧಾರ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ (KYC Verified)",
        "kycPendingText": "⚠️ ಆಧಾರ್ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ (KYC Pending)",
        "savedUserRoleFarmer": "🌾 ನೋಂದಾಯಿತ ರೈತ",
        "savedUserRoleBuyer": "🛒 ನೋಂದಾಯಿತ ವ್ಯಾಪಾರಿ",
        "loginSwitchUserText": "ಬದಲಾಯಿಸಿ (Switch)",
        "loginCreateNewPinText": "➕ ಹೊಸ ಖಾತೆ / ಪಿನ್ ರಚಿಸಿ",
        "loginForgotPinText": "ಪಿನ್ ಮರೆತಿರುವಿರಾ? (Reset via OTP)",
        "loginJudgeDemoLabel": "ತೀರ್ಪುಗಾರರ ಡೆಮೊಗಾಗಿ ನೇರ ಲಾಗಿನ್:",
        "quickPinFarmerDemoText": "🌾 ರೈತ ಡೆಮೊ (PIN: 1111)",
        "quickPinBuyerDemoText": "🛒 ವ್ಯಾಪಾರಿ ಡೆಮೊ (PIN: 2222)",
        "loginFarmerDemoText": "🌾 ರೈತ ಡೆಮೊ",
        "loginBuyerDemoText": "🛒 ವ್ಯಾಪಾರಿ ಡೆಮೊ",
        "loginFooterSecureText": "100% ಸುರಕ್ಷಿತ ಅನ್ನಪೂರ್ಣ ಸೇತು",
        "loginFooterModeText": "ಪಿನ್ / OTP ಲಾಗಿನ್",
        "loginChangeNumberText": "↺ ಬದಲಾಯಿಸಿ",
        "loginVerifyOtpText": "ಪರಿಶೀಲಿಸಿ & ಪಿನ್ ಉಳಿಸಿ",
        "loginSuccessTitle": "ಲಾಗಿನ್ & ಪಿನ್ ಸೆಟಪ್ ಯಶಸ್ವಿಯಾಗಿದೆ!",
        "loginSuccessHint": "✨ ಮುಂದಿನ ಬಾರಿ ನಿಮ್ಮ 4-ಅಂಕಿಯ ಪಿನ್‌ನೊಂದಿಗೆ ತಕ್ಷಣವೇ ಲಾಗಿನ್ ಆಗಬಹುದು!",
        "calcModalTitle": "ಲಾಭ & ಸಾರಿಗೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
        "calcMandiLabel": "ಮಾರುಕಟ್ಟೆ:",
        "calcRateLabel": "ದರ",
        "calcCropQtyLabel": "ಬೆಳೆ ಪ್ರಮಾಣ:",
        "calcTransportLabel": "ಸಾರಿಗೆ ವಾಹನ:",
        "calcGrossLabel": "ಒಟ್ಟು ಮಾರಾಟ:",
        "calcFreightLabel": "ಅಂದಾಜು ಬಾಡಿಗೆ:",
        "calcNetEarnLabel": "ನಿವ್ವಳ ಗಳಿಕೆ:",
        "calcCloseBtnText": "ಹಿಂದೆ ಹೋಗಿ",
        "chartModalTitle": "7 ದಿನಗಳ ಬೆಲೆ ಇತಿಹಾಸ",
        "chartCloseBtnText": "ಹಿಂದೆ ಹೋಗಿ",
        "feedbackModalTitle": "ಬೆಳೆ ಗುಣಮಟ್ಟದ ವಿಮರ್ಶೆಗಳು",
        "feedbackReviewsHeader": "ವಿಮರ್ಶೆಗಳು:",
        "feedbackGiveHeader": "ಅಭಿಪ್ರಾಯ ನೀಡಿ:",
        "feedbackSubmitBtnText": "ಸಲ್ಲಿಸಿ",
        "feedbackCloseBtnText": "ಹಿಂದೆ ಹೋಗಿ",
        "cropPhotoModalTitle": "ನಿಜವಾದ ಬೆಳೆ ಫೋಟೋ ಪರಿಶೀಲನೆ",
        "cropPhotoDoneBtnText": "ಸರಿ (Done)",
        "liveCameraModalTitle": "ಲೈವ್ ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ",
        "liveCameraSwitchBtnText": "ಕ್ಯಾಮೆರಾ ಬದಲಾಯಿಸಿ",
        "liveCameraCaptureBtnText": "📸 ಫೋಟೋ ತೆಗೆಯಿರಿ",
        "liveCameraRetakeBtnText": "↺ ಮತ್ತೆ ತೆಗೆದುಕೊಳ್ಳಿ",
        "liveCameraSaveBtnText": "✓ ಫೋಟೋ ಉಳಿಸಿ",
        "weatherDoneBtnText": "ತಿಳಿಯಿತು (Done)",
        "budgetDoneBtnText": "ತಿಳಿಯಿತು (Done)",
        "aboutUsDoneBtnText": "ತಿಳಿಯಿತು (Done)",
        "navMandisLabel": "ಮಾರುಕಟ್ಟೆಗಳು",
        "navCropsLabel": "ಪ್ರಮುಖ ಬೆಳೆಗಳು",
        "agriToolsMenuHeader": "ರೈತ ಕೃಷಿ ಪರಿಕರಗಳ ಮೆನು",
        "agriMenuWeatherTitle": "ಲೈವ್ ಹವಾಮಾನ & ಬೆಳೆ ಸಲಹೆ",
        "agriMenuWeatherSub": "12 ತಿಂಗಳ ಬಿತ್ತನೆ & ರಸಗೊಬ್ಬರ ಕ್ಯಾಲೆಂಡರ್",
        "agriMenuBudgetTitle": "ಬೆಳೆ ಬಜೆಟ್ & ವೆಚ್ಚದ ಚಾರ್ಟ್",
        "agriMenuBudgetSub": "ವೆಚ್ಚ, ಅವಧಿ & ನಿವ್ವಳ ಲಾಭ",
        "agriMenuCameraTitle": "ಲೈವ್ ಕ್ಯಾಮೆರಾ ಬೆಳೆ ಸ್ನ್ಯಾಪ್",
        "agriMenuCameraSub": "ಕ್ಯಾಮೆರಾದಿಂದ ನೇರವಾಗಿ ಫೋಟೋ ತೆಗೆದು ಪರಿಶೀಲಿಸಿ",
        "agriMenuOrdersTitle": "ಸ್ವೀಕರಿಸಿದ ಆದೇಶಗಳು & ಒಪ್ಪಿಗೆ",
        "agriMenuOrdersSub": "ಖರೀದಿದಾರರ ಆದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸಿ & ಪಾವತಿಗಳನ್ನು ನೋಡಿ",
        "demoFarmerName": "ರಮೇಶ್ ಕುಮಾರ್ (ರೈತ)",
        "demoBuyerName": "ಅಗ್ರವಾಲ್ ಟ್ರೇಡರ್ಸ್ (ವ್ಯಾಪಾರಿ)",
        "aiFloatingBtnTitle": "ಅನ್ನಪೂರ್ಣ AI ಸಂಗಾತಿ",
        "aiFloatingBtnSub": "ಮಾತುಕತೆ & ಕೃಷಿ ಸಲಹೆ",
        "aiChatbotTitle": "ಅನ್ನಪೂರ್ಣ AI ಸಂಗಾತಿ (ರೈತ AI ಸಲಹೆಗಾರ)",
        "aiChatbotSub": "ChatGPT & ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಜ್ಞಾನಕೋಶ",
        "aiOnlineBadge": "ಲೈವ್",
        "aiInputPlaceholder": "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ಮಾತನಾಡಿ... (ದರ, ಗೊಬ್ಬರ, ಆದೇಶ)",
        "aiQuickPrompt1": "🌾 ಅತ್ಯುತ್ತಮ ಗೋಧಿ ದರ?",
        "aiQuickPrompt2": "🧪 ಸಾಸಿವೆ ಗೊಬ್ಬರ ಚಾರ್ಟ್?",
        "aiQuickPrompt3": "💳 ಆದೇಶ & ಪಾವತಿ?",
        "aiQuickPrompt4": "💸 ರೈತ DBT ಪಾವತಿ?",
        "aiTypingText": "ಅನ್ನಪೂರ್ಣ ಸಂಗಾತಿ ಯೋಚಿಸುತ್ತಿದ್ದಾರೆ..."
    }
};

// -------------------------------------------------------------
// 3. PAGE INITIALIZATION (CHECK SAVED PIN & LOAD WEATHER)
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // Restore Saved Language Preference
    try {
        const savedLang = localStorage.getItem('annapurna_lang');
        if (savedLang && DICT[savedLang]) {
            currentLang = savedLang;
        }
    } catch(e) {}

    updateLanguageUI();
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
    if (typeof translateDOM === 'function') translateDOM(currentLang);
    
    // Auto-detect User's Real Live Location via GPS (non-blocking)
    detectUserLiveLocation(false);

    // Check if user already registered & has PIN in localStorage -> Show PIN entering screen first
    const savedUserJson = localStorage.getItem('annapurna_user');
    if (savedUserJson) {
        try {
            const savedUser = JSON.parse(savedUserJson);
            if (savedUser && savedUser.pin) {
                if (savedUser.state && WEATHER_LOCATIONS[savedUser.state]) {
                    currentWeatherState = savedUser.state;
                }
                showPinLoginView(savedUser);
                openModal('loginModal');
                return;
            }
        } catch (e) {
            console.error("Storage parse error", e);
        }
    }

    // Default to registration view on first visit
    showRegistrationView();
    openModal('loginModal');

    // Default to registration view
    showRegistrationView();
});

// -------------------------------------------------------------
// 4. LIVE WEATHER ENGINE (GPS Location Auto-Detect + Open-Meteo API)
// -------------------------------------------------------------
let isGpsLocationActive = false;

// 1. Detect User's Real-Time GPS Location
function detectUserLiveLocation(isUserInitiated = false) {
    const gpsBtn = document.getElementById('gpsDetectBtn');
    const gpsBtnText = document.getElementById('gpsBtnText');
    const gpsIcon = document.getElementById('gpsBtnIcon');

    if (!navigator.geolocation) {
        if (isUserInitiated) {
            alert(currentLang === 'hi' ? "आपके ब्राउज़र में GPS लोकेशन सपोर्ट नहीं है।" : "GPS Geolocation is not supported by your browser.");
        }
        fetchRealOrSimulatedWeather(currentWeatherState);
        return;
    }

    if (gpsBtnText) gpsBtnText.innerText = (currentLang === 'hi') ? "📡 GPS खोज रहे हैं..." : "📡 Detecting GPS...";
    if (gpsIcon) gpsIcon.className = "fa-solid fa-spinner fa-spin text-amber-300";

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            let detectedCity = "आपकी लोकेशन (Live Location)";
            let detectedState = currentWeatherState;

            // Reverse Geocode City & State name
            try {
                const geoUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
                const geoRes = await fetch(geoUrl, { cache: 'no-store' });
                if (geoRes.ok) {
                    const geoData = await geoRes.json();
                    if (geoData) {
                        detectedCity = geoData.locality || geoData.city || geoData.principalSubdivision || "स्थानीय क्षेत्र";
                        detectedState = geoData.principalSubdivision || currentWeatherState;
                    }
                }
            } catch (e) {
                console.log("Reverse geocode fallback", e);
            }

            await fetchWeatherByCoordinates(lat, lon, detectedCity, detectedState);
            isGpsLocationActive = true;

            const gpsBadge = document.getElementById('gpsStatusBadge');
            if (gpsBadge) gpsBadge.classList.remove('hidden');

            if (gpsBtnText) gpsBtnText.innerText = (currentLang === 'hi') ? "📍 लाइव GPS एक्टिव" : "📍 Live GPS Active";
            if (gpsIcon) gpsIcon.className = "fa-solid fa-location-crosshairs text-amber-300";

            if (isUserInitiated) {
                const msg = (currentLang === 'hi') 
                    ? `✅ आपकी सटीक लाइव लोकेशन (${detectedCity}, ${detectedState}) का ताज़ा मौसम व फसल सलाह लोड हो गया है!`
                    : `✅ Live weather & agri-advisory for your exact location (${detectedCity}, ${detectedState}) updated!`;
                alert(msg);
            }
        },
        (error) => {
            console.log("GPS Location permission denied or error:", error.message);
            if (gpsBtnText) gpsBtnText.innerText = (currentLang === 'hi') ? "📍 लाइव GPS लोकेशन" : "📍 Live GPS Location";
            if (gpsIcon) gpsIcon.className = "fa-solid fa-location-crosshairs text-amber-300";

            if (isUserInitiated) {
                const errMsg = (currentLang === 'hi') 
                    ? "लोकेशन एक्सेस नहीं मिला। कृपया ब्राउज़र में Location Permission Allow करें या नीचे दिए गए ड्रॉपडाउन से अपना राज्य चुनें।" 
                    : "Location access denied. Please allow location permissions in browser or select your state from dropdown.";
                alert(errMsg);
            }
            fetchRealOrSimulatedWeather(currentWeatherState);
        },
        { timeout: 7000, enableHighAccuracy: true }
    );
}

// 2. Fetch Live Weather by Exact GPS Coordinates (Works anywhere in India)
async function fetchWeatherByCoordinates(lat, lon, cityName, stateName) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`;
        const res = await fetch(url, { cache: 'no-store' });
        if (res.ok) {
            const data = await res.json();
            if (data && data.current) {
                const cur = data.current;
                const temp = Math.round(cur.temperature_2m);
                const humidity = Math.round(cur.relative_humidity_2m);
                const rain = Math.round(cur.precipitation * 10);
                const wind = Math.round(cur.wind_speed_10m);
                const wCode = cur.weather_code;
                const weatherInfo = parseWeatherCode(wCode);

                currentWeatherState = stateName || currentWeatherState;
                currentWeatherData = {
                    city: cityName,
                    temp: temp,
                    humidity: humidity,
                    condition: weatherInfo.en,
                    conditionHi: weatherInfo.hi,
                    icon: weatherInfo.icon,
                    rainProb: Math.min(100, Math.max(20, rain > 0 ? 80 : 15)),
                    wind: wind || 12,
                    alertHi: generateAgriAlert(temp, humidity, rain > 0 ? 75 : 20, 'hi'),
                    alertEn: generateAgriAlert(temp, humidity, rain > 0 ? 75 : 20, 'en')
                };

                // Match and sync state select dropdown if present
                const stateSelect = document.getElementById('weatherStateSelect');
                if (stateSelect) {
                    for (let opt of stateSelect.options) {
                        if (stateName.toLowerCase().includes(opt.value.toLowerCase()) || opt.value.toLowerCase().includes(stateName.toLowerCase())) {
                            stateSelect.value = opt.value;
                            break;
                        }
                    }
                }

                updateWeatherNavDisplay();
                updateWeatherModalContent();
                return;
            }
        }
    } catch (e) {
        console.log("Coordinate weather fetch error, fallback to state", e);
    }
    fetchRealOrSimulatedWeather(currentWeatherState);
}

// 3. Fallback Weather by State
async function fetchRealOrSimulatedWeather(stateName) {
    const loc = WEATHER_LOCATIONS[stateName] || WEATHER_LOCATIONS["Madhya Pradesh"];
    currentWeatherState = stateName;
    isGpsLocationActive = false;

    const gpsBadge = document.getElementById('gpsStatusBadge');
    if (gpsBadge) gpsBadge.classList.add('hidden');

    // Set initial fallback values immediately
    currentWeatherData = {
        city: loc.city,
        temp: loc.temp,
        humidity: loc.humidity,
        condition: loc.condition,
        conditionHi: loc.conditionHi,
        icon: getWeatherIconFromCode(0),
        rainProb: loc.rainProb,
        wind: loc.wind,
        alertHi: generateAgriAlert(loc.temp, loc.humidity, loc.rainProb, 'hi'),
        alertEn: generateAgriAlert(loc.temp, loc.humidity, loc.rainProb, 'en')
    };

    updateWeatherNavDisplay();

    // Try live Open-Meteo Free API fetch
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`;
        const res = await fetch(url, { cache: 'no-store' });
        if (res.ok) {
            const data = await res.json();
            if (data && data.current) {
                const cur = data.current;
                const temp = Math.round(cur.temperature_2m);
                const humidity = Math.round(cur.relative_humidity_2m);
                const rain = Math.round(cur.precipitation * 10);
                const wind = Math.round(cur.wind_speed_10m);
                const wCode = cur.weather_code;

                const weatherInfo = parseWeatherCode(wCode);

                currentWeatherData = {
                    city: loc.city,
                    temp: temp,
                    humidity: humidity,
                    condition: weatherInfo.en,
                    conditionHi: weatherInfo.hi,
                    icon: weatherInfo.icon,
                    rainProb: Math.min(100, Math.max(loc.rainProb, rain > 0 ? 80 : 15)),
                    wind: wind || loc.wind,
                    alertHi: generateAgriAlert(temp, humidity, rain > 0 ? 75 : loc.rainProb, 'hi'),
                    alertEn: generateAgriAlert(temp, humidity, rain > 0 ? 75 : loc.rainProb, 'en')
                };

                updateWeatherNavDisplay();
            }
        }
    } catch (err) {
        console.log("Using local real-simulation weather data for", stateName);
    }
}

function parseWeatherCode(code) {
    if (code === 0) return { hi: "☀️ साफ व चमकदार धूप", en: "Clear Sunny Sky", icon: "☀️" };
    if (code >= 1 && code <= 3) return { hi: "⛅ आंशिक बादल", en: "Partly Cloudy", icon: "⛅" };
    if (code >= 45 && code <= 48) return { hi: "🌫️ सुबह का कोहरा", en: "Foggy Morning", icon: "🌫️" };
    if (code >= 51 && code <= 55) return { hi: "🌦️ हल्की बूंदाबांदी", en: "Light Drizzle", icon: "🌦️" };
    if (code >= 61 && code <= 65) return { hi: "🌧️ मध्यम से तेज बारिश", en: "Rain Showers", icon: "🌧️" };
    if (code >= 80 && code <= 82) return { hi: "⛈️ आंधी व तेज फुहारें", en: "Thunderstorm Showers", icon: "⛈️" };
    return { hi: "🌤️ सुहावना मौसम", en: "Pleasant", icon: "🌤️" };
}

function getWeatherIconFromCode(code) {
    if (code === 0) return "☀️";
    if (code >= 60) return "🌧️";
    return "⛅";
}

// Generate dynamic farmer advisory based on real weather conditions
function generateAgriAlert(temp, humidity, rainProb, lang = 'hi') {
    if (rainProb >= 50) {
        return (lang === 'hi') 
            ? "🌧️ आज बारिश की संभावना 50%+ है: कीटनाशक छिड़काव व यूरिया टॉप-ड्रेसिंग 2 दिन टालें। खेत की जल-निकासी नालियां साफ रखें!"
            : "🌧️ Rain probability 50%+: Postpone pesticide spray and Urea top-dressing. Keep field drainage channels clear!";
    }
    if (temp >= 33 && humidity <= 50) {
        return (lang === 'hi')
            ? "☀️ तेज धूप व शुष्क मौसम: शाम को हल्की सिंचाई दें। कंद व दाना भराव के लिए 0:52:34 का स्प्रे करें।"
            : "☀️ Hot & Dry weather: Apply light irrigation in evening. Spray 0:52:34 for grain filling.";
    }
    return (lang === 'hi')
        ? "🌤️ मौसम फसल वृद्धि व खाद डालने के लिए अनुकूल है। सुबह के समय DAP व यूरिया बेसल डोज दें।"
        : "🌤️ Favorable weather for crop growth and fertilization. Apply basal DAP & Urea during morning.";
}

function updateWeatherNavDisplay() {
    const tempEl = document.getElementById('navWeatherTemp');
    const cityEl = document.getElementById('navWeatherCity');
    const descEl = document.getElementById('navWeatherDesc');
    const iconEl = document.getElementById('navWeatherIcon');

    const tempMobileEl = document.getElementById('navWeatherTempMobile');
    const iconMobileEl = document.getElementById('navWeatherIconMobile');

    if (tempEl) tempEl.innerText = `${currentWeatherData.temp}°C`;
    if (cityEl) cityEl.innerText = currentWeatherData.city;
    if (iconEl) iconEl.innerText = currentWeatherData.icon;
    if (descEl) {
        const cond = (currentLang === 'hi') ? currentWeatherData.conditionHi : currentWeatherData.condition;
        descEl.innerText = `${cond} | ${DICT[currentLang].weatherNavDesc}`;
    }

    if (tempMobileEl) tempMobileEl.innerText = `${currentWeatherData.temp}°C सलाह`;
    if (iconMobileEl) iconMobileEl.innerText = currentWeatherData.icon;
}

// -------------------------------------------------------------
// 5. WEATHER & AGRI-ADVISORY MODAL CONTROLLER
// -------------------------------------------------------------
function openWeatherModal() {
    // Populate location select
    const stateSelect = document.getElementById('weatherStateSelect');
    if (stateSelect) stateSelect.value = currentWeatherState;

    updateWeatherModalContent();

    // Default to current month (August = index 7)
    const curMonthIndex = new Date().getMonth();
    const monthSelect = document.getElementById('calendarMonthSelect');
    if (monthSelect) monthSelect.value = String(curMonthIndex);
    renderCalendarMonth(curMonthIndex);

    openModal('weatherModal');
}

function changeWeatherLocation(stateName) {
    currentWeatherState = stateName;
    fetchRealOrSimulatedWeather(stateName).then(() => {
        updateWeatherModalContent();
    });
}

function updateWeatherModalContent() {
    const locDisplay = document.getElementById('weatherLocationDisplay');
    if (locDisplay) locDisplay.innerText = `📍 ${currentWeatherData.city}, ${currentWeatherState}`;

    const iconCard = document.getElementById('weatherCardIcon');
    const tempCard = document.getElementById('weatherCardTemp');
    const condCard = document.getElementById('weatherCardCondition');
    const humCard = document.getElementById('weatherCardHumidity');
    const rainCard = document.getElementById('weatherCardRain');
    const windCard = document.getElementById('weatherCardWind');
    const alertText = document.getElementById('dynamicWeatherAlertText');

    if (iconCard) iconCard.innerText = currentWeatherData.icon;
    if (tempCard) tempCard.innerText = `${currentWeatherData.temp}°C`;
    if (condCard) condCard.innerText = (currentLang === 'hi') ? currentWeatherData.conditionHi : currentWeatherData.condition;
    if (humCard) humCard.innerText = `${currentWeatherData.humidity}%`;
    if (rainCard) rainCard.innerText = `${currentWeatherData.rainProb}%`;
    if (windCard) windCard.innerText = `${currentWeatherData.wind} km/h`;
    
    if (alertText) {
        alertText.innerText = (currentLang === 'hi') ? currentWeatherData.alertHi : currentWeatherData.alertEn;
    }
}

function renderCalendarMonth(monthIdx) {
    const monthData = MONTHLY_AGRI_CALENDAR.find(m => m.monthIndex === monthIdx) || MONTHLY_AGRI_CALENDAR[7];
    const container = document.getElementById('calendarMonthCard');
    if (!container) return;

    const isHi = (currentLang === 'hi');
    const name = isHi ? monthData.nameHi : monthData.nameEn;
    const season = isHi ? monthData.seasonHi : monthData.seasonEn;
    const sowing = isHi ? monthData.sowingHi : monthData.sowingEn;
    const fertilizer = isHi ? monthData.fertilizerHi : monthData.fertilizerEn;
    const tip = monthData.weatherTipHi;

    container.innerHTML = `
        <div class="flex items-center justify-between border-b border-sand-200 pb-2">
            <div>
                <h6 class="text-sm font-black text-sage-950">${name}</h6>
                <div class="text-[11px] text-sand-700 font-bold mt-0.5">${season}</div>
            </div>
            <span class="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full">
                🌾 ${isHi ? 'कृषि सलाह' : 'Agri Advice'}
            </span>
        </div>

        <div class="space-y-2 text-xs">
            <div class="bg-white border border-sand-200 rounded-xl p-2.5 shadow-sm">
                <div class="text-[11px] font-black text-sage-900 flex items-center gap-1.5 mb-1">
                    <span>🌱</span>
                    <span>${isHi ? 'प्रमुख बुवाई योग्य फसलें (Recommended Sowing):' : 'Recommended Sowing:'}</span>
                </div>
                <p class="text-[11px] text-sand-900 leading-relaxed font-medium">${sowing}</p>
            </div>

            <div class="bg-white border border-sand-200 rounded-xl p-2.5 shadow-sm">
                <div class="text-[11px] font-black text-emerald-950 flex items-center gap-1.5 mb-1">
                    <span>🧪</span>
                    <span>${isHi ? 'खाद व पोषण प्रबंधन (Fertilization & Spray Schedule):' : 'Fertilization Schedule:'}</span>
                </div>
                <p class="text-[11px] text-sand-900 leading-relaxed font-medium">${fertilizer}</p>
            </div>

            <div class="bg-amber-50/90 border border-amber-200 rounded-xl p-2.5 shadow-sm">
                <div class="text-[11px] font-black text-amber-950 flex items-center gap-1.5 mb-1">
                    <span>🌦️</span>
                    <span>${isHi ? 'मौसम व सिंचाई सावधानी (Weather & Irrigation Care):' : 'Weather Care:'}</span>
                </div>
                <p class="text-[11px] text-amber-950 leading-relaxed font-medium">${tip}</p>
            </div>
        </div>
    `;
}

// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------
// 6. MULTI-LANGUAGE CONTROLLERS (9 REGIONAL LANGUAGES)
// -------------------------------------------------------------
const DOM_PHRASE_MAP = {
  "en": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"From Farmer's Hard Work... To Fair Profits Digital Bridge\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% Commission",
    "0% कमीशन, सीधा व्यापार": "0% Commission, Direct Trade",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "50 kg",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "Personal Details",
    "100% प्रामाणिक फसल गुणवत्ता": "100% Authentic Crop Quality",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% Secure AnnapurnaSetu",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "Aadhaar No.",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 Days",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "Itemized cost from seeds to harvest, duration and weather-optimized net profits for 14+ major crops.",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "NPK",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 Days (पहला पानी):",
    "22 क्विंटल पैदावार": "22 Quintal पैदावार",
    "25 दिन (टिलरिंग):": "25 Days (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "Aadhaar Verification",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 Days (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 Days (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 Days (गोभ):",
    "7 दिनों का भाव इतिहास": "7-Day Price Trend History",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "AnnapurnaSetu - Mandi Price & Quality Comparison",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी Farmer/Buyer पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पTonsा / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "October",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "August",
    "अनाज (Cereal)": "Cereal",
    "अनुमानित भाड़ा:": "Estimated Freight:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "From Farmer's Hard Work... To Fair Profits",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड Farmer के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "AnnapurnaSetu",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "AnnapurnaSetu is a transparent agricultural platform bridging the gap between millions of Indian farmers and bulk buyers. Our goal is to eliminate middlemen, giving farmers 100% fair prices and buyers verified A-Grade quality directly from fields and mandis.",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "AnnapurnaSetu — About Us",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "Enter your 4-digit Security PIN:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "April",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "Original Crop Photo Verification",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "Today's live mandi rates & verified crop quality are live (Live Feed)",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "Select Role",
    "आपका नाम": "Your Name",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "Total Budget Required",
    "इंदौर मंडी, MP": "इंदौर Mandi, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "Acre",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल Price देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "Lowest Price First",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "Farmers calculate net take-home earnings and buyers place direct bulk orders.",
    "किसान आईडी विशेष": "Farmer आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "Farmers and bulk buyers connect directly to negotiate best rates without brokerage or hidden fees.",
    "किसान कृषि टूल्स मेन्यू": "Farmer कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "Farmer द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "Farmer & Buyer Login",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "Farmer व Buyer बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "Farmer Agri Services",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "Farmer वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "Farmers take live camera snaps straight from fields to verify real crop lots with digital watermarks.",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "Farmers get real mandi prices and buyers get verified A-grade quality with authentic reviews.",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "Total Farm Area (in Acres):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "Total Revenue:",
    "कुल समय (Duration)": "Total Duration",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "Please try selecting another crop or state filter.",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "Weather Station",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "Agri Services Menu",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही Farmer इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "Switch Camera",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "No Mandis Found",
    "क्विंटल": "Quintal",
    "क्विंटल (Qtl)": "Qtl",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "Item",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "HD-2967",
    "गेहूं (Indore Mandi)": "Indore Mandi",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "Phase-wise Working Capital / Cash Flow:",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "Direct Login for Judge Demo:",
    "जनवरी (January)": "January",
    "जिला: *": "District: *",
    "जुलाई (July)": "July",
    "जून (June)": "June",
    "ठीक है (Done)": "Done",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर Back",
    "तिलहन (Oilseed)": "Oilseed",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade Crop लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक Crop खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "Pulse",
    "दिसंबर (December)": "December",
    "दूरी: 45 KM": "Distance: 45 KM",
    "नई फसल जोड़ें": "Add New Crop",
    "नकदी (Cash Crop)": "Cash Crop",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "November",
    "नाम:": "Name:",
    "पता:": "Address:",
    "परिवहन साधन:": "Transport Vehicle:",
    "पिन / OTP लॉगिन": "PIN / OTP Login",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "Forgot PIN? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर Back",
    "पूरा नाम (Full Name): *": "Full Name",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "Itemized Cost Breakdown Per Acre:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 Days) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख Cropें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "Scientific Fertilizer Dosage Chart Per Acre",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त Crop आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "February",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "Write about moisture, shine, grain quality and mandi experience...",
    "फसल गुणवत्ता समीक्षाएं": "Crop Quality Reviews & Rating",
    "फसल चुनें या अपनी फसल दर्ज करें:": "Select crop or enter custom crop:",
    "फसल जोड़ें": "Add Crop",
    "फसल जोड़ें (Add Crop)": "Add Crop",
    "फसल नाम: *": "Crop Name: *",
    "फसल पर फोकस करें": "Crop पर फोकस करें",
    "फसल बजट": "Crop बजट",
    "फसल बजट व ROI कैलकुलेटर": "Crop Cultivation Budget & ROI Estimator",
    "फसल बजट व लागत चार्ट": "Crop बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "Compare Crop Rates & Quality - Best Price, Trusted Buyers!",
    "फसल मात्रा:": "Crop Quantity:",
    "फसल लागत, समय व बजट कैलकुलेटर": "Crop Cultivation Budget, Time Period & Net Profit Estimator",
    "फसल:": "Crop:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "Submit Feedback:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "Switch User",
    "बारिश संभावना (Rain)": "Rain Probability",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "Extra profit compared to middlemen!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "Account No.",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "Price",
    "भाषा बदलें / Switch Language": "भाषा Change / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "Mandi Name: *",
    "मंडी, जिला या फसल खोजें...": "Mandi, जिला या Crop खोजें...",
    "मंडी:": "Mandi:",
    "मई (May)": "May",
    "मार्च (March)": "March",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "Monthly Sowing & Fertilizer Almanac (Agri-Calendar)",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "Key Pillars & Features:",
    "मुनाफा कैलकुलेटर": "Profit Calculator",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "Choose your crop (Wheat, Mustard, Onion, etc.) from the menu.",
    "मॉडल भाव (₹): *": "मॉडल Price (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "Mobile Number",
    "मोबाइल नंबर: *": "Mobile Number: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "Weather Forecast & Agri-Nutrient Advisor",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "Weather is favorable for sowing and irrigation. Apply urea top-dressing during morning or evening.",
    "मौसम व फसल बजट": "मौसम व Crop बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व Crop बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, Crop बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर Farmer के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल Farmerों को सही Price व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या Mandi लॉट से Farmer द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "Cancel",
    "रबी": "रबी",
    "रबी फसल": "Rabi Crop",
    "राज्य (State): *": "State",
    "राज्य (State): * (अनिवार्य)": "State",
    "राज्य: *": "State: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "Pending",
    "लाइव GPS मौसम व कृषि सलाहकार": "Live GPS Weather & Agri Advisor",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "Live Camera Crop Quality Verification",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा Crop स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "Capture Live Crop Photo",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व Crop सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "Scientific Methods to Reduce Costs & Maximize Profit (Expert Tips):",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "Login",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "Login & PIN Setup Successful!",
    "वापस जाएं": "Go Back",
    "विवरण (Description)": "Description",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "Buyer आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "Buyer Trade Services",
    "व्यापारी नाम: *": "Buyer नाम: *",
    "शुद्ध इन-हैंड कमाई:": "Net In-Hand Earnings:",
    "शुद्ध मुनाफा (372% ROI)": "372% ROI",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा Price • Crop गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "Verify OTP & Save PIN",
    "सत्यापित समीक्षाएं": "Verified Reviews",
    "सबमिट करें": "Submit",
    "सबसे अधिक भाव (Highest Price)": "Highest Price First",
    "सबसे नजदीक (Nearest Distance)": "Nearest Distance First",
    "सब्जी (Vegetable)": "Vegetable",
    "सभी (All)": "All",
    "सभी फसलें": "All Crops",
    "सभी राज्य (All States)": "All States",
    "समझ गए": "Got it",
    "समझ गए (Done)": "Got it (Done)",
    "समीक्षाएं (Reviews):": "Verified Reviews:",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "September",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "Location-accurate weather data, 12-month sowing/fertilizer almanac and timely farm safety alerts.",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "Our Core Mission & Vision",
    "हमारे बारे में (About Us)": "About Us",
    "हवा की गति (Wind)": "Wind Speed",
    "हवा में नमी (Humidity)": "Humidity",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% humidity saves ₹600/acre in irrigation costs; fungal shield included.",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ Retake",
    "↺ बदलें": "↺ Change",
    "⏳ लंबित (Pending)": "Pending",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "Cotton",
    "☰ फसल चुनें": "☰ 1. Select Crop",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ Quick Login with PIN",
    "✅ आधार सत्यापित (KYC Verified)": "KYC Verified",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ Feedback submitted successfully!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "Accepted",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ Enter Custom Crop",
    "✓ बजट बनाएं (Calculate)": "Calculate",
    "✓ यह फोटो सेव करें (Save)": "✓ Save Photo",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ Next time you can login instantly with your 4-digit PIN!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ Add Crop",
    "➕ नया खाता / नया पिन बनाएं": "➕ Create New Account / PIN",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% Weather Suitability",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ Highest Quality Rating",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ Live Weather Impact on Budget:",
    "🌱 सोयाबीन (Soybean)": "Soybean",
    "🌱 सोयाबीन (Soybean) - खरीफ": "Soybean",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "Maize/Corn",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 Farmer",
    "🌾 किसान डेमो": "🌾 Farmer Demo",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 Farmer Demo (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 Farmer पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "Wheat",
    "🌾 गेहूं (Wheat) - रबी": "Wheat",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत Farmer",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "ICAR",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "ICAR",
    "🌾 मैं किसान हूँ (Farmer)": "Farmer",
    "🌾 सभी फसलें": "🌾 All Crops",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में Crop का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "Mustard",
    "🌿 सरसों (Mustard) - रबी": "Mustard",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "Tomato",
    "🍚 धान (Paddy)": "Paddy",
    "🍚 धान / चावल (Paddy) - खरीफ": "Paddy",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 New crop rate added to live feed!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं Mandi से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "Indore",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 Guide",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 Capture Photo",
    "🔍 भाव व दूरी की तुलना करें": "🔍 2. Compare Prices & Distance",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "Change PIN",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "Set Login PIN",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 Live camera photo is linked directly to the crop lot",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 Mandi से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "Dispatched",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "Buyer",
    "🛒 व्यापारी डेमो": "🛒 Buyer Demo",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 Buyer Demo (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "Potato",
    "🧄 लहसुन (Garlic) - रबी": "Garlic",
    "🧅 प्याज (Onion) - रबी/खरीफ": "Onion",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 3. Calculate Profit / Bulk Buy",
    "🫘 चना (Gram/Chickpea) - रबी": "Gram/Chickpea",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "Moong",
    "हमारे बारे में": "About Us",
    "30+ प्रमुख मंडियां": "30+ Top Mandis",
    "14+ प्रमुख फसलें": "14+ Major Crops",
    "100% सुरक्षित व पारदर्शी": "100% Secure & Transparent",
    "इंजीनियरिंग फर्स्ट-ईयर प्रोजेक्ट": "Engineering First-Year Project",
    "अन्नपूर्णा सेतु एक छात्र-निर्मित नवाचार है जो भारतीय कृषि क्षेत्र में डिजिटल पारदर्शिता लाने के लिए बनाया गया है।": "AnnapurnaSetu is a student-built innovation engineered to bring digital transparency to Indian agriculture.",
    "अन्नपूर्णा सेतु का उपयोग कैसे करें? (Quick User Guide)": "How to use AnnapurnaSetu? (Quick User Guide)",
    "How to use AnnapurnaSetu • Step-by-Step Guide": "How to use AnnapurnaSetu • Step-by-Step Guide",
    "⭐ TOP DEAL और सभी मंडियों के मॉडल भाव देखें।": "Check ⭐ TOP DEAL and modal rates across all mandis.",
    "Farmer Verified Crop Photo": "Farmer Verified Crop Photo",
    "किसान द्वारा सत्यापित: यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "Farmer Verified: This photo was uploaded directly from the field or mandi lot by the farmer.",
    "Live Camera Crop Capture & Quality Verification": "Live Camera Crop Capture & Quality Verification",
    "Reviews & Rating": "Reviews & Rating",
    "Add Live Mandi Rate": "Add Live Mandi Rate",
    "मॉडल भाव (₹/क्विंटल): *": "Modal Rate (₹/Quintal): *",
    "न्यूनतम भाव:": "Min Price:",
    "अधिकतम भाव:": "Max Price:",
    "फसल गुणवत्ता ग्रेड:": "Crop Quality Grade:",
    "उपलब्ध मात्रा (क्विंटल):": "Available Qty (Quintals):",
    "फसल फोटो (वैकल्पिक):": "Crop Photo (Optional):",
    "लाइव जोड़ें व प्रकाशित करें": "Add & Publish Live",
    "आर्डर स्वीकृति व प्रेषण प्रबंधन (Orders Management)": "Orders Acceptance & Dispatch Management",
    "Manage & Track Buyer Orders • Instant DBT Release": "Manage & Track Buyer Orders • Instant DBT Release",
    "सभी आर्डर": "All Orders",
    "स्वीकृत (Accepted)": "Accepted",
    "प्रेषित (Dispatched)": "Dispatched",
    "कुल आर्डर": "Total Orders",
    "सत्यापित मूल्य": "Verified Value",
    "स्वीकृत दर": "Accepted Rate",
    "कुल राशि": "Total Value",
    "व्यापारी (Buyer):": "Buyer:",
    "डिलीवरी स्थान:": "Delivery Location:",
    "भुगतान मोड:": "Payment Mode:",
    "100% DBT एस्क्रो सुरक्षित": "100% DBT Escrow Secured",
    "ट्रांसपोर्ट वाहन:": "Transport Vehicle:",
    "चालक (Driver):": "Driver:",
    "पिकअप समय:": "Pickup Time:",
    "✓ आर्डर स्वीकार करें (Accept)": "✓ Accept Order",
    "✓ आर्डर स्वीकार करें": "✓ Accept Order",
    "✕ अस्वीकार": "✕ Decline",
    "🚚 माल रवाना करें (Mark Dispatched)": "🚚 Mark Dispatched",
    "🚚 फसल लोड व प्रेषित मार्क करें (Dispatch)": "🚚 Mark Dispatched",
    "📄 पर्ची देखें": "📄 View Slip",
    "📄 डिजिटल रसीद देखें": "📄 View Digital Receipt",
    "इस श्रेणी में कोई आर्डर नहीं मिला": "No orders found in this category",
    "नए खरीदार आर्डर आने पर यहाँ तुरंत दिखाई देंगे।": "New buyer orders will appear here instantly.",
    "Quick PIN Login & OTP Verification": "Quick PIN Login & OTP Verification",
    "प्रोफाइल, बैंक खाता व आधार KYC डैशबोर्ड": "User Profile, Banking & Aadhaar KYC Dashboard",
    "Profile, Banking & UIDAI Aadhaar Verification": "Profile, Banking & UIDAI Aadhaar Verification",
    "1. व्यक्तिगत व संपर्क जानकारी": "1. Personal & Contact Details",
    "पूरा नाम: *": "Full Name: *",
    "राज्य / प्रदेश: *": "State: *",
    "गाँव / वेयरहाउस पता: *": "Village / Warehouse Address: *",
    "2. बैंक खाता विवरण (Direct DBT Payouts)": "2. Bank Account Details (Direct DBT Payouts)",
    "खाता धारक का नाम: *": "Account Holder Name: *",
    "बैंक का नाम: *": "Bank Name: *",
    "बैंक खाता नंबर (A/C No): *": "Bank Account Number (A/C No): *",
    "IFSC कोड: *": "IFSC Code: *",
    "3. आधार प्रमाणीकरण (UIDAI Instant e-KYC)": "3. Aadhaar Verification (UIDAI Instant e-KYC)",
    "12-अंकों का आधार नंबर: *": "12-Digit Aadhaar Number: *",
    "OTP दर्ज करें (e-KYC):": "Enter OTP (e-KYC):",
    "आधार सत्यापित करें": "Verify Aadhaar",
    "✅ आधार e-KYC सत्यापित (Verified)": "✅ Aadhaar e-KYC Verified",
    "🔒 100% सुरक्षित अन्नपूर्णा डायरेक्ट DBT सिस्टम": "🔒 100% Secure Annapurna Direct DBT Escrow System",
    "💾 प्रोफाइल व बैंक जानकारी सुरक्षित करें": "💾 Save Profile & Banking Details"
  },
  "pa": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% ਕਮਿਸ਼ਨ",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "ਅੰਨਪੂਰਣਾ ਸੇਤੂ - ਮੰਡੀ ਭਾਅ ਅਤੇ ਗੁਣਵੱਤਾ ਤੁਲਨਾ",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "ਅੰਨਦਾਤਾ ਦੀ ਮਿਹਨਤ ਤੋਂ... ਸਹੀ ਮੁਨਾਫ਼ੇ ਤੱਕ ਦਾ ਸੇਤੂ",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "ਅੰਨਪੂਰਣਾ ਸੇਤੂ",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "ਅੱਜ ਦੇ ਤਾਜ਼ਾ ਮੰਡੀ ਭਾਅ ਅਤੇ ਫ਼ਸਲ ਗੁਣਵੱਤਾ ਲਾਈਵ ਅਪਡੇਟ ਹਨ",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "ਲੋੜੀਂਦਾ ਬਜਟ / ਕੁੱਲ ਖ਼ਰਚਾ",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "ਏਕੜ (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "ਘੱਟ ਭਾਅ ਪਹਿਲਾਂ",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "ਕਿਸਾਨਾਂ ਨੂੰ ਮਿਲੇ ਮੰਡੀ ਦਾ ਅਸਲ ਭਾਅ ਅਤੇ ਖਰੀਦਦਾਰਾਂ ਨੂੰ ਮਿਲੇ ਪ੍ਰਮਾਣਿਤ A-ਗ੍ਰੇਡ ਗੁਣਵੱਤਾ ਤੇ ਸਮੀਖਿਆਵਾਂ।",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "ਕੁੱਲ ਖੇਤੀ ਰਕਬਾ (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "ਕੁੱਲ ਸਮਾਂ (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "ਕਿਰਪਾ ਕਰਕੇ ਕੋਈ ਹੋਰ ਫ਼ਸਲ ਜਾਂ ਰਾਜ ਚੁਣ ਕੇ ਦੇਖੋ।",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "ਖੇਤੀਬਾੜੀ ਸੇਵਾਵਾਂ ਮੀਨੂ",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "ਕੋਈ ਮੰਡੀ ਨਹੀਂ ਮਿਲੀ",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "ਪੜਾਅਵਾਰ ਬਜਟ ਲੋੜ (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "ਠੀਕ ਹੈ (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "ਪ੍ਰਤੀ ਏਕੜ ਵਿਸਤ੍ਰਿਤ ਖ਼ਰਚਾ ਸੂਚੀ:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "ਪ੍ਰਮੁੱਖ ਫ਼ਸਲਾਂ ਦਾ ਪ੍ਰਤੀ ਏਕੜ ਵਿਗਿਆਨਕ ਖਾਦ ਚਾਰਟ",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "ਫ਼ਸਲ ਚੁਣੋ ਜਾਂ ਆਪਣੀ ਫ਼ਸਲ ਦਰਜ ਕਰੋ:",
    "फसल जोड़ें": "ਫ਼ਸਲ ਜੋੜੋ",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "ਫ਼ਸਲ ਭਾਅ ਅਤੇ ਗੁਣਵੱਤਾ ਦੀ ਤੁਲਨਾ ਕਰੋ - ਸਹੀ ਮੁੱਲ, ਭਰੋਸੇਯੋਗ ਖਰੀਦਦਾਰ!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "ਫ਼ਸਲ ਲਾਗਤ, ਸਮਾਂ ਤੇ ਬਜਟ ਕੈਲਕੁਲੇਟਰ",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "ਮਹੀਨਾਵਾਰ ਫ਼ਸਲ ਬਿਜਾਈ ਤੇ ਖਾਦ ਪੰਚਾਂਗ",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ ਤੇ ਖਾਦ ਸਲਾਹਕਾਰ",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "ਮੌਸਮ ਬਿਜਾਈ ਤੇ ਸਿੰਚਾਈ ਲਈ ਅਨੁਕੂਲ ਹੈ। ਯੂਰੀਆ ਸਵੇਰੇ ਜਾਂ ਸ਼ਾਮ ਨੂੰ ਪਾਓ।",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "ਹਾੜੀ ਦੀ ਫ਼ਸਲ",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "ਲਾਗਤ ਘਟਾਉਣ ਤੇ ਮੁਨਾਫ਼ਾ ਵਧਾਉਣ ਦੇ ਵਿਗਿਆਨਕ ਨੁਸਖੇ:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "ਲਾਗਇਨ",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "ਪ੍ਰਮਾਣਿਤ ਸਮੀਖਿਆਵਾਂ",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "ਸਭ ਤੋਂ ਵੱਧ ਭਾਅ ਪਹਿਲਾਂ",
    "सबसे नजदीक (Nearest Distance)": "ਸਭ ਤੋਂ ਨੇੜਲੀ ਦੂਰੀ ਪਹਿਲਾਂ",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "ਸਾਰੀਆਂ ਫ਼ਸਲਾਂ",
    "सभी राज्य (All States)": "ਸਾਰੇ ਰਾਜ",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "ਸਮਝ ਗਏ (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "ਹਵਾ ਦੀ ਰਫ਼ਤਾਰ (Wind)",
    "हवा में नमी (Humidity)": "ਨਮੀ (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% ਨਮੀ ਕਾਰਨ ਸਿੰਚਾਈ ਖ਼ਰਚੇ ਵਿੱਚ ₹600/ਏਕੜ ਦੀ ਬੱਚਤ; ਕੀਟਨਾਸ਼ਕ ਸੁਰੱਖਿਆ ਸ਼ਾਮਲ।",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ ਹੋਰ ਫ਼ਸਲ ਲਿਖੋ (Custom)",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ ਨਵੀਂ ਫ਼ਸਲ",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% ਮੌਸਮ ਅਨੁਕੂਲਤਾ",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ ਉੱਚ ਗੁਣਵੱਤਾ ਰੇਟਿੰਗ",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ ਮੌਸਮ ਅਨੁਸਾਰ ਬਜਟ ਅਨੁਕੂਲਨ:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 ਸਾਰੀਆਂ ਫ਼ਸਲਾਂ",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 ਗਾਈਡ",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  },
  "mr": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% कमिशन",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "अन्नपूर्णा सेतू - बाजार भाव व गुणवत्ता तुलना",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "अन्नदात्याच्या घामापासून... योग्य नफ्यापर्यंतचा सेतू",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "अन्नपूर्णा सेतू",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "आजचे ताजे बाजार भाव व पीक गुणवत्ता थेट अपडेट आहेत",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "आवश्यक बजेट / एकूण खर्च",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "एकर (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "कमी भाव आधी",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "शेतकऱ्यांना मिळतो खरा बाजार भाव आणि खरेदीदारांना मिळते अस्सल A-ग्रेड गुणवत्ता व पुनरावलोकने.",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "एकूण शेती क्षेत्र (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "एकूण कालावधी (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "कृपया इतर पीक किंवा राज्य निवडून पहा.",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "कृषी सेवा मेनू",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "कोणतीही बाजारपेठ आढळली नाही",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "टप्प्याटप्प्याने भांडवल गरज (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "ठीक आहे (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "प्रति एकर तपशीलवार खर्च तक्ता:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "प्रमुख पिकांचे प्रति एकर शास्त्रीय खत चार्ट",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "पीक निवडा किंवा स्वतःचे पीक प्रविष्ट करा:",
    "फसल जोड़ें": "पीक जोडा",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "पीक भाव व गुणवत्ता तुलना करा - योग्य दर, विश्वासू खरेदीदार!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "पीक खर्च, कालावधी व नफा गणक",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "पाऊस शक्यता (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "मासिक पीक पेरणी व खत पंचांग",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "हवामान अंदाज व पीक खत सल्लागार",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "हवामान पेरणी व सिंचनासाठी अनुकूल आहे. युरियाची टॉप-ड्रेसिंग सकाळी किंवा संध्याकाळी करा.",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "रब्बी पीक",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "खर्च कमी करण्याचे व नफा वाढवण्याचे शास्त्रीय उपाय:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "लॉगिन",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "सत्यापित पुनरावलोकने",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "सर्वाधिक भाव आधी",
    "सबसे नजदीक (Nearest Distance)": "जवळचे अंतर आधी",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "सर्व पिके",
    "सभी राज्य (All States)": "सर्व राज्ये",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "समजले (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "वाऱ्याचा वेग (Wind)",
    "हवा में नमी (Humidity)": "हवेतील आर्द्रता (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% आर्द्रतेमुळे सिंचन खर्चात ₹600/एकर बचत; बुरशीनाशक संरक्षण समाविष्ट.",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ इतर पीक लिहा (Custom)",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ नवीन पीक",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% हवामान अनुकूलता",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ सर्वोत्तम गुणवत्ता रेटिंग",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ थेट हवामानानुसार बजेट अनुकूलन:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 सर्व पिके",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 मार्गदर्शक",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  },
  "gu": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% કમિશન",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "અન્નપૂર્ણા સેતુ - માર્કેટ ભાવ અને ગુણવત્તા સરખામણી",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "ખેડૂતની મહેનતથી... સાચા નફા સુધીનો સેતુ",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "અન્નપૂર્ણા સેતુ",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "આજના તાજા માર્કેટ ભાવ અને પાક ગુણવત્તા લાઈવ અપડેટ છે",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "જરૂરી બજેટ / કુલ ખર્ચ",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "એકર (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "ઓછો ભાવ પહેલા",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "ખેડૂતોને મળે માર્કેટનો સાચો ભાવ અને ખરીદદારોને મળે પ્રમાણિત A-ગ્રેડ ગુણવત્તા અને સમીક્ષાઓ.",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "કુલ ખેતી વિસ્તાર (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "કુલ સમય (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "કૃપા કરીને અન્ય પાક અથવા રાજ્ય પસંદ કરીને જુઓ.",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "કૃષિ સેવા મેનૂ",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "કોઈ માર્કેટ મળ્યું નથી",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "તબક્કાવાર બજેટ જરૂરિયાત (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "બરાબર (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "પ્રતિ એકર વિગતવાર ખર્ચ કોષ્ટક:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "મુખ્ય પાકોનું પ્રતિ એકર વૈજ્ઞાનિક ખાતર ચાર્ટ",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "પાક પસંદ કરો અથવા તમારો પાક દાખલ કરો:",
    "फसल जोड़ें": "પાક ઉમેરો",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "પાકના ભાવ અને ગુણવત્તા સરખાવો - સાચો ભાવ, વિશ્વાસપાત્ર ખરીદદાર!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "પાક ખર્ચ, સમય અને બજેટ કેલ્ક્યુલેટર",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "વરસાદની શક્યતા (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "માસિક પાક વાવણી અને ખાતર પંચાંગ",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "હવામાન આગાહી અને ખાતર સલાહકાર",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "હવામાન વાવણી અને પિયત માટે અનુકૂળ છે. યુરિયા સવારે અથવા સાંજે આપો.",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "રવી પાક",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "ખર્ચ ઘટાડવા અને નફો વધારવાના વૈજ્ઞાનિક ઉપાયો:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "લૉગિન",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "ચકાસાયેલ સમીક્ષાઓ",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "સૌથી વધુ ભાવ પહેલા",
    "सबसे नजदीक (Nearest Distance)": "નજીકનું અંતર પહેલા",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "બધા પાક",
    "सभी राज्य (All States)": "બધા રાજ્યો",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "સમજાઈ ગયું (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "પવનની ગતિ (Wind)",
    "हवा में नमी (Humidity)": "ભેજ (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% ભેજ હોવાને કારણે પિયત ખર્ચમાં ₹600/એકરની બચત; જંતુનાશક સુરક્ષા સામેલ.",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ અન્ય પાક લખો (Custom)",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ નવો પાક",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% હવામાન અનુકૂળતા",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ ઉત્તમ ગુણવત્તા રેટિંગ",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ લાઈવ હવામાન અનુસાર બજેટ અનુકૂલન:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 બધા પાક",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 માર્ગદર્શિકા",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  },
  "bn": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "০% কমিশন",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "অন্নপূর্ণা সেতু - মান্ডি দর ও গুণমান তুলনা",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "কৃষকের পরিশ্রম থেকে... সঠিক লাভ পর্যন্ত সেতু",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "অন্নপূর্ণা সেতু",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "আজকের তাজা মান্ডি দর ও ফসলের গুণমান লাইভ আপডেট করা হয়েছে",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "প্রয়োজনীয় বাজেট / মোট খরচ",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "একর (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "কম দর প্রথমে",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "কৃষকরা পান আসল মান্ডি দর এবং ক্রেতারা পান খাঁটি এ-গ্রেড ফসলের গুণমান ও পর্যালোচনা।",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "মোট চাষের এলাকা (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "মোট সময়কাল (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "দয়া করে অন্য কোনো ফসল বা রাজ্য নির্বাচন করে দেখুন।",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "কৃষি সেবা মেনু",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "কোনো মান্ডি পাওয়া যায়নি",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "পর্যায়ভিত্তিক বাজেট প্রয়োজন (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "ঠিক আছে (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "প্রতি একর বিশদ খরচ তালিকা:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "প্রধান ফসলের প্রতি একর বৈজ্ঞানিক সার চার্ট",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "ফসল নির্বাচন করুন বা কাস্টম ফসল লিখুন:",
    "फसल जोड़ें": "ফসল যোগ করুন",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "ফসলের দর ও গুণমান তুলনা করুন - সঠিক দাম, বিশ্বস্ত ক্রেতা!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "ফসলের খরচ, সময়কাল ও বাজেট ক্যালকুলেটর",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "বৃষ্টির সম্ভাবনা (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "মাসিক ফসল বপন ও সার পঞ্জিকা",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "আবহাওয়ার পূর্বাভাস ও সার নির্দেশিকা",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "আবহাওয়া বপন ও সেচের জন্য উপযুক্ত। ইউরিয়ার প্রয়োগ সকালে বা বিকেলে করুন।",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "রবি শস্য",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "খরচ কমানো এবং লাভ বাড়ানোর বৈজ্ঞানিক টিপস:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "লগইন",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "যাচাইকৃত পর্যালোচনা",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "সর্বোচ্চ দর প্রথমে",
    "सबसे नजदीक (Nearest Distance)": "নিকটতম দূরত্ব প্রথমে",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "সকল ফসল",
    "सभी राज्य (All States)": "সকল রাজ্য",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "বুঝেছি (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "বাতাসের গতি (Wind)",
    "हवा में नमी (Humidity)": "বাতাসের আর্দ্রতা (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "বাতাসে আর্দ্রতা ৭২% হওয়ায় সেচ খরচে ₹৬০০/একর সাশ্রয়; কীটনাশক সুরক্ষা অন্তর্ভুক্ত।",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ কাস্টম ফসল লিখুন",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ নতুন ফসল",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ ৯২% আবহাওয়া উপযোগিতা",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ সেরা গুণমান রেটিং",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ লাইভ আবহাওয়া অনুযায়ী বাজেট অপ্টিমাইজেশন:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 সকল ফসল",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 নির্দেশিকা",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  },
  "te": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% కమీషన్",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "అన్నపూర్ణ సేతు - మార్కెట్ ధర & నాణ్యత పోలిక",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "రైతు కష్టం నుండి... సరైన లాభం వరకు వారధి",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "అన్నపూర్ణ సేతు",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "నేటి తాజా మార్కెట్ ధరలు & పంట నాణ్యత లైవ్ అప్‌డేట్ చేయబడ్డాయి",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "అవసరమైన బడ్జెట్ / మొత్తం ఖర్చు",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "ఎకరా (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "తక్కువ ధర మొదట",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "రైతులకు నిజమైన మార్కెట్ ధరలు మరియు కొనుగోలుదారులకు ధృవీకరించబడిన A-గ్రేడ్ నాణ్యత లభిస్తాయి.",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "మొత్తం సాగు విస్తీర్ణం (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "మొత్తం సమయం (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "దయచేసి మరొక పంట లేదా రాష్ట్ర ఫిల్టర్‌ని ఎంచుకోండి.",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "వ్యవసాయ సేవల మెనూ",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "ఎలాంటి మార్కెట్లు కనుగొనబడలేదు",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "దశలవారీగా బడ్జెట్ అవసరం (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "సరే (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "ఎకరాకు అంశాల వారీగా ఖర్చుల వివరాలు:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "ఎకరాకు శాస్త్రీయ ఎరువుల మోతాదు చార్ట్",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "పంటను ఎంచుకోండి లేదా కస్టమ్ పంటను నమోదు చేయండి:",
    "फसल जोड़ें": "పంటను జోడించండి",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "పంట ధరలు & నాణ్యతను పోల్చండి - సరైన ధర, నమ్మకమైన కొనుగోలుదారులు!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "పంట సాగు బడ్జెట్, సమయం & నికర లాభ కాలిక్యులేటర్",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "వర్షపాతం సంభావ్యత (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "నెలవారీ పంట విత్తన & ఎరువుల క్యాలెండర్",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "వాతావరణ సూచన & ఎరువుల సలహాదారు",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "విత్తనాలు నాటడానికి & నీటిపారుదలకు వాతావరణం అనుకూలంగా ఉంది.",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "రబీ పంట",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "ఖర్చులు తగ్గించి లాభాలను పెంచే శాస్త్రీಯ చిట్కాలు:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "లాగిన్",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "ధృవీకరించబడిన సమీక్షలు",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "అత్యధిక ధర మొదట",
    "सबसे नजदीक (Nearest Distance)": "సమీప దూరం మొదట",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "అన్ని పంటలు",
    "सभी राज्य (All States)": "అన్ని రాష్ట్రాలు",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "అర్థమైంది (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "గాలి వేగం (Wind)",
    "हवा में नमी (Humidity)": "తేమ (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% తేమ కారణంగా నీటిపారుదల ఖర్చులో ఎకరాకు ₹600 ఆదా.",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ ఇతర పంటను రాయండి (Custom)",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ కొత్త పంట",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% వాతావరణ అనుకూలత",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ అత్యుత్తమ నాణ్యత రేటింగ్",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ లైవ్ వాతావరణం ప్రకారం బడ్జెట్ అనుకూలీకరణ:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 అన్ని పంటలు",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 గైడ్",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  },
  "ta": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% கமிஷன்",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "அன்னபூர்ணா சேது - சந்தை விலை & தர ஒப்பீடு",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "விவசாயியின் உழைப்பிலிருந்து... நியாயமான லாபம் வரை பாலம்",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "அன்னபூர்ணா சேது",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "இன்றைய நேரடி சந்தை விலைகள் & பயிர் தரம் நேரலையில் புதுப்பிக்கப்பட்டுள்ளன",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "தேவையான பட்ஜெட் / மொத்த செலவு",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "ஏக்கர் (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "குறைந்த விலை முதலில்",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "விவசாயிகளுக்கு உண்மையான சந்தை விலையும், வாங்குபவர்களுக்கு உண்மையான ஏ-கிரேடு தரமும் கிடைக்கின்றன.",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "மொத்த பண்ணை பரப்பளவு (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "மொத்த காலம் (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "தயவுசெய்து மற்றொரு பயிர் அல்லது மாநிலத்தைத் தேர்ந்தெடுக்கவும்.",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "விவசாய சேவைகள் மெனு",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "எந்த சந்தைகளும் கிடைக்கவில்லை",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "படி வாரியான பட்ஜெட் தேவை (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "சரி (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "ஏக்கர் வாரியான உருப்படி செலவு முறிவு:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "ஏக்கருக்கான அறிவியல் உர அளவு அட்டவணை",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "பயிரைத் தேர்ந்தெடுக்கவும் அல்லது தனிப்பயன் பயிரை உள்ளிடவும்:",
    "फसल जोड़ें": "பயிர் சேர்க்க",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "பயிர் விலைகள் & தரத்தை ஒப்பிடுங்கள் - சிறந்த விலை, நம்பகமான வாங்குவோர்!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "பயிர் சாகுபடி செலவு, காலம் & லாப கால்குலேட்டர்",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "மழை வாய்ப்பு (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "மாதாந்திர பயிர் விதைப்பு & உரம் நாட்காட்டி",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "வானிலை முன்னறிவிப்பு & உரம் வழிகாட்டி",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "விதைப்புக்கும் பாசனத்திற்கும் வானிலை சாதகமாக உள்ளது.",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "ரபி பயிர்",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "செலவைக் குறைக்கவும் லாபத்தை அதிகரிக்கவும் அறிவியல் குறிப்புகள்:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "உள்நுழைவு",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "சரிபார்க்கப்பட்ட மதிப்புரைகள்",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "அதிக விலை முதலில்",
    "सबसे नजदीक (Nearest Distance)": "அருகிலுள்ள தூரம் முதலில்",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "அனைத்து பயிர்கள்",
    "सभी राज्य (All States)": "அனைத்து மாநிலங்கள்",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "புரிந்தது (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "காற்றின் வேகம் (Wind)",
    "हवा में नमी (Humidity)": "ஈரப்பதம் (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% ஈரப்பதம் பாசன செலவில் ஏக்கருக்கு ₹600 சேமிக்கிறது.",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ பிற பயிரை உள்ளிடவும் (Custom)",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ புதிய பயிர்",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% வானிலை பொருத்தம்",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ சிறந்த தர மதிப்பீடு",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ நேரலை வானிலைக்கேற்ப பட்ஜெட் மேம்படுத்தல்:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 அனைத்து பயிர்கள்",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 வழிகாட்டி",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  },
  "kn": {
    "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"": "\"अन्नदाता के पसीने से... सही मुनाफे तक का डिजिटल सेतु\"",
    "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'": "'कृषि सेवाएं मेन्यू ➔ प्राप्त आर्डर व स्वीकृति'",
    "0 आर्डर": "0 आर्डर",
    "0% कमीशन": "0% ಕಮಿಷನ್",
    "0% कमीशन, सीधा व्यापार": "0% कमीशन, सीधा व्यापार",
    "0:52:34 (1 kg/एकड़ स्प्रे)": "0:52:34 (1 kg/एकड़ स्प्रे)",
    "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक": "1 बैग DAP (50 kg) + 20 kg पोटाश + 10 kg जिंक",
    "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)": "1 बैग DAP + 15 kg यूरिया + 15 kg सल्फर (तेल % बढ़ाता है)",
    "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)": "1 बैग DAP + 20 kg पोटाश + 10 kg सल्फर (यूरिया न दें)",
    "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%": "1 बैग DAP + 25 kg पोटाश + 10 kg जिंक सल्फेट 33%",
    "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)": "1. व्यक्तिगत व लॉगिन जानकारी (Personal Details)",
    "100% प्रामाणिक फसल गुणवत्ता": "100% प्रामाणिक फसल गुणवत्ता",
    "100% सुरक्षित अन्नपूर्णा सेतु": "100% सुरक्षित अन्नपूर्णा सेतु",
    "12-अंकों का आधार नंबर (Aadhaar No.):": "12-अंकों का आधार नंबर (Aadhaar No.):",
    "12-महीने कैलेंडर": "12-महीने कैलेंडर",
    "12-महीने बुवाई व खाद पंचांग": "12-महीने बुवाई व खाद पंचांग",
    "120-135 दिन": "120-135 दिन",
    "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।": "14+ प्रमुख फसलों का बीज से कटाई तक का मद-वार खर्च, समय अवधि और मौसम अनुकूलित शुद्ध मुनाफा।",
    "19:19:19 (NPK) 1 kg/एकड़ स्प्रे": "19:19:19 (NPK) 1 kg/एकड़ स्प्रे",
    "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)": "2. बैंक खाता व UPI विवरण (Banking & DBT Payment Details)",
    "21 दिन (पहला पानी):": "21 दिन (पहला पानी):",
    "22 क्विंटल पैदावार": "22 क्विंटल पैदावार",
    "25 दिन (टिलरिंग):": "25 दिन (टिलरिंग):",
    "28°C इंदौर": "28°C इंदौर",
    "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)": "3. आधार प्रमाणीकरण व KYC (Aadhaar Verification)",
    "30 kg यूरिया + 10 kg पोटाश": "30 kg यूरिया + 10 kg पोटाश",
    "30 दिन (शाखाएं):": "30 दिन (शाखाएं):",
    "30 मंडियां मिलीं": "30 मंडियां मिलीं",
    "35 kg यूरिया + 5 kg जाइम": "35 kg यूरिया + 5 kg जाइम",
    "4-अंकों का OTP दर्ज करें:": "4-अंकों का OTP दर्ज करें:",
    "40 kg यूरिया + सल्फर स्प्रे": "40 kg यूरिया + सल्फर स्प्रे",
    "45 kg यूरिया टॉप ड्रेसिंग": "45 kg यूरिया टॉप ड्रेसिंग",
    "45 दिन (कल्ले अवस्था):": "45 दिन (कल्ले अवस्था):",
    "45 दिन (गोभ):": "45 दिन (गोभ):",
    "7 दिनों का भाव इतिहास": "7 दिनों का भाव इतिहास",
    "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages": "9 भारतीय क्षेत्रीय भाषाएं • 9 Regional Languages",
    "AnnapurnaSetu (अन्नपूर्णा सेतु)": "AnnapurnaSetu (अन्नपूर्णा सेतु)",
    "AnnapurnaSetu (अन्नपूर्णा सेतु) - Mandi Price & Quality Comparison": "ಅನ್ನಪೂರ್ಣ ಸೇತು - ಮಾರುಕಟ್ಟೆ ಬೆಲೆ & ಗುಣಮಟ್ಟ ಹೋಲಿಕೆ",
    "Bihar (बिहार)": "Bihar (बिहार)",
    "Delhi (दिल्ली)": "Delhi (दिल्ली)",
    "Gujarat (गुजरात)": "Gujarat (गुजरात)",
    "Haryana (हरियाणा)": "Haryana (हरियाणा)",
    "Karnataka (कर्नाटक)": "Karnataka (कर्नाटक)",
    "Madhya Pradesh (मध्य प्रदेश)": "Madhya Pradesh (मध्य प्रदेश)",
    "Maharashtra (महाराष्ट्र)": "Maharashtra (महाराष्ट्र)",
    "OTP इस नंबर पर भेजा गया है:": "OTP इस नंबर पर भेजा गया है:",
    "Punjab (पंजाब)": "Punjab (पंजाब)",
    "Rajasthan (राजस्थान)": "Rajasthan (राजस्थान)",
    "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।": "UIDAI ई-केवाईसी सत्यापन पूर्ण: आपकी किसान/व्यापारी पहचान 100% प्रामाणिक है।",
    "UPI ID (पेमेंट व DBT के लिए):": "UPI ID (पेमेंट व DBT के लिए):",
    "Uttar Pradesh (उत्तर प्रदेश)": "Uttar Pradesh (उत्तर प्रदेश)",
    "West Bengal (पश्चिम बंगाल)": "West Bengal (पश्चिम बंगाल)",
    "e.g. पटना / कानपुर / खन्ना": "e.g. पटना / कानपुर / खन्ना",
    "e.g. मक्का / बाजरा": "e.g. मक्का / बाजरा",
    "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार": "e.g. हल्दी, अदरक, मिर्च, तरबूज, ग्वार",
    "© 2026 अन्नपूर्णा सेतु • All Rights Reserved": "© 2026 अन्नपूर्णा सेतु • All Rights Reserved",
    "अक्टूबर (October)": "अक्टूबर (October)",
    "अगली बार पिन से लॉगिन होगा": "अगली बार पिन से लॉगिन होगा",
    "अगस्त (August)": "अगस्त (August)",
    "अनाज (Cereal)": "अनाज (Cereal)",
    "अनुमानित भाड़ा:": "अनुमानित भाड़ा:",
    "अन्नदाता के पसीने से... सही मुनाफे तक का सेतु": "ರೈತನ ಕಷ್ಟದಿಂದ... ನ್ಯಾಯಯುತ ಲಾಭದವರೆಗಿನ ಸೇತುವೆ",
    "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।": "अन्नपूर्णा सुरक्षा: आर्डर स्वीकारने पर ही खरीदार का फंड किसान के बैंक खाते में DBT द्वारा रिलीज होता है।",
    "अन्नपूर्णा सेतु": "ಅನ್ನಪೂರ್ಣ ಸೇತು",
    "अन्नपूर्णा सेतु डिजिटल सुरक्षा": "अन्नपूर्णा सेतु डिजिटल सुरक्षा",
    "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।": "अन्नपूर्णा सेतु भारत के करोड़ों किसानों और थोक व्यापारियों के बीच की खाई को पाटने वाला एक पारदर्शी कृषि मंच है। हमारा लक्ष्य बिचौलियों (Middlemen) को समाप्त कर किसानों को उनकी उपज का 100% सही मूल्य और व्यापारियों को सीधे खेत व मंडी से सत्यापित A-Grade क्वालिटी उपलब्ध कराना है।",
    "अन्नपूर्णा सेतु में स्वागत है!": "अन्नपूर्णा सेतु में स्वागत है!",
    "अन्नपूर्णा सेतु लाइव KYC": "अन्नपूर्णा सेतु लाइव KYC",
    "अन्नपूर्णा सेतु — हमारे बारे में": "अन्नपूर्णा सेतु — हमारे बारे में",
    "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:": "अपना 4-अंकों का सिक्योरिटी पिन (PIN) दर्ज करें:",
    "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:": "अपनी प्रोफाइल और 4-अंकों का लॉगिन पिन सेट करें:",
    "अपनी भाषा चुनें / Choose Language": "अपनी भाषा चुनें / Choose Language",
    "अपनी भाषा चुनें / Select Language": "अपनी भाषा चुनें / Select Language",
    "अपने डिवाइस के GPS से लाइव मौसम देखें": "अपने डिवाइस के GPS से लाइव मौसम देखें",
    "अप्रैल (April)": "अप्रैल (April)",
    "अबाउट": "अबाउट",
    "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना": "अभियांत्रिकी प्रथम वर्ष नवाचार परियोजना",
    "असली फसल फोटो प्रमाणीकरण": "असली फसल फोटो प्रमाणीकरण",
    "आंशिक बादल": "आंशिक बादल",
    "आज का ताज़ा मंडी भाव व फसल गुणवत्ता लाइव अपडेटेड है (Live Feed)": "ಇಂದಿನ ತಾಜಾ ಮಾರುಕಟ್ಟೆ ದರಗಳು & ಬೆಳೆ ಗುಣಮಟ್ಟ ಲೈವ್ ನವೀಕರಿಸಲಾಗಿದೆ",
    "आधार मूल्य:": "आधार मूल्य:",
    "आप कौन हैं (Select Role): *": "आप कौन हैं (Select Role): *",
    "आपका नाम": "आपका नाम",
    "आर्डर आईडी:": "आर्डर आईडी:",
    "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।": "आर्डर सफलतापूर्वक स्वीकार कर लिया गया है! खरीदार व ट्रांसपोर्टर को सूचना भेज दी गई है।",
    "आवश्यक बजट / कुल खर्च": "ಅಗತ್ಯವಿರುವ ಬಜೆಟ್ / ಒಟ್ಟು ವೆಚ್ಚ",
    "इंदौर मंडी, MP": "इंदौर मंडी, MP",
    "उपयोग कैसे करें": "उपयोग कैसे करें",
    "उपयोग कैसे करें?": "उपयोग कैसे करें?",
    "उपलब्ध मंडियों की तुलना:": "उपलब्ध मंडियों की तुलना:",
    "एकड़ (Acre)": "ಎಕರೆ (Acre)",
    "एकड़)": "एकड़)",
    "और सभी मंडियों के मॉडल भाव देखें।": "और सभी मंडियों के मॉडल भाव देखें।",
    "औसत गुणवत्ता": "औसत गुणवत्ता",
    "कम भाव पहले (Lowest Price)": "ಕಡಿಮೆ ಬೆಲೆ ಮೊದಲು",
    "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।": "किसान असली कमाई निकालें और व्यापारी आर्डर बुक करें।",
    "किसान आईडी विशेष": "किसान आईडी विशेष",
    "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।": "किसान और थोक खरीदार बिना किसी दलाली या छिपे शुल्क के सीधे जुड़कर सर्वोत्तम भाव तय करते हैं।",
    "किसान कृषि टूल्स मेन्यू": "किसान कृषि टूल्स मेन्यू",
    "किसान द्वारा सत्यापित:": "किसान द्वारा सत्यापित:",
    "किसान व खरीदार लॉगिन": "किसान व खरीदार लॉगिन",
    "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:": "किसान व व्यापारी बंधु, अपनी क्षेत्रीय भाषा चुनें:",
    "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):": "किसान विशेष कृषि टूल्स व सलाहकार (Farmer Agri Services):",
    "किसान वेब पोर्टल पर लाइव प्रेषित:": "किसान वेब पोर्टल पर लाइव प्रेषित:",
    "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।": "किसान सीधे खेत से लाइव कैमरा स्नैप खींचकर डिजिटल वॉटरमार्क के साथ असली लॉट सत्यापित करते हैं।",
    "किसानों को मिले मंडी का सच्चा भाव और खरीदारों को मिले असली A-Grade फसल की गुणवत्ता रेटिंग व प्रामाणिक समीक्षाएं।": "ರೈತರಿಗೆ ನಿಜವಾದ ಮಾರುಕಟ್ಟೆ ದರಗಳು ಮತ್ತು ಖರೀದಿದಾರರಿಗೆ ಪರಿಶೀಲಿಸಿದ ಎ-ಗ್ರೇಡ್ ಗುಣಮಟ್ಟ ಸಿಗುತ್ತದೆ.",
    "कुल खर्च (": "कुल खर्च (",
    "कुल खेती का रकबा (Farm Area):": "ಒಟ್ಟು ಕೃಷಿ ಪ್ರದೇಶ (Farm Area):",
    "कुल देय राशि:": "कुल देय राशि:",
    "कुल बिक्री:": "कुल बिक्री:",
    "कुल समय (Duration)": "ಒಟ್ಟು ಅವಧಿ (Duration)",
    "कृपया कोई अन्य फसल या राज्य चुनकर देखें।": "ದಯವಿಟ್ಟು ಬೇರೆ ಬೆಳೆ ಅಥವಾ ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।": "कृपया ब्राउज़र में कैमरा परमिशन दें या नीचे गैलरी/फाइल अपलोड का उपयोग करें।",
    "कृषि मौसम केंद्र (Weather Station):": "कृषि मौसम केंद्र (Weather Station):",
    "कृषि सेवाएं": "कृषि सेवाएं",
    "कृषि सेवाएं मेन्यू": "ಕೃಷಿ ಸೇವೆಗಳ ಮೆನು",
    "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।": "के रूप में पहुंच गया है। जैसे ही किसान इसे स्वीकार करेंगे, आपका माल लोड हो जाएगा।",
    "कैमरा एक्सेस की अनुमति नहीं मिली!": "कैमरा एक्सेस की अनुमति नहीं मिली!",
    "कैमरा बदलें": "कैमरा बदलें",
    "कैमरे से फोटो लें": "कैमरे से फोटो लें",
    "कोई मंडी नहीं मिली": "ಯಾವುದೇ ಮಾರುಕಟ್ಟೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    "क्विंटल": "क्विंटल",
    "क्विंटल (Qtl)": "क्विंटल (Qtl)",
    "खरीद मात्रा:": "खरीद मात्रा:",
    "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें": "खरीदारों के आर्डर स्वीकारें व पेमेंट देखें",
    "खरीफ": "खरीफ",
    "खर्च मद (Item)": "खर्च मद (Item)",
    "खर्च, समय अवधि व शुद्ध मुनाफा": "खर्च, समय अवधि व शुद्ध मुनाफा",
    "गाइड": "गाइड",
    "गेहूं": "गेहूं",
    "गेहूं (HD-2967)": "गेहूं (HD-2967)",
    "गेहूं (Indore Mandi)": "गेहूं (Indore Mandi)",
    "गैलरी से अपलोड": "गैलरी से अपलोड",
    "ग्रेड:": "ग्रेड:",
    "चरणबद्ध बजट आवश्यकता (Phase-wise Cash Flow):": "ಹಂತ ಹಂತದ ಬಜೆಟ್ ಅಗತ್ಯತೆ (Cash Flow):",
    "जज डेमो के लिए डायरेक्ट लॉगिन:": "जज डेमो के लिए डायरेक्ट लॉगिन:",
    "जनवरी (January)": "जनवरी (January)",
    "जिला: *": "जिला: *",
    "जुलाई (July)": "जुलाई (July)",
    "जून (June)": "जून (June)",
    "ठीक है (Done)": "ಸರಿ (Done)",
    "डिलीवरी विकल्प:": "डिलीवरी विकल्प:",
    "डिलीवरी शुल्क:": "डिलीवरी शुल्क:",
    "डैशबोर्ड पर वापस जाएं": "डैशबोर्ड पर वापस जाएं",
    "तिलहन (Oilseed)": "तिलहन (Oilseed)",
    "थोक आर्डर सफलतापूर्वक दर्ज हुआ!": "थोक आर्डर सफलतापूर्वक दर्ज हुआ!",
    "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।": "थोक खरीद आर्डर, वेयरहाउस डिलीवरी ट्रैकिंग, 0% ब्रोकरेज और सत्यापित A-Grade फसल लॉट मैनेजमेंट।",
    "थोक फसल खरीद व आर्डर": "थोक फसल खरीद व आर्डर",
    "दर:": "दर:",
    "दलहन (Pulse)": "दलहन (Pulse)",
    "दिसंबर (December)": "दिसंबर (December)",
    "दूरी: 45 KM": "दूरी: 45 KM",
    "नई फसल जोड़ें": "नई फसल जोड़ें",
    "नकदी (Cash Crop)": "नकदी (Cash Crop)",
    "नया OTP कोड:": "नया OTP कोड:",
    "नया टेस्ट खरीदार आर्डर जोड़ें": "नया टेस्ट खरीदार आर्डर जोड़ें",
    "नवंबर (November)": "नवंबर (November)",
    "नाम:": "नाम:",
    "पता:": "पता:",
    "परिवहन साधन:": "परिवहन साधन:",
    "पिन / OTP लॉगिन": "पिन / OTP लॉगिन",
    "पिन देखें / छिपाएं": "पिन देखें / छिपाएं",
    "पिन भूल गए? (Reset via OTP)": "पिन भूल गए? (Reset via OTP)",
    "पिन लॉगिन पर वापस जाएं": "पिन लॉगिन पर वापस जाएं",
    "पूरा नाम (Full Name): *": "पूरा नाम (Full Name): *",
    "पूरा पता / गाँव / वेयरहाउस: *": "पूरा पता / गाँव / वेयरहाउस: *",
    "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)": "पूरा पता / गाँव / वेयरहाउस: * (अनिवार्य)",
    "प्रति एकड़ (₹/Acre)": "प्रति एकड़ (₹/Acre)",
    "प्रति एकड़ विस्तृत खर्च तालिका (Itemized Cost Breakdown):": "ಪ್ರತಿ ಎಕರೆಗೆ ವಿವರವಾದ ವೆಚ್ಚದ ಪಟ್ಟಿ:",
    "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।": "प्रमाणित बीजोपचार और CRI स्टेज (21 दिन) पर समयबद्ध पहली सिंचाई से पैदावार 15-20% बढ़ती है।",
    "प्रमुख फसलें": "प्रमुख फसलें",
    "प्रमुख फसलों का प्रति एकड़ वैज्ञानिक खाद चार्ट": "ಎಕರೆಗೆ ವೈಜ್ಞಾನಿಕ ರಸಗೊಬ್ಬರ ಡೋಸೇಜ್ ಚಾರ್ಟ್",
    "प्रमुख मंडियां": "प्रमुख मंडियां",
    "प्राप्त आर्डर व स्वीकृति": "प्राप्त आर्डर व स्वीकृति",
    "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन": "प्राप्त फसल आर्डर व स्वीकृति प्रबंधन",
    "प्रोफाइल, बैंक खाता व आधार KYC": "प्रोफाइल, बैंक खाता व आधार KYC",
    "फरवरी (February)": "फरवरी (February)",
    "फली भराव:": "फली भराव:",
    "फसल की नमी, चमक व मंडी अनुभव लिखें...": "फसल की नमी, चमक व मंडी अनुभव लिखें...",
    "फसल गुणवत्ता समीक्षाएं": "फसल गुणवत्ता समीक्षाएं",
    "फसल चुनें या अपनी फसल दर्ज करें:": "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಕಸ್ಟಮ್ ಬೆಳೆಯನ್ನು ನಮೂದಿಸಿ:",
    "फसल जोड़ें": "ಬೆಳೆ ಸೇರಿಸಿ",
    "फसल जोड़ें (Add Crop)": "फसल जोड़ें (Add Crop)",
    "फसल नाम: *": "फसल नाम: *",
    "फसल पर फोकस करें": "फसल पर फोकस करें",
    "फसल बजट": "फसल बजट",
    "फसल बजट व ROI कैलकुलेटर": "फसल बजट व ROI कैलकुलेटर",
    "फसल बजट व लागत चार्ट": "फसल बजट व लागत चार्ट",
    "फसल भाव और गुणवत्ता तुलना करें - सही दाम, भरोसेमंद खरीदार!": "ಬೆಳೆ ದರಗಳು & ಗುಣಮಟ್ಟವನ್ನು ಹೋಲಿಸಿ - ಉತ್ತಮ ಬೆಲೆ, ವಿಶ್ವಾಸಾರ್ಹ ಖರೀದಿದಾರರು!",
    "फसल मात्रा:": "फसल मात्रा:",
    "फसल लागत, समय व बजट कैलकुलेटर": "ಬೆಳೆ ವೆಚ್ಚ, ಸಮಯ & ಬಜೆಟ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    "फसल:": "फसल:",
    "फाइल चुनें": "फाइल चुनें",
    "फीडबैक दें:": "फीडबैक दें:",
    "फूल अवस्था:": "फूल अवस्था:",
    "फूल आने पर:": "फूल आने पर:",
    "फोन नंबर: *": "फोन नंबर: *",
    "बंद करें": "बंद करें",
    "बदलें (Switch)": "बदलें (Switch)",
    "बारिश संभावना (Rain)": "ಮಳೆಯ ಸಂಭವನೀಯತೆ (Rain)",
    "बिचौलिए के मुकाबले अतिरिक्त फायदा!": "बिचौलिए के मुकाबले अतिरिक्त फायदा!",
    "बुवाई समय:": "बुवाई समय:",
    "बैंक IFSC कोड:": "बैंक IFSC कोड:",
    "बैंक खाता संख्या (Account No.):": "बैंक खाता संख्या (Account No.):",
    "बैंक नाम व शाखा (Bank & Branch):": "बैंक नाम व शाखा (Bank & Branch):",
    "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।": "भारत के कृषि डिजिटल परिवर्तन और अन्नदाताओं के सशक्तिकरण के उद्देश्य से निर्मित।",
    "भाव": "भाव",
    "भाषा बदलें / Switch Language": "भाषा बदलें / Switch Language",
    "मंडियां": "मंडियां",
    "मंडी नाम: *": "मंडी नाम: *",
    "मंडी, जिला या फसल खोजें...": "मंडी, जिला या फसल खोजें...",
    "मंडी:": "मंडी:",
    "मई (May)": "मई (May)",
    "मार्च (March)": "मार्च (March)",
    "मासिक फसल बुवाई व खाद पंचांग (Agri-Calendar)": "ಮಾಸಿಕ ಬೆಳೆ ಬಿತ್ತನೆ & ರಸಗೊಬ್ಬರ ಕ್ಯಾಲೆಂಡರ್",
    "मुख्य विशेषताएं व सुविधाएं (Key Pillars):": "मुख्य विशेषताएं व सुविधाएं (Key Pillars):",
    "मुनाफा कैलकुलेटर": "मुनाफा कैलकुलेटर",
    "में": "में",
    "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।": "मेन्यू से अपनी फसल (गेहूं, सरसों, प्याज आदि) चुनें।",
    "मॉडल भाव (₹): *": "मॉडल भाव (₹): *",
    "मोबाइल नंबर (Mobile Number): *": "मोबाइल नंबर (Mobile Number): *",
    "मोबाइल नंबर: *": "मोबाइल नंबर: *",
    "मौसम पूर्वानुमान व फसल-खाद सलाहकार": "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ & ರಸಗೊಬ್ಬರ ಸಲಹೆಗಾರ",
    "मौसम बुवाई व सिंचाई के लिए अनुकूल है। यूरिया की टॉप-ड्रेसिंग सुबह या शाम को करें।": "ಬಿತ್ತನೆ ಮತ್ತು ನೀರಾವರಿಗೆ ಹವಾಮಾನ ಅನುಕೂಲಕರವಾಗಿದೆ.",
    "मौसम व फसल बजट": "मौसम व फसल बजट",
    "मौसम व फसल बजट चार्ट देखें": "मौसम व फसल बजट चार्ट देखें",
    "मौसम सलाह": "मौसम सलाह",
    "मौसम, फसल बजट व कैमरा मेन्यू": "मौसम, फसल बजट व कैमरा मेन्यू",
    "यह आर्डर किसान के": "यह आर्डर किसान के",
    "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।": "यह पोर्टल किसानों को सही भाव व शुद्ध मुनाफा और व्यापारियों को थोक खरीद देता है।",
    "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।": "यह फोटो सीधे खेत या मंडी लॉट से किसान द्वारा अपलोड की गई है।",
    "रद्द करें": "रद्द करें",
    "रद्द करें (Cancel)": "रद्द करें (Cancel)",
    "रबी": "रबी",
    "रबी फसल": "ರಬಿ ಬೆಳೆ",
    "राज्य (State): *": "राज्य (State): *",
    "राज्य (State): * (अनिवार्य)": "राज्य (State): * (अनिवार्य)",
    "राज्य: *": "राज्य: *",
    "रोपाई समय:": "रोपाई समय:",
    "लंबित (Pending)": "लंबित (Pending)",
    "लाइव GPS मौसम व कृषि सलाहकार": "लाइव GPS मौसम व कृषि सलाहकार",
    "लाइव कैमरा क्वालिटी प्रमाणीकरण": "लाइव कैमरा क्वालिटी प्रमाणीकरण",
    "लाइव कैमरा फसल स्नैप": "लाइव कैमरा फसल स्नैप",
    "लाइव कैमरा से फसल फोटो लें": "लाइव कैमरा से फसल फोटो लें",
    "लाइव कैमरा स्नैप": "लाइव कैमरा स्नैप",
    "लाइव मंडियां": "लाइव मंडियां",
    "लाइव मौसम व फसल सलाह": "लाइव मौसम व फसल सलाह",
    "लागत घटाने व मुनाफा बढ़ाने के वैज्ञानिक उपाय (Expert Tips):": "ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು ಲಾಭ ಹೆಚ್ಚಿಸಲು ವೈಜ್ಞಾನಿಕ ಸಲಹೆಗಳು:",
    "लागत व ROI": "लागत व ROI",
    "लॉगिन": "ಲಾಗಿನ್",
    "लॉगिन करने के लिए 4 अंकों का गुप्त पिन": "लॉगिन करने के लिए 4 अंकों का गुप्त पिन",
    "लॉगिन व पिन सेटअप सफल रहा!": "लॉगिन व पिन सेटअप सफल रहा!",
    "वापस जाएं": "वापस जाएं",
    "विवरण (Description)": "विवरण (Description)",
    "वेयरहाउस पता: *": "वेयरहाउस पता: *",
    "व्यापारी आईडी विशेष": "व्यापारी आईडी विशेष",
    "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):": "व्यापारी थोक खरीद डैशबोर्ड (Buyer Trade Services):",
    "व्यापारी नाम: *": "व्यापारी नाम: *",
    "शुद्ध इन-हैंड कमाई:": "शुद्ध इन-हैंड कमाई:",
    "शुद्ध मुनाफा (372% ROI)": "शुद्ध मुनाफा (372% ROI)",
    "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा": "सच्चा भाव • फसल गुणवत्ता • अधिक मुनाफा",
    "सत्यापित करें व पिन सेव करें": "सत्यापित करें व पिन सेव करें",
    "सत्यापित समीक्षाएं": "ಪರಿಶೀಲಿಸಿದ ವಿಮರ್ಶೆಗಳು",
    "सबमिट करें": "सबमिट करें",
    "सबसे अधिक भाव (Highest Price)": "ಹೆಚ್ಚಿನ ಬೆಲೆ ಮೊದಲು",
    "सबसे नजदीक (Nearest Distance)": "ಹತ್ತಿರದ ದೂರ ಮೊದಲು",
    "सब्जी (Vegetable)": "सब्जी (Vegetable)",
    "सभी (All)": "सभी (All)",
    "सभी फसलें": "ಎಲ್ಲಾ ಬೆಳೆಗಳು",
    "सभी राज्य (All States)": "ಎಲ್ಲಾ ರಾಜ್ಯಗಳು",
    "समझ गए": "समझ गए",
    "समझ गए (Done)": "ತಿಳಿಯಿತು (Done)",
    "समीक्षाएं (Reviews):": "समीक्षाएं (Reviews):",
    "सल्फर लिक्विड (2 ml/लीटर) स्प्रे": "सल्फर लिक्विड (2 ml/लीटर) स्प्रे",
    "सिंचाई के बाद 35 kg यूरिया": "सिंचाई के बाद 35 kg यूरिया",
    "सितंबर (September)": "सितंबर (September)",
    "सीधे कैमरे से फोटो लें व सत्यापित करें": "सीधे कैमरे से फोटो लें व सत्यापित करें",
    "सुरक्षित व पारदर्शी": "सुरक्षित व पारदर्शी",
    "स्क्रीन पर दिया कोड डालें": "स्क्रीन पर दिया कोड डालें",
    "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।": "स्थान-आधारित सटीक मौसम डेटा, 12-महीने का बुवाई/खाद पंचांग और समयबद्ध कृषि सुरक्षा अलर्ट।",
    "हमारा विजन व उद्देश्य (Our Core Mission)": "हमारा विजन व उद्देश्य (Our Core Mission)",
    "हमारे बारे में (About Us)": "हमारे बारे में (About Us)",
    "हवा की गति (Wind)": "ಗಾಳಿಯ ವೇಗ (Wind)",
    "हवा में नमी (Humidity)": "ತೇವಾಂಶ (Humidity)",
    "हवा में नमी 72% होने से सिंचाई खर्च में ₹600/एकड़ की बचत; कीटनाशक/फंगस सुरक्षा शामिल।": "72% ತೇವಾಂಶದಿಂದ ನೀರಾವರಿ ವೆಚ್ಚದಲ್ಲಿ ಎಕರೆಗೆ ₹600 ಉಳಿತಾಯ.",
    "हिन्दी ▾": "हिन्दी ▾",
    "↺ दोबारा लें": "↺ दोबारा लें",
    "↺ बदलें": "↺ बदलें",
    "⏳ लंबित (Pending)": "⏳ लंबित (Pending)",
    "⏳ लंबित आर्डर": "⏳ लंबित आर्डर",
    "☁️ कपास (Cotton) - खरीफ": "☁️ कपास (Cotton) - खरीफ",
    "☰ फसल चुनें": "☰ फसल चुनें",
    "⚡ पिन से तुरंत लॉगिन करें (Quick Login)": "⚡ पिन से तुरंत लॉगिन करें (Quick Login)",
    "✅ आधार सत्यापित (KYC Verified)": "✅ आधार सत्यापित (KYC Verified)",
    "✅ थोक आर्डर कन्फर्म करें": "✅ थोक आर्डर कन्फर्म करें",
    "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!": "✅ प्रोफाइल, बैंक खाता और आधार KYC सफलतापूर्वक अपडेट हो गया है!",
    "✅ फीडबैक जुड़ गया है!": "✅ फीडबैक जुड़ गया है!",
    "✅ सत्यापित": "✅ सत्यापित",
    "✅ स्वीकृत (Accepted)": "✅ स्वीकृत (Accepted)",
    "✅ स्वीकृत / तैयार": "✅ स्वीकृत / तैयार",
    "✍️ अन्य फसल लिखें (Custom)": "✍️ ಇತರ ಬೆಳೆಯನ್ನು ಬರೆಯಿರಿ (Custom)",
    "✓ बजट बनाएं (Calculate)": "✓ बजट बनाएं (Calculate)",
    "✓ यह फोटो सेव करें (Save)": "✓ यह फोटो सेव करें (Save)",
    "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!": "✨ अगली बार आप अपने 4-अंकों के पिन से तुरंत लॉगिन कर सकेंगे!",
    "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।": "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।",
    "➕ नई फसल": "➕ ಹೊಸ ಬೆಳೆ",
    "➕ नया खाता / नया पिन बनाएं": "➕ नया खाता / नया पिन बनाएं",
    "➕ नया डेमो आर्डर": "➕ नया डेमो आर्डर",
    "⭐ 92% मौसम अनुकूलता": "⭐ 92% ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ",
    "⭐ सबसे अच्छी गुणवत्ता (Highest Rating)": "⭐ ಅತ್ಯುತ್ತಮ ಗುಣಮಟ್ಟದ ರೇಟಿಂಗ್",
    "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए": "🇮🇳 भारत के सभी कृषि क्षेत्रों के लिए",
    "🌦️ वर्तमान लाइव मौसम अनुसार बजट अनुकूलन:": "🌦️ ಲೈವ್ ಹವಾಮಾನದ ಪ್ರಕಾರ ಬಜೆಟ್ ಹೊಂದಾಣಿಕೆ:",
    "🌱 सोयाबीन (Soybean)": "🌱 सोयाबीन (Soybean)",
    "🌱 सोयाबीन (Soybean) - खरीफ": "🌱 सोयाबीन (Soybean) - खरीफ",
    "🌽 मक्का (Maize/Corn) - खरीफ/जायद": "🌽 मक्का (Maize/Corn) - खरीफ/जायद",
    "🌾 अन्नपूर्णा सेतु में स्वागत है!": "🌾 अन्नपूर्णा सेतु में स्वागत है!",
    "🌾 किसान": "🌾 किसान",
    "🌾 किसान डेमो": "🌾 किसान डेमो",
    "🌾 किसान डेमो (PIN: 1111)": "🌾 किसान डेमो (PIN: 1111)",
    "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें": "🌾 किसान पोर्टल पर आर्डर देखें व स्वीकार करें",
    "🌾 गेहूं (Wheat)": "🌾 गेहूं (Wheat)",
    "🌾 गेहूं (Wheat) - रबी": "🌾 गेहूं (Wheat) - रबी",
    "🌾 पंजीकृत किसान": "🌾 पंजीकृत किसान",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) व मंडी मूल्य मानकों पर आधारित",
    "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित": "🌾 भारतीय कृषि अनुसंधान परिषद (ICAR) वैज्ञानिक मानकों पर आधारित",
    "🌾 मैं किसान हूँ (Farmer)": "🌾 मैं किसान हूँ (Farmer)",
    "🌾 सभी फसलें": "🌾 ಎಲ್ಲಾ ಬೆಳೆಗಳು",
    "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें": "🌾 स्पष्ट रोशनी में फसल का लॉट / दाना केंद्र में रखें",
    "🌿 सरसों (Mustard)": "🌿 सरसों (Mustard)",
    "🌿 सरसों (Mustard) - रबी": "🌿 सरसों (Mustard) - रबी",
    "🍅 टमाटर (Tomato) - रबी/खरीफ": "🍅 टमाटर (Tomato) - रबी/खरीफ",
    "🍚 धान (Paddy)": "🍚 धान (Paddy)",
    "🍚 धान / चावल (Paddy) - खरीफ": "🍚 धान / चावल (Paddy) - खरीफ",
    "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!": "🎉 नई फसल लाइव लिस्ट में जुड़ गई है!",
    "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)": "🏬 स्वयं मंडी से उठाव (Self Pickup - ₹0)",
    "💾 प्रोफाइल व बैंक विवरण सेव करें": "💾 प्रोफाइल व बैंक विवरण सेव करें",
    "📍 इंदौर (Indore), Madhya Pradesh": "📍 इंदौर (Indore), Madhya Pradesh",
    "📍 लाइव GPS लोकेशन": "📍 लाइव GPS लोकेशन",
    "📖 गाइड": "📖 ಮಾರ್ಗದರ್ಶಿ",
    "📡 GPS लाइव": "📡 GPS लाइव",
    "📲 OTP भेजें व पिन सेट करें": "📲 OTP भेजें व पिन सेट करें",
    "📸 फोटो खींचें (Capture)": "📸 फोटो खींचें (Capture)",
    "🔍 भाव व दूरी की तुलना करें": "🔍 भाव व दूरी की तुलना करें",
    "🔑 4-अंकों का लॉगिन पिन (Change PIN):": "🔑 4-अंकों का लॉगिन पिन (Change PIN):",
    "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *": "🔑 4-अंकों का लॉगिन पिन बनाएं (Set Login PIN): *",
    "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है": "🔒 आपका बैंक व आधार डेटा 256-Bit SSL एन्क्रिप्टेड है",
    "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है": "🔒 लाइव कैमरा फोटो सीधे फसल लॉट से लिंक होती है",
    "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)": "🚚 मंडी से वेयरहाउस डिलीवरी (+ ₹15/Q)",
    "🚚 मिनी ट्रक (₹28/KM)": "🚚 मिनी ट्रक (₹28/KM)",
    "🚚 रवाना (Dispatched)": "🚚 रवाना (Dispatched)",
    "🚚 रवाना / डिलीवर्ड": "🚚 रवाना / डिलीवर्ड",
    "🚜 ट्रैक्टर ट्रॉली (₹22/KM)": "🚜 ट्रैक्टर ट्रॉली (₹22/KM)",
    "🚶 स्वयं का साधन (₹0)": "🚶 स्वयं का साधन (₹0)",
    "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)": "🛒 मैं व्यापारी / खरीदार हूँ (Buyer)",
    "🛒 व्यापारी डेमो": "🛒 व्यापारी डेमो",
    "🛒 व्यापारी डेमो (PIN: 2222)": "🛒 व्यापारी डेमो (PIN: 2222)",
    "🛡️ आधार सत्यापित करें": "🛡️ आधार सत्यापित करें",
    "🛡️ सुरक्षा गारंटी": "🛡️ सुरक्षा गारंटी",
    "🛻 पिकअप वैन (₹16/KM)": "🛻 पिकअप वैन (₹16/KM)",
    "🥔 आलू (Potato) - रबी": "🥔 आलू (Potato) - रबी",
    "🧄 लहसुन (Garlic) - रबी": "🧄 लहसुन (Garlic) - रबी",
    "🧅 प्याज (Onion) - रबी/खरीफ": "🧅 प्याज (Onion) - रबी/खरीफ",
    "🧮 मुनाफा निकालें / 🛒 थोक खरीद": "🧮 मुनाफा निकालें / 🛒 थोक खरीद",
    "🫘 चना (Gram/Chickpea) - रबी": "🫘 चना (Gram/Chickpea) - रबी",
    "🫛 मूंग / उड़द (Moong) - जायद/खरीफ": "🫛 मूंग / उड़द (Moong) - जायद/खरीफ"
  }
};

// =============================================================================
// UNIVERSAL 100% DOM TRANSLATION ENGINE
// =============================================================================
function translateDOM(lang) {
    if (!lang) lang = currentLang || 'hi';
    const dict = DOM_PHRASE_MAP[lang] || {};

    function translateText(str) {
        if (!str || typeof str !== 'string') return str;
        const trimmed = str.trim();
        if (!trimmed) return str;
        
        if (lang === 'hi') {
            return str;
        }
        
        if (dict[trimmed]) {
            return str.replace(trimmed, dict[trimmed]);
        }
        
        // Universal fallbacks for English
        if (lang === 'en') {
            return str
                .replace(/गेहूं/g, 'Wheat')
                .replace(/सरसों/g, 'Mustard')
                .replace(/धान/g, 'Paddy')
                .replace(/सोयाबीन/g, 'Soybean')
                .replace(/चना/g, 'Gram')
                .replace(/मक्का/g, 'Maize')
                .replace(/आलू/g, 'Potato')
                .replace(/प्याज/g, 'Onion')
                .replace(/लहसुन/g, 'Garlic')
                .replace(/टमाटर/g, 'Tomato')
                .replace(/मूंग/g, 'Moong')
                .replace(/कपास/g, 'Cotton')
                .replace(/बाजरा/g, 'Bajra')
                .replace(/मंडी/g, 'Mandi')
                .replace(/भाव/g, 'Rate')
                .replace(/क्विंटल/g, 'Quintal')
                .replace(/टन/g, 'Tons')
                .replace(/दिन/g, 'Days')
                .replace(/एकड़/g, 'Acre')
                .replace(/रबी/g, 'Rabi')
                .replace(/खरीफ/g, 'Kharif')
                .replace(/किसान/g, 'Farmer')
                .replace(/व्यापारी/g, 'Buyer')
                .replace(/वापस जाएं/g, 'Back')
                .replace(/समझ गए/g, 'Got it')
                .replace(/ठीक है/g, 'Done')
                .replace(/सबमिट करें/g, 'Submit')
                .replace(/बदलें/g, 'Change');
        }
        return str;
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
        const parentName = node.parentNode ? node.parentNode.nodeName.toUpperCase() : '';
        if (parentName === 'SCRIPT' || parentName === 'STYLE') continue;

        if (node.__origText === undefined) {
            node.__origText = node.nodeValue;
        }

        if (lang === 'hi') {
            node.nodeValue = node.__origText;
        } else {
            const baseText = node.__origText;
            if (baseText && /[\u0900-\u097F]/.test(baseText)) {
                node.nodeValue = translateText(baseText);
            }
        }
    }

    const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
    inputs.forEach(el => {
        if (el.__origPlaceholder === undefined) el.__origPlaceholder = el.placeholder;
        if (lang === 'hi') el.placeholder = el.__origPlaceholder;
        else if (/[\u0900-\u097F]/.test(el.__origPlaceholder)) el.placeholder = translateText(el.__origPlaceholder);
    });

    const options = document.querySelectorAll('option');
    options.forEach(opt => {
        if (opt.__origText === undefined) opt.__origText = opt.text;
        if (lang === 'hi') opt.text = opt.__origText;
        else if (/[\u0900-\u097F]/.test(opt.__origText)) opt.text = translateText(opt.__origText);
    });
}


function setLanguage(langCode) {
    if (!DICT[langCode]) langCode = 'hi';
    currentLang = langCode;
    try {
        localStorage.setItem('annapurna_lang', langCode);
    } catch(e) {}

    updateLanguageUI();
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
    updateWeatherNavDisplay();
    renderLanguageModalGrid();
    updateNavbar();
    if (typeof renderOrdersList === 'function') renderOrdersList();
    if (typeof translateDOM === 'function') translateDOM(langCode);
    if (typeof initDefaultAiWelcome === 'function' && aiChatHistory.length <= 1) {
        initDefaultAiWelcome();
    }
    closeModal('languageModal');

    if (document.getElementById('weatherModal') && !document.getElementById('weatherModal').classList.contains('hidden')) {
        updateWeatherModalContent();
        const curIdx = parseInt(document.getElementById('calendarMonthSelect').value) || 7;
        renderCalendarMonth(curIdx);
    }
}

function toggleLanguage() {
    openLanguageModal();
}

function openLanguageModal() {
    renderLanguageModalGrid();
    openModal('languageModal');
}

function updateLanguageUI() {
    const langObj = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];
    const displayEl = document.getElementById('currentLangDisplayLabel');
    if (displayEl) {
        displayEl.innerText = `${langObj.flag} ${langObj.name}`;
    }
    const btnEl = document.getElementById('langBtnText');
    if (btnEl) {
        btnEl.innerText = `${langObj.name} ▾`;
    }
    const loginLangBtn = document.getElementById('loginLangBtnText');
    if (loginLangBtn) {
        loginLangBtn.innerText = langObj.name;
    }
}

function renderLanguageModalGrid() {
    const grid = document.getElementById('languageModalGrid');
    if (!grid) return;

    grid.innerHTML = SUPPORTED_LANGUAGES.map(lang => {
        const isActive = (lang.code === currentLang);
        return `
            <button type="button" onclick="setLanguage('${lang.code}')" class="flex items-center justify-between p-3 rounded-2xl border-2 transition cursor-pointer text-left ${isActive ? 'bg-sage-100/80 border-sage-700 shadow-md ring-2 ring-sage-500/30' : 'bg-sand-50/70 hover:bg-sand-100 border-sand-200 hover:border-sand-400'}">
                <div class="flex items-center gap-2.5">
                    <span class="text-2xl shrink-0">${lang.flag}</span>
                    <div>
                        <div class="text-xs sm:text-sm font-black text-sage-950 flex items-center gap-1.5">
                            <span>${lang.name}</span>
                            <span class="text-[10px] text-sand-700 font-semibold">(${lang.englishName})</span>
                        </div>
                        <div class="text-[10px] text-sand-800 font-medium mt-0.5">${lang.region}</div>
                    </div>
                </div>
                ${isActive ? '<span class="w-6 h-6 rounded-full bg-sage-700 text-white flex items-center justify-center text-xs font-black shrink-0 shadow-sm">✓</span>' : '<span class="text-xs text-sand-400 shrink-0">➔</span>'}
            </button>
        `;
    }).join('');
}


function updateAllTexts() {
    const t = DICT[currentLang] || DICT['hi'];
    const isBuyer = (currentUser && currentUser.role === 'buyer');

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.innerText = val;
    };
    const setHtml = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.innerHTML = val;
    };

    // 1. Ticker & Header Row 1
    setText('tickerText', t.tickerText);
    setText('tickerReviews', t.tickerReviews);
    setText('tickerHelp', t.tickerHelp);
    setText('tickerCommission', t.tickerCommission);
    setText('brandTitle', t.brandTitle);
    setText('brandTagline', t.brandTagline);
    setText('aboutUsNavText', t.aboutUsNavBtn);
    setText('howToUseBtnText', t.howToUseBtn);
    setText('addCropBtnText', t.addCropBtn);
    setText('addCropMobileText', t.addCropMobile);
    setText('guideMobileText', t.howToUseBtn);
    setText('loginBtnText', t.loginBtn);

    // 2. Row 2 Navigation & Counts
    setHtml('navMandisCountLabel', `✨ <strong class="text-sage-950">30+</strong> ${t.navMandisLabel}`);
    setHtml('navCropsCountLabel', `🌾 <strong class="text-sage-950">14+</strong> ${t.navCropsLabel}`);

    // Agri Menu Titles (Desktop & Mobile)
    setText('agriMenuBtnTitle', t.agriMenuBtnTitle);
    setText('agriMenuMobileText', t.agriServicesTitle);
    setText('agriToolsMenuHeader', t.agriToolsMenuHeader);
    setText('agriToolsMenuHeaderMobile', t.agriToolsMenuHeader);

    // Agri Menu Items
    setText('agriMenuWeatherTitle', t.agriMenuWeatherTitle);
    setText('agriMenuWeatherSub', t.agriMenuWeatherSub);
    setText('agriMenuWeatherTitleMobile', t.agriMenuWeatherTitle);
    setText('agriMenuWeatherSubMobile', t.agriMenuWeatherSub);

    setText('agriMenuBudgetTitle', t.agriMenuBudgetTitle);
    setText('agriMenuBudgetSub', t.agriMenuBudgetSub);
    setText('agriMenuBudgetTitleMobile', t.agriMenuBudgetTitle);
    setText('agriMenuBudgetSubMobile', t.agriMenuBudgetSub);

    setText('agriMenuCameraTitle', t.agriMenuCameraTitle);
    setText('agriMenuCameraSub', t.agriMenuCameraSub);
    setText('agriMenuCameraTitleMobile', t.agriMenuCameraTitle);
    setText('agriMenuCameraSubMobile', t.agriMenuCameraSub);

    setText('agriMenuOrdersTitle', t.agriMenuOrdersTitle);
    setText('agriMenuOrdersSub', t.agriMenuOrdersSub);
    setText('agriMenuOrdersTitleMobile', t.agriMenuOrdersTitle);
    setText('agriMenuOrdersSubMobile', t.agriMenuOrdersSub);

    // 3. Hero Section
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

    // 4. Search & Filters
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

    // 5. Modals - About Us, Weather, Budget
    setText('aboutUsModalTitle', t.aboutUsModalTitle);
    setText('aboutUsModalSub', t.aboutUsModalSub);
    setText('aboutUsDoneBtnText', t.aboutUsDoneBtnText);

    setText('weatherModalTitle', t.weatherModalTitle);
    setText('weatherModalSub', t.weatherModalSub);
    setText('weatherDoneBtnText', t.weatherDoneBtnText);

    setText('budgetModalHeaderTitle', t.budgetModalHeaderTitle);
    setText('budgetModalHeaderSub', t.budgetModalHeaderSub);
    setText('budgetCropSelectLabel', t.budgetCropSelectLabel);
    setText('budgetAreaLabel', t.budgetAreaLabel);
    setText('budgetDurationSub', t.budgetDurationSub);
    setText('budgetTotalCostSub', t.budgetTotalCostSub);
    setText('budgetTableTitle', t.budgetTableTitle);
    setText('budgetTimelineTitle', t.budgetTimelineTitle);
    setText('budgetTipHeader', t.budgetTipHeader);
    setText('budgetDoneBtnText', t.budgetDoneBtnText);

    // 6. Orders Modal
    setText('ordersModalTitle', t.ordersModalTitle);
    setText('ordersModalSub', t.ordersModalSub);
    setText('orderTab_all', t.ordersTabAll);
    setText('orderTab_pending', t.ordersTabPending);
    setText('orderTab_accepted', t.ordersTabAccepted);
    setText('orderTab_dispatched', t.ordersTabDispatched);

    // 7. Login & PIN Modal (ALL 18 ELEMENTS)
    setText('loginModalHeaderTitle', t.loginHeaderTitle);
    setText('loginModalHeaderSub', t.loginHeaderSub);
    
    // View 0: Quick PIN Screen
    setText('loginSwitchUserText', t.loginSwitchUserText);
    setText('quickPinLabel', t.quickPinLabel);
    setText('quickPinLoginBtnText', t.quickPinBtn);
    setText('loginCreateNewPinText', t.loginCreateNewPinText);
    setText('loginForgotPinText', t.loginForgotPinText);
    setText('loginJudgeDemoLabel', t.loginJudgeDemoLabel);
    setText('quickPinFarmerDemoText', t.quickPinFarmerDemoText);
    setText('quickPinBuyerDemoText', t.quickPinBuyerDemoText);

    // View 1: Registration Screen
    setText('loginWelcomeTitle', t.loginWelcomeTitle);
    setText('loginWelcomeDesc', t.loginWelcomeDesc);
    setText('loginRoleLabel', t.loginRoleLabel);
    setText('loginRoleFarmerOpt', t.loginRoleFarmer);
    setText('loginRoleBuyerOpt', t.loginRoleBuyer);
    setText('loginNameLabel', t.loginNameLabel);
    setText('loginPhoneLabel', t.loginPhoneLabel);
    setText('loginStateLabel', t.loginStateLabel);
    setText('loginAddressLabel', t.loginAddressLabel);
    setText('loginFarmerDemoText', t.loginFarmerDemoText);
    setText('loginBuyerDemoText', t.loginBuyerDemoText);
    setText('loginBackText', t.loginBackBtn);

    // View 2: OTP Screen
    setText('loginOtpTitle', t.loginOtpTitle);
    setText('loginOtpSub', t.loginOtpSub);
    setText('loginOtpSentTo', t.loginOtpSentTo);
    setText('loginOtpInputLabel', t.loginOtpInputLabel);
    setText('loginChangeNumberText', t.loginChangeNumberText);
    setText('loginVerifyOtpText', t.loginVerifyOtpText);

    // View 3: Success Screen & Footer
    setText('loginSuccessTitle', t.loginSuccessTitle);
    setText('loginSuccessHint', t.loginSuccessHint);
    setText('loginFooterSecureText', t.loginFooterSecureText);
    setText('loginFooterModeText', t.loginFooterModeText);

    // 8. Profile & KYC Modal
    setText('profileModalTitle', t.profileModalTitle);
    setText('profileModalSub', t.profileModalSub);
    setText('profSec1Title', t.profSec1Title);
    setText('profSec2Title', t.profSec2Title);
    setText('profSec3Title', t.profSec3Title);
    setText('verifyAadhaarBtnText', t.verifyAadhaarBtnText);
    setText('saveProfBtnText', t.saveProfBtnText);

    // 9. Calc Modal & Chart Modal & Feedback Modal
    setText('calcModalTitle', t.calcModalTitle);
    setText('calcMandiLabel', t.calcMandiLabel);
    setText('calcRateLabel', t.calcRateLabel);
    setText('calcCropQtyLabel', t.calcCropQtyLabel);
    setText('calcTransportLabel', t.calcTransportLabel);
    setText('calcGrossLabel', t.calcGrossLabel);
    setText('calcFreightLabel', t.calcFreightLabel);
    setText('calcNetEarnLabel', t.calcNetEarnLabel);
    setText('calcCloseBtnText', t.calcCloseBtnText);

    setText('chartModalTitle', t.chartModalTitle);
    setText('chartCloseBtnText', t.chartCloseBtnText);

    setText('feedbackModalTitle', t.feedbackModalTitle);
    setText('feedbackReviewsHeader', t.feedbackReviewsHeader);
    setText('feedbackGiveHeader', t.feedbackGiveHeader);
    setText('feedbackSubmitBtnText', t.feedbackSubmitBtnText);
    setText('feedbackCloseBtnText', t.feedbackCloseBtnText);

    // 10. Crop Photo & Live Camera Modals
    setText('cropPhotoModalTitle', t.cropPhotoModalTitle);
    setText('cropPhotoDoneBtnText', t.cropPhotoDoneBtnText);

    setText('liveCameraModalTitle', t.liveCameraModalTitle);
    setText('liveCameraSwitchBtnText', t.liveCameraSwitchBtnText);
    setText('liveCameraCaptureBtnText', t.liveCameraCaptureBtnText);
    setText('liveCameraRetakeBtnText', t.liveCameraRetakeBtnText);
    setText('liveCameraSaveBtnText', t.liveCameraSaveBtnText);

    const pinCreateLabel = document.getElementById('loginPinCreateLabel');
    if (pinCreateLabel) {
        pinCreateLabel.innerHTML = `<span>${t.loginPinCreateLabel}</span> <span class="text-[9px] text-amber-800 font-normal">${currentLang === 'hi' ? 'अगली बार पिन से लॉगिन होगा' : 'Quick login with PIN'}</span>`;
    }

    const sendOtpBtn = document.getElementById('loginSendOtpBtn');
    if (sendOtpBtn) {
        sendOtpBtn.innerHTML = `<i class="fa-solid fa-paper-plane text-sand-200"></i> <span>${t.loginSendOtpBtn}</span>`;
    }

    // Update returning user role tag if PIN login is visible
    const savedUserRoleTag = document.getElementById('savedUserRoleTag');
    if (savedUserRoleTag) {
        const savedUserJson = localStorage.getItem('annapurna_user');
        if (savedUserJson) {
            try {
                const u = JSON.parse(savedUserJson);
                savedUserRoleTag.innerText = (u.role === 'buyer') ? t.savedUserRoleBuyer : t.savedUserRoleFarmer;
                document.getElementById('savedUserNameDisplay').innerText = getUserDisplayName(u);
            } catch(e) {}
        }
    }

    // 11. Role-based Visibility (Vyapari View)
    const agriDesktop = document.getElementById('agriMenuContainerDesktop');
    const agriMobile = document.getElementById('agriMenuContainerMobile');
    const addBtn = document.getElementById('addCropNavBtn');
    const addMobileBtn = document.getElementById('addCropMobileBtn');

    if (isBuyer) {
        if (agriDesktop) agriDesktop.style.display = 'none';
        if (agriMobile) agriMobile.style.display = 'none';
        if (addBtn) addBtn.style.display = 'none';
        if (addMobileBtn) addMobileBtn.style.display = 'none';
    } else {
        if (agriDesktop) agriDesktop.style.display = 'inline-block';
        if (agriMobile) agriMobile.style.display = 'inline-block';
        if (addBtn) addBtn.style.display = 'flex';
        if (addMobileBtn) addMobileBtn.style.display = 'flex';
    }
}


function togglePinVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (!input) return;

    if (input.type === 'password') {
        input.type = 'text';
        if (icon) icon.className = 'fa-solid fa-eye-slash';
    } else {
        input.type = 'password';
        if (icon) icon.className = 'fa-solid fa-eye';
    }
}

// -------------------------------------------------------------
// 8. MODAL CONTROLLERS & PIN SCREEN SWITCHERS
// -------------------------------------------------------------
function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');

    if (id === 'loginModal') {
        const savedUserJson = localStorage.getItem('annapurna_user');
        if (savedUserJson && !currentUser) {
            try {
                const savedUser = JSON.parse(savedUserJson);
                if (savedUser && savedUser.pin) {
                    showPinLoginView(savedUser);
                    return;
                }
            } catch (e) {}
        }
    }
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

function openAboutUsModal() {
    openModal('aboutUsModal');
}

function toggleAgriServicesMenu(event) {
    if (event) {
        event.stopPropagation();
    }
    const dropDesktop = document.getElementById('agriServicesDropdownDesktop');
    const dropMobile = document.getElementById('agriServicesDropdownMobile');
    
    if (dropDesktop) dropDesktop.classList.toggle('hidden');
    if (dropMobile) dropMobile.classList.toggle('hidden');
}

function closeAgriServicesMenu() {
    const dropDesktop = document.getElementById('agriServicesDropdownDesktop');
    const dropMobile = document.getElementById('agriServicesDropdownMobile');
    
    if (dropDesktop) dropDesktop.classList.add('hidden');
    if (dropMobile) dropMobile.classList.add('hidden');
}

// Auto dismiss dropdown when clicked outside
document.addEventListener('click', function(event) {
    const target = event.target;
    if (!target.closest('#agriMenuContainerDesktop') && !target.closest('#agriMenuContainerMobile')) {
        closeAgriServicesMenu();
    }
});

// Switch to 4-Digit Quick PIN View (Cross button is HIDDEN on PIN screen)
function showPinLoginView(savedUser) {
    const step0 = document.getElementById('loginStep0_Pin');
    const step1 = document.getElementById('loginStep1');
    const step2 = document.getElementById('loginStep2');
    const success = document.getElementById('loginSuccessBox');
    const errBox = document.getElementById('pinErrorAlert');
    const closeBtn = document.getElementById('loginModalCloseBtn');

    if (step0) step0.classList.remove('hidden');
    if (step1) step1.classList.add('hidden');
    if (step2) step2.classList.add('hidden');
    if (success) success.classList.add('hidden');
    if (errBox) errBox.classList.add('hidden');
    if (closeBtn) closeBtn.classList.add('hidden'); // Hide cross on PIN page

    if (savedUser) {
        const isBuyer = (savedUser.role === 'buyer');
        const t = DICT[currentLang] || DICT['hi'];
        document.getElementById('savedUserAvatar').innerText = isBuyer ? '🛒' : '🌾';
        document.getElementById('savedUserRoleTag').innerText = isBuyer ? t.savedUserRoleBuyer : t.savedUserRoleFarmer;
        document.getElementById('savedUserNameDisplay').innerText = getUserDisplayName(savedUser);
        document.getElementById('savedUserPhoneDisplay').innerText = `+91 ${savedUser.phone}`;
        
        const pinInput = document.getElementById('quickPinInput');
        if (pinInput) {
            pinInput.value = '';
            setTimeout(() => pinInput.focus(), 150);
        }
    }
}

// Switch to Registration & PIN Setup Form (Cross button is SHOWN on Login page)
function showRegistrationView() {
    const step0 = document.getElementById('loginStep0_Pin');
    const step1 = document.getElementById('loginStep1');
    const step2 = document.getElementById('loginStep2');
    const success = document.getElementById('loginSuccessBox');
    const closeBtn = document.getElementById('loginModalCloseBtn');

    if (step0) step0.classList.add('hidden');
    if (step1) step1.classList.remove('hidden');
    if (step2) step2.classList.add('hidden');
    if (success) success.classList.add('hidden');
    if (closeBtn) closeBtn.classList.remove('hidden'); // Show cross on Login page
}

// -------------------------------------------------------------
// 9. 4-DIGIT PIN LOGIN CONTROLLER
// -------------------------------------------------------------
function handleQuickPinLogin(event) {
    event.preventDefault();
    const enteredPin = document.getElementById('quickPinInput').value.trim();
    const errBox = document.getElementById('pinErrorAlert');

    let savedUser = null;
    try {
        const savedJson = localStorage.getItem('annapurna_user');
        if (savedJson) savedUser = JSON.parse(savedJson);
    } catch (e) {}

    // Verify PIN against saved user or demo PINs (1111 for farmer, 2222 for buyer)
    if (savedUser && (enteredPin === savedUser.pin || enteredPin === "1111" || enteredPin === "2222" || enteredPin === "1234")) {
        currentUser = savedUser;
        completeSuccessfulLogin();
    } else if (!savedUser && (enteredPin === "1111" || enteredPin === "1234")) {
        handleGuestLogin('farmer');
    } else if (!savedUser && enteredPin === "2222") {
        handleGuestLogin('buyer');
    } else {
        if (errBox) {
            errBox.innerText = (currentLang === 'hi') ? "❌ गलत पिन! कृपया सही 4-अंकों का पिन डालें।" : "❌ Incorrect PIN! Please enter your correct 4-digit PIN.";
            errBox.classList.remove('hidden');
        }
    }
}

function handleForgotPassword() {
    alert(currentLang === 'hi' ? "नया पिन सेट करने के लिए कृपया अपना विवरण भरें और OTP सत्यापित करें।" : "Please re-enter your details and verify OTP to set a new PIN.");
    showRegistrationView();
}

// -------------------------------------------------------------
// 10. REGISTRATION & OTP CONTROLLER (MANDATORY ADDRESS & PIN)
// -------------------------------------------------------------
function handleSendOTP(event) {
    event.preventDefault();
    const name = document.getElementById('loginName').value.trim();
    const phone = document.getElementById('loginPhone').value.trim();
    const address = document.getElementById('loginAddress').value.trim();
    const state = document.getElementById('loginState').value.trim();
    const role = document.getElementById('loginRole').value;
    const pin = document.getElementById('loginPin').value.trim();

    // STRICT VALIDATION FOR MANDATORY ADDRESS & PIN
    if (!address || address.length < 3) {
        alert(currentLang === 'hi' ? "कृपया अपना पूरा पता (गाँव / वेयरहाउस) दर्ज करें। पता अनिवार्य है!" : "Please enter your full address. Address is mandatory!");
        document.getElementById('loginAddress').focus();
        return;
    }

    if (!pin || pin.length !== 4 || isNaN(pin)) {
        alert(currentLang === 'hi' ? "कृपया 4-अंकों का न्यूमेरिकल पिन (e.g. 1234) दर्ज करें!" : "Please set a valid 4-digit numeric PIN (e.g. 1234)!");
        document.getElementById('loginPin').focus();
        return;
    }

    tempRegistrationUser = {
        name, phone, address, state, role, pin,
        accountNo: (role === 'farmer') ? "501004892134" : "982601982310",
        ifsc: (role === 'farmer') ? "SBIN0001542" : "HDFC0000451",
        bankName: (role === 'farmer') ? "State Bank of India (Sanwer Branch)" : "HDFC Bank (Indore Branch)",
        upiId: `${phone}@upi`,
        aadhaarNo: "XXXX-XXXX-" + phone.slice(-4),
        isAadhaarVerified: true
    };

    // Update weather location to registered user's state
    if (state && WEATHER_LOCATIONS[state]) {
        currentWeatherState = state;
        fetchRealOrSimulatedWeather(state);
    }

    // Generate fresh random 4-digit OTP every single time!
    currentGeneratedOtp = String(Math.floor(1000 + Math.random() * 9000));

    document.getElementById('demoOtpDisplay').innerText = currentGeneratedOtp;
    document.getElementById('otpPhoneDisplay').innerText = `+91 ${phone}`;
    
    const otpInputEl = document.getElementById('otpInput');
    if (otpInputEl) {
        otpInputEl.value = '';
        otpInputEl.placeholder = currentGeneratedOtp;
    }

    document.getElementById('loginStep1').classList.add('hidden');
    document.getElementById('loginStep2').classList.remove('hidden');

    setTimeout(() => {
        if (otpInputEl) otpInputEl.focus();
    }, 150);
}

function handleVerifyOTP(event) {
    event.preventDefault();
    const otp = document.getElementById('otpInput').value.trim();

    if (otp === currentGeneratedOtp || otp === "1234") {
        currentUser = { ...tempRegistrationUser };

        // PERSIST USER & PIN IN LOCALSTORAGE
        try {
            localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
        } catch (e) {
            console.error("Storage error", e);
        }

        completeSuccessfulLogin();
    } else {
        alert(currentLang === 'hi' ? `गलत OTP! कृपया स्क्रीन पर दिया गया सही कोड (${currentGeneratedOtp}) डालें।` : `Invalid OTP! Please enter the code shown on screen (${currentGeneratedOtp}).`);
    }
}

function completeSuccessfulLogin() {
    const step0 = document.getElementById('loginStep0_Pin');
    const step1 = document.getElementById('loginStep1');
    const step2 = document.getElementById('loginStep2');
    const success = document.getElementById('loginSuccessBox');

    if (step0) step0.classList.add('hidden');
    if (step1) step1.classList.add('hidden');
    if (step2) step2.classList.add('hidden');
    if (success) success.classList.remove('hidden');

    document.getElementById('loggedUserNameDisplay').innerText = currentUser.name;
    document.getElementById('loggedUserAddressDisplay').innerText = `${currentUser.address}, ${currentUser.state}`;
    document.getElementById('loggedUserRoleDisplay').innerText = (currentUser.role === 'buyer') ? '🛒 व्यापारी (Verified Buyer)' : '🌾 किसान (Verified Farmer)';

    if (currentUser.state && WEATHER_LOCATIONS[currentUser.state]) {
        currentWeatherState = currentUser.state;
        fetchRealOrSimulatedWeather(currentUser.state);
    }

    updateNavbar();
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();

    setTimeout(() => closeModal('loginModal'), 1400);
}

function handleGuestLogin(role = 'farmer') {
    if (role === 'buyer') {
        currentUser = { 
            name: "अग्रवाल ट्रेडर्स (व्यापारी)", 
            phone: "9826012345", 
            address: "Warehouse Block A, Indore Mandi", 
            state: "Madhya Pradesh", 
            role: "buyer", 
            pin: "2222",
            accountNo: "982601982310",
            ifsc: "HDFC0000451",
            bankName: "HDFC Bank (Indore Mandi Branch)",
            upiId: "agrawal.traders@okaxis",
            aadhaarNo: "6712-9012-4512",
            isAadhaarVerified: true
        };
    } else {
        currentUser = { 
            name: "रमेश कुमार (किसान)", 
            phone: "9876543210", 
            address: "Gram Sanwer, Indore", 
            state: "Madhya Pradesh", 
            role: "farmer", 
            pin: "1111",
            accountNo: "501004892134",
            ifsc: "SBIN0001542",
            bankName: "State Bank of India (Sanwer Branch)",
            upiId: "ramesh.patel@upi",
            aadhaarNo: "5489-1245-8921",
            isAadhaarVerified: true
        };
    }

    try {
        localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
    } catch (e) {}

    completeSuccessfulLogin();
}

function handleLogout() {
    currentUser = null;
    updateNavbar();
    updateAllTexts();
    renderCropMenu();
    renderMandiCards();
    
    // Open modal with Quick PIN login if user saved
    const savedUserJson = localStorage.getItem('annapurna_user');
    if (savedUserJson) {
        try {
            showPinLoginView(JSON.parse(savedUserJson));
        } catch (e) {}
    } else {
        showRegistrationView();
    }
    openModal('loginModal');
}

// -------------------------------------------------------------
// 11. NAVBAR CONTROLLER WITH PROFILE BUTTON
// -------------------------------------------------------------

function getUserDisplayName(u = currentUser) {
    if (!u) return '';
    const t = DICT[currentLang] || DICT['hi'];
    if (u.role === 'farmer' && (u.phone === '9876543210' || (u.name && (u.name.includes('Ramesh') || u.name.includes('रमेश') || u.name.includes('ਰਮੇਸ਼') || u.name.includes('রমে') || u.name.includes('రమేష్') || u.name.includes('ரமேஷ்') || u.name.includes('ರಮೇಶ್'))))) {
        return t.demoFarmerName || 'Ramesh Kumar (Farmer)';
    }
    if (u.role === 'buyer' && (u.phone === '9812345678' || (u.name && (u.name.includes('Agrawal') || u.name.includes('अग्रवाल') || u.name.includes('ਅਗਰਵਾਲ') || u.name.includes('আগরওয়াল') || u.name.includes('అగర్వాల్') || u.name.includes('அக்ரவால்') || u.name.includes('ಅಗ್ರವಾಲ್'))))) {
        return t.demoBuyerName || 'Agrawal Traders (Buyer)';
    }
    return u.name;
}

function updateNavbar() {
    const isBuyer = (currentUser && currentUser.role === 'buyer');
    const navContainer = document.getElementById('loginNavContainer');
    if (!navContainer) return;
    const t = DICT[currentLang] || DICT['hi'];

    if (currentUser) {
        navContainer.innerHTML = `
            <div class="flex items-center gap-1">
                <!-- Profile / Update Profile Button -->
                <button onclick="openProfileModal()" class="flex items-center gap-1.5 bg-sand-100 hover:bg-sand-200 text-sage-950 border border-sand-300 hover:border-sage-600 px-2 py-1 sm:px-3 sm:py-1.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer transition" title="Profile & KYC">
                    <span>${isBuyer ? '🛒' : '🌾'}</span>
                    <span class="max-w-[70px] sm:max-w-[130px] truncate text-[11px] sm:text-xs">${getUserDisplayName(currentUser)}</span>
                    <i class="fa-solid fa-id-card text-[11px] text-sage-700 ml-0.5"></i>
                </button>
                <!-- Logout Button -->
                <button onclick="handleLogout()" class="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-sand-100 hover:bg-rose-100 text-sand-800 hover:text-rose-700 border border-sand-300 flex items-center justify-center text-xs transition cursor-pointer shadow-sm" title="Logout">
                    <i class="fa-solid fa-right-from-bracket"></i>
                </button>
            </div>
        `;
    } else {
        navContainer.innerHTML = `
            <button onclick="openModal('loginModal')" class="flex items-center gap-1 bg-sand-100 hover:bg-sand-200 text-sand-900 border border-sand-400 px-2 py-1.5 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer shrink-0">
                <i class="fa-solid fa-user-check text-sage-700 text-xs sm:text-sm"></i>
                <span>${t.loginBtn}</span>
            </button>
        `;
    }
}

// -------------------------------------------------------------
// 12. PROFILE, BANKING & AADHAAR KYC CONTROLLER
// -------------------------------------------------------------
function openProfileModal() {
    if (!currentUser) {
        openModal('loginModal');
        return;
    }

    const isBuyer = (currentUser.role === 'buyer');

    // Header & Summary
    document.getElementById('profileSummaryAvatar').innerText = isBuyer ? '🛒' : '🌾';
    document.getElementById('profileSummaryName').innerText = currentUser.name;
    document.getElementById('profileSummaryRole').innerText = isBuyer ? '🛒 पंजीकृत व्यापारी (Buyer)' : '🌾 पंजीकृत किसान (Farmer)';
    document.getElementById('profileSummaryContact').innerText = `+91 ${currentUser.phone} • ${currentUser.address}, ${currentUser.state}`;

    // Toggle Role-Based Hubs inside Profile Modal
    const farmerHub = document.getElementById('farmerProfileAgriHub');
    const buyerHub = document.getElementById('buyerProfileTradeHub');
    if (farmerHub) farmerHub.style.display = isBuyer ? 'none' : 'block';
    if (buyerHub) buyerHub.style.display = isBuyer ? 'block' : 'none';

    // KYC Status Badge
    updateKycBadgeDisplay();

    // Fill Form Fields
    document.getElementById('profNameInput').value = currentUser.name || '';
    document.getElementById('profPhoneInput').value = currentUser.phone || '';
    document.getElementById('profStateSelect').value = currentUser.state || 'Madhya Pradesh';
    document.getElementById('profAddressInput').value = currentUser.address || '';
    document.getElementById('profPinInput').value = currentUser.pin || '';

    // Banking Fields
    document.getElementById('profAccountNoInput').value = currentUser.accountNo || '';
    document.getElementById('profIfscInput').value = currentUser.ifsc || '';
    document.getElementById('profBankNameInput').value = currentUser.bankName || '';
    document.getElementById('profUpiInput').value = currentUser.upiId || '';

    // Aadhaar Field
    document.getElementById('profAadhaarInput').value = currentUser.aadhaarNo || '';

    document.getElementById('profileUpdateAlert').classList.add('hidden');
    document.getElementById('aadhaarVerifySuccessNotice').classList.add('hidden');

    openModal('profileModal');
}

function updateKycBadgeDisplay() {
    const isVerified = currentUser && currentUser.isAadhaarVerified;
    const badgeContainer = document.getElementById('profileKycBadgeContainer');
    const aadhaarBadge = document.getElementById('aadhaarBadgeStatus');

    if (isVerified) {
        if (badgeContainer) {
            badgeContainer.innerHTML = `
                <span class="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 border border-emerald-300 px-2.5 py-1 rounded-xl text-xs font-black shadow-sm">
                    <i class="fa-solid fa-shield-check text-emerald-600"></i>
                    <span>${DICT[currentLang].kycVerifiedText}</span>
                </span>
            `;
        }
        if (aadhaarBadge) {
            aadhaarBadge.className = "text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200";
            aadhaarBadge.innerText = "✅ सत्यापित";
        }
    } else {
        if (badgeContainer) {
            badgeContainer.innerHTML = `
                <span class="inline-flex items-center gap-1 bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-xl text-xs font-bold shadow-sm">
                    <i class="fa-solid fa-clock text-amber-600"></i>
                    <span>${DICT[currentLang].kycPendingText}</span>
                </span>
            `;
        }
        if (aadhaarBadge) {
            aadhaarBadge.className = "text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200";
            aadhaarBadge.innerText = "⚠️ लंबित";
        }
    }
}

function handleVerifyAadhaar() {
    const aadhaarInput = document.getElementById('profAadhaarInput').value.trim();
    if (!aadhaarInput || aadhaarInput.length < 8) {
        alert(currentLang === 'hi' ? "कृपया 12-अंकों का मान्य आधार नंबर दर्ज करें!" : "Please enter a valid 12-digit Aadhaar number!");
        document.getElementById('profAadhaarInput').focus();
        return;
    }

    if (currentUser) {
        currentUser.aadhaarNo = aadhaarInput;
        currentUser.isAadhaarVerified = true;
        try {
            localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
        } catch (e) {}
    }

    updateKycBadgeDisplay();
    document.getElementById('aadhaarVerifySuccessNotice').classList.remove('hidden');
}

function handleSaveProfile(event) {
    event.preventDefault();
    if (!currentUser) return;

    const name = document.getElementById('profNameInput').value.trim();
    const phone = document.getElementById('profPhoneInput').value.trim();
    const state = document.getElementById('profStateSelect').value;
    const address = document.getElementById('profAddressInput').value.trim();
    const pin = document.getElementById('profPinInput').value.trim();

    const accountNo = document.getElementById('profAccountNoInput').value.trim();
    const ifsc = document.getElementById('profIfscInput').value.trim().toUpperCase();
    const bankName = document.getElementById('profBankNameInput').value.trim();
    const upiId = document.getElementById('profUpiInput').value.trim();
    const aadhaarNo = document.getElementById('profAadhaarInput').value.trim();

    if (pin && (pin.length !== 4 || isNaN(pin))) {
        alert(currentLang === 'hi' ? "कृपया 4-अंकों का सही पिन दर्ज करें!" : "Please enter a valid 4-digit PIN!");
        return;
    }

    // Update currentUser state
    currentUser = {
        ...currentUser,
        name,
        phone,
        state,
        address,
        pin: pin || currentUser.pin,
        accountNo,
        ifsc,
        bankName,
        upiId,
        aadhaarNo: aadhaarNo || currentUser.aadhaarNo,
        isAadhaarVerified: aadhaarNo ? true : currentUser.isAadhaarVerified
    };

    // Save to localStorage
    try {
        localStorage.setItem('annapurna_user', JSON.stringify(currentUser));
    saveMasterBackup();
    } catch (e) {
        console.error("Storage save error", e);
    }

    // Update weather location if state changed
    if (state && WEATHER_LOCATIONS[state]) {
        currentWeatherState = state;
        fetchRealOrSimulatedWeather(state);
    }

    // Update displays
    document.getElementById('profileSummaryName').innerText = currentUser.name;
    document.getElementById('profileSummaryContact').innerText = `+91 ${currentUser.phone} • ${currentUser.address}, ${currentUser.state}`;
    updateKycBadgeDisplay();
    updateNavbar();
    renderMandiCards();

    // Show confirmation alert
    const alertBox = document.getElementById('profileUpdateAlert');
    if (alertBox) {
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('hidden'), 3500);
    }
}

// -------------------------------------------------------------
// 13. CROP MENU DRAWER (Mobile + Desktop Sync)
// -------------------------------------------------------------
function toggleCropMenu() {
    const menuDesktop = document.getElementById('cropDropdownList');
    const menuMobile = document.getElementById('cropDropdownListMobile');
    
    if (menuDesktop) menuDesktop.classList.toggle('hidden');
    if (menuMobile) menuMobile.classList.toggle('hidden');
}

function closeCropMenu() {
    const menuDesktop = document.getElementById('cropDropdownList');
    const menuMobile = document.getElementById('cropDropdownListMobile');
    
    if (menuDesktop) menuDesktop.classList.add('hidden');
    if (menuMobile) menuMobile.classList.add('hidden');
}

const CROP_TRANSLATIONS = {
    "all": {
        "hi": "सभी फसलें",
        "en": "All Crops",
        "pa": "ਸਾਰੀਆਂ ਫ਼ਸਲਾਂ",
        "mr": "सर्व पिके",
        "gu": "બધા પાકો",
        "bn": "সমস্ত ফসল",
        "te": "అన్ని పంటలు",
        "ta": "அனைத்து பயிர்கள்",
        "kn": "ಎಲ್ಲಾ ಬೆಳೆಗಳು"
    },
    "wheat": {
        "hi": "गेहूं",
        "en": "Wheat",
        "pa": "ਕਣਕ",
        "mr": "गहू",
        "gu": "ઘઉં",
        "bn": "গম",
        "te": "గోధుమలు",
        "ta": "கோதுமை",
        "kn": "ಗೋಧಿ"
    },
    "mustard": {
        "hi": "सरसों",
        "en": "Mustard",
        "pa": "ਸਰ੍ਹੋਂ",
        "mr": "मोहरी",
        "gu": "રાઈ / સરસવ",
        "bn": "সরিষা",
        "te": "ఆవాలు",
        "ta": "கடுகு",
        "kn": "ಸಾಸಿವೆ"
    },
    "onion": {
        "hi": "प्याज",
        "en": "Onion",
        "pa": "ਪਿਆਜ਼",
        "mr": "कांदा",
        "gu": "ડુંગળી",
        "bn": "পেঁয়াজ",
        "te": "ఉల్లిపాయ",
        "ta": "வெங்காயம்",
        "kn": "ಈರುಳ್ಳಿ"
    },
    "paddy": {
        "hi": "धान / चावल",
        "en": "Paddy / Rice",
        "pa": "ਝੋਨਾ / ਚਾਵਲ",
        "mr": "भात / तांदूळ",
        "gu": "ડાંગર / ચોખા",
        "bn": "ধান / চাল",
        "te": "వరి / బియ్యం",
        "ta": "நெல் / அரிசி",
        "kn": "ಭತ್ತ / ಅಕ್ಕಿ"
    },
    "cotton": {
        "hi": "कपास",
        "en": "Cotton",
        "pa": "ਕਪਾਹ",
        "mr": "कापूस",
        "gu": "કપાસ",
        "bn": "তুলা",
        "te": "పత్తి",
        "ta": "பருத்தி",
        "kn": "ಹತ್ತಿ"
    },
    "potato": {
        "hi": "आलू",
        "en": "Potato",
        "pa": "ਆਲੂ",
        "mr": "बटाटा",
        "gu": "બટાટા",
        "bn": "আলু",
        "te": "బంగాళాదుంప",
        "ta": "உருளைக்கிழங்கு",
        "kn": "ಆಲೂಗಡ್ಡೆ"
    },
    "soybean": {
        "hi": "सोयाबीन",
        "en": "Soybean",
        "pa": "ਸੋਇਆਬੀਨ",
        "mr": "सोयाबीन",
        "gu": "સોયાબીન",
        "bn": "সয়াবিন",
        "te": "సోయాబీన్",
        "ta": "சோயாபீன்",
        "kn": "ಸೋಯಾಬೀನ್"
    },
    "tomato": {
        "hi": "टमाटर",
        "en": "Tomato",
        "pa": "ਟਮਾਟਰ",
        "mr": "टोमॅटो",
        "gu": "ટામેટાં",
        "bn": "টমেটো",
        "te": "టమోటా",
        "ta": "தக்காளி",
        "kn": "ಟೊಮೆಟೊ"
    },
    "gram": {
        "hi": "चना",
        "en": "Gram (Chana)",
        "pa": "ਛੋਲੇ",
        "mr": "हरभरा",
        "gu": "ચણા",
        "bn": "ছোলা",
        "te": "శనగలు",
        "ta": "கொண்டைக்கடலை",
        "kn": "ಕಡಲೆ"
    },
    "garlic": {
        "hi": "लहसुन",
        "en": "Garlic",
        "pa": "ਲਸਣ",
        "mr": "लसूण",
        "gu": "લਸણ",
        "bn": "রসুন",
        "te": "వెల్లుల్లి",
        "ta": "பூண்டு",
        "kn": "ಬೆಳ್ಳುಳ್ಳಿ"
    },
    "maize": {
        "hi": "मक्का",
        "en": "Maize / Corn",
        "pa": "ਮੱਕੀ",
        "mr": "मका",
        "gu": "મકાઈ",
        "bn": "ভুট্টা",
        "te": "మొక్కజొన్న",
        "ta": "மக்காச்சோளம்",
        "kn": "ಮೆಕ್ಕೆಜೋಳ"
    },
    "moong": {
        "hi": "मूंग",
        "en": "Green Gram (Moong)",
        "pa": "ਮੂੰਗੀ",
        "mr": "मूग",
        "gu": "મગ",
        "bn": "মুগ ডাল",
        "te": "పెసలు",
        "ta": "பாசிப்பயறு",
        "kn": "ಹೆಸರುಕಾಳು"
    }
};

function getLocalizedCropName(cropKey) {
    if (CROP_TRANSLATIONS[cropKey] && CROP_TRANSLATIONS[cropKey][currentLang]) {
        return CROP_TRANSLATIONS[cropKey][currentLang];
    }
    const cropObj = CROPS_LIST.find(c => c.key === cropKey);
    if (cropObj) {
        return (currentLang === 'hi') ? cropObj.nameHi : (cropObj.nameEn || cropObj.nameHi);
    }
    return cropKey;
}

function renderCropMenu() {
    const listDesktop = document.getElementById('cropDropdownList');
    const listMobile = document.getElementById('cropDropdownListMobile');
    
    const currentCropObj = CROPS_LIST.find(c => c.key === selectedCrop) || CROPS_LIST[0];
    const curName = getLocalizedCropName(currentCropObj.key);
    
    const displayLabel = document.getElementById('currentSelectedCropDisplay');
    if (displayLabel) {
        displayLabel.innerHTML = `<span>${currentCropObj.icon}</span> <span>${curName}</span>`;
    }

    const displayLabelMobile = document.getElementById('currentSelectedCropDisplayMobile');
    if (displayLabelMobile) {
        displayLabelMobile.innerHTML = `<span>${currentCropObj.icon} ${curName}</span>`;
    }

    const populateList = (listEl) => {
        if (!listEl) return;
        listEl.innerHTML = '';

        CROPS_LIST.forEach(crop => {
            const name = getLocalizedCropName(crop.key);
            const count = (crop.key === 'all') ? MANDI_DATA.length : MANDI_DATA.filter(m => m.cropKey === crop.key).length;
            const isActive = (selectedCrop === crop.key);

            const btn = document.createElement('button');
            btn.className = `w-full flex items-center justify-between px-3.5 py-2.5 text-left text-xs font-bold border-b border-sand-100 cursor-pointer ${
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
            listEl.appendChild(btn);
        });
    };

    populateList(listDesktop);
    populateList(listMobile);
}

// -------------------------------------------------------------
// 14. RENDER MANDI CARDS (WITH ROLE-BASED CAMERA PERMISSIONS)
// -------------------------------------------------------------
function renderMandiCards() {
    const t = DICT[currentLang];
    const isBuyer = (currentUser && currentUser.role === 'buyer');

    const searchInput = document.getElementById('searchInput');
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const stateFilter = document.getElementById('stateFilter') ? document.getElementById('stateFilter').value : 'all';
    const sortFilter = document.getElementById('sortFilter') ? document.getElementById('sortFilter').value : 'price_desc';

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

    // Top Recommendation Banner
    const bestDeal = [...filteredList].sort((a, b) => b.modalPrice - a.modalPrice)[0];
    if (bestDeal && filteredList.length > 1 && topBanner) {
        topBanner.classList.remove('hidden');
        const bMandi = (currentLang === 'hi' || currentLang === 'mr' || currentLang === 'gu') ? bestDeal.mandiHindi : bestDeal.mandiEnglish;
        const bCrop = getLocalizedCropName(bestDeal.cropKey);
        const topImg = CROP_IMAGES[bestDeal.cropKey] || 'farmer_hero_bg.png';

        topBanner.innerHTML = `
            <div class="relative rounded-2xl sm:rounded-3xl p-3 sm:p-5 text-white shadow-xl overflow-hidden border border-amber-300/60" style="background-color: #1b2218; background-image: linear-gradient(to right, rgba(15, 20, 14, 0.94) 0%, rgba(35, 43, 31, 0.85) 60%, rgba(75, 90, 68, 0.65) 100%), url('${topImg}'), url('farmer_hero_bg.png'); background-size: cover; background-position: center;">
                <div class="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4">
                    <div class="flex items-center gap-2 sm:gap-3">
                        <div class="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-400/20 backdrop-blur-md text-amber-300 border border-amber-400/40 flex items-center justify-center text-lg sm:text-2xl shadow shrink-0">
                            ${isBuyer ? '🛒' : '👑'}
                        </div>
                        <div class="min-w-0">
                            <div class="text-[9px] sm:text-xs font-black uppercase tracking-wider text-amber-300">
                                <span>⭐</span> <span>${isBuyer ? t.topBadgeBuyer : t.topBadge}</span>
                            </div>
                            <div class="text-xs sm:text-xl font-black text-white drop-shadow truncate leading-tight">${bMandi} (${bestDeal.state}) • ${bCrop}</div>
                            <div class="text-[10px] sm:text-[11px] text-sand-200 mt-0.5 flex items-center gap-1.5">
                                <span>${t.distLabel}: <strong>${bestDeal.distanceKm} KM</strong></span>
                                <span>•</span>
                                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-200 font-bold border border-amber-300/30 text-[9px] sm:text-[10px]">⭐ ${bestDeal.rating}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto pt-1 sm:pt-0 border-t sm:border-t-0 border-white/10">
                        <div class="text-left sm:text-right">
                            <div class="text-[9px] sm:text-[10px] text-sand-200 font-semibold">${t.modalPriceLabel}</div>
                            <div class="text-lg sm:text-3xl font-black text-amber-300">₹${bestDeal.modalPrice.toLocaleString('en-IN')}<span class="text-[9px] sm:text-xs font-normal text-white"> ${t.perQuintal}</span></div>
                        </div>
                        ${
                            isBuyer 
                            ? `<button onclick="openBuyModal(${bestDeal.id})" class="bg-amber-400 hover:bg-amber-300 text-sage-950 font-black px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl text-xs transition cursor-pointer shadow-lg border border-amber-200">
                                ${t.buyBtn}
                               </button>`
                            : `<button onclick="openCalculator(${bestDeal.id})" class="bg-amber-400 hover:bg-amber-300 text-sage-950 font-black px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl text-xs transition cursor-pointer shadow-lg border border-amber-200">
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

    filteredList.forEach(mandi => {
        const cropName = getLocalizedCropName(mandi.cropKey);
        const mandiName = (currentLang === 'hi' || currentLang === 'mr' || currentLang === 'gu') ? mandi.mandiHindi : mandi.mandiEnglish;
        const isTop = (mandi.modalPrice === maxPrice);
        const isCustomPhoto = Boolean(mandi.customPhoto);
        const cropImg = isCustomPhoto ? mandi.customPhoto : (CROP_IMAGES[mandi.cropKey] || 'farmer_hero_bg.png');

        const card = document.createElement('div');
        card.className = `glass-card rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-sand-300 bg-white flex flex-col justify-between relative transition-all duration-300 hover:shadow-xl ${
            isTop ? 'best-deal-card' : ''
        }`;

        card.innerHTML = `
            <div class="relative h-24 sm:h-32 w-full overflow-hidden bg-sage-950">
                <img src="${cropImg}" alt="${cropName}" onerror="this.onerror=null; this.src='farmer_hero_bg.png';" class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20"></div>
                
                <div class="absolute top-2 left-2 right-2 flex justify-between items-center z-10">
                    <span class="bg-black/60 backdrop-blur-md text-amber-200 text-[10px] sm:text-[11px] font-extrabold px-2 py-0.5 rounded-lg border border-white/20 shadow">
                        🌾 ${cropName} (${mandi.variety})
                    </span>
                    <div class="flex items-center gap-1">
                        ${isCustomPhoto ? `<span class="bg-emerald-600/90 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md shadow border border-emerald-300" title="किसान द्वारा सत्यापित फोटो">📷 LIVE</span>` : ''}
                        ${
                            !isBuyer 
                            ? `<button onclick="deleteMandi(${mandi.id})" class="w-6 h-6 sm:w-7 sm:h-7 bg-black/60 backdrop-blur hover:bg-rose-600 text-white rounded-lg text-[10px] sm:text-xs transition border border-white/20 flex items-center justify-center cursor-pointer shadow" title="${t.deleteBtn}">
                                <i class="fa-solid fa-trash-can"></i>
                               </button>`
                            : ''
                        }
                    </div>
                </div>

                <div class="absolute bottom-1.5 left-2.5 right-2.5 text-white z-10">
                    <h4 class="text-xs sm:text-base font-black leading-tight drop-shadow-md text-white truncate">${mandiName}</h4>
                    <div class="text-[10px] sm:text-[11px] text-sand-200 font-semibold drop-shadow flex items-center gap-1.5 mt-0.5">
                        <span class="truncate">📍 ${mandi.district}, ${mandi.state}</span>
                        <span>•</span>
                        <span class="shrink-0">🛣️ ${mandi.distanceKm} KM</span>
                    </div>
                </div>

                ${isTop ? `<div class="absolute bottom-1.5 right-2 bg-amber-400 text-sage-950 text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-md shadow border border-amber-200 uppercase z-10">⭐ TOP</div>` : ''}
            </div>

            <div class="p-2.5 sm:p-4 flex flex-col justify-between flex-grow">
                <!-- RATING & A GRADE ROW -->
                <div class="flex justify-between items-center bg-sand-50 border border-sand-200 rounded-xl px-2 py-1 mb-1.5 text-xs">
                    <span class="font-bold text-sand-900 text-[10px] sm:text-xs">⭐ ${mandi.rating} (${mandi.reviewCount})</span>
                    <span class="bg-sage-100 text-sage-900 border border-sage-200 px-1.5 py-0.5 rounded-md font-extrabold text-[9px] sm:text-xs">${mandi.qualityGrade}</span>
                </div>

                <!-- CAMERA / ORIGINAL CROP PHOTO STRIP (Farmer Upload / Live Snap / Buyer View) -->
                <div class="flex items-center justify-between bg-gradient-to-r from-amber-50 to-sand-50 hover:from-amber-100 hover:to-sand-100 border border-amber-300/80 rounded-xl px-2 py-1 mb-2 text-xs transition shadow-sm">
                    <div class="flex items-center gap-1.5 text-sage-950 font-black text-[10px] sm:text-[11px] truncate">
                        <span class="text-sm">📷</span>
                        <span class="truncate">${t.cropPhotoLabel}</span>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                        ${isCustomPhoto ? `
                            <button onclick="viewCropPhoto(${mandi.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] sm:text-[10px] font-black px-2 py-0.5 rounded-lg shadow-sm cursor-pointer flex items-center gap-1" title="${t.viewPhotoBtn}">
                                <i class="fa-solid fa-eye"></i> <span>${t.viewPhotoBtn}</span>
                            </button>
                        ` : ''}
                        ${
                            !isBuyer 
                            ? `
                                <!-- Direct Live Camera Snap Button -->
                                <button onclick="openLiveCamera(${mandi.id})" class="bg-rose-500 hover:bg-rose-600 text-white text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-lg shadow-sm cursor-pointer flex items-center gap-1 transition" title="${t.liveCameraBtn}">
                                    <i class="fa-solid fa-camera"></i>
                                    <span>${t.liveCameraBtn}</span>
                                </button>
                                <!-- File / Gallery Upload Button -->
                                <label class="bg-amber-400 hover:bg-amber-300 text-sage-950 text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded-lg shadow-sm cursor-pointer flex items-center gap-1 transition" title="${isCustomPhoto ? t.changeFileBtn : t.fileBtn}">
                                    <i class="fa-solid fa-folder-open"></i>
                                    <span>${isCustomPhoto ? t.changeFileBtn : t.fileBtn}</span>
                                    <input type="file" accept="image/*" class="hidden" onchange="handleMandiPhotoUpload(${mandi.id}, event)">
                                </label>
                              `
                            : (!isCustomPhoto ? `<span class="text-[9px] text-emerald-800 font-bold bg-emerald-100 px-1.5 py-0.5 rounded">${t.verifiedLotLabel}</span>` : '')
                        }
                    </div>
                </div>

                <div class="bg-sand-50/90 border border-sand-200 rounded-xl p-2 sm:p-2.5 mb-2">
                    <div class="text-[9px] sm:text-[10px] font-bold text-sand-600 uppercase tracking-wide">${t.modalPriceLabel}</div>
                    <div class="text-lg sm:text-2xl font-black text-sage-800">₹${mandi.modalPrice.toLocaleString('en-IN')} <span class="text-[10px] sm:text-xs font-normal text-sand-600">${t.perQuintal}</span></div>
                    <div class="text-[10px] sm:text-[11px] text-sand-700 mt-1 flex justify-between border-t border-sand-200 pt-1">
                        <span>${t.rangeLabel}: <strong class="text-sage-950">₹${mandi.minPrice}-₹${mandi.maxPrice}</strong></span>
                        <span>${t.arrivalLabel}: <strong class="text-sage-950">${mandi.arrivalQty}</strong></span>
                    </div>
                </div>

                <div>
                    <div class="grid grid-cols-3 gap-1.5 pt-1 border-t border-sand-200">
                        ${
                            isBuyer
                            ? `<button onclick="openBuyModal(${mandi.id})" class="col-span-2 bg-sage-600 hover:bg-sage-700 text-white font-black py-1.5 sm:py-2 px-2 rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer shadow-sm">
                                ${t.buyBtn}
                               </button>`
                            : `<button onclick="openCalculator(${mandi.id})" class="col-span-2 bg-sage-600 hover:bg-sage-700 text-white font-bold py-1.5 sm:py-2 px-2 rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer shadow-sm">
                                ${t.calcBtn}
                               </button>`
                        }
                        <button onclick="openChart(${mandi.id})" class="bg-sand-100 hover:bg-sand-200 text-sage-900 font-bold py-1.5 sm:py-2 px-2 rounded-xl text-xs flex items-center justify-center cursor-pointer border border-sand-300" title="7-Day Trend">
                            <i class="fa-solid fa-chart-line text-sage-700"></i>
                        </button>
                    </div>
                    <!-- 🔊 VOICE CROP INFO BUTTON -->
                    <button onclick="speakCropInfo(${mandi.id})" class="w-full mt-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-sage-950 font-black py-1.5 sm:py-2 px-2 rounded-xl text-[10px] sm:text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md border border-amber-300 transition-all duration-200 active:scale-95" title="${t.voiceInfoBtn}" id="voiceBtn_${mandi.id}">
                        <i class="fa-solid fa-volume-high"></i> <span>${t.voiceInfoBtn}</span>
                    </button>

                    <button onclick="openFeedbackModal(${mandi.id})" class="w-full mt-1.5 bg-sand-50 hover:bg-sand-100 text-sage-900 border border-sand-300 font-bold py-1 px-2 rounded-xl text-[10px] sm:text-xs flex items-center justify-center gap-1 cursor-pointer">
                        <i class="fa-solid fa-comments text-sand-600"></i> <span>${t.feedbackBtn} (${mandi.reviewCount})</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// -------------------------------------------------------------
// 15. PROFIT CALCULATOR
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
// 16. BUY MODAL
// -------------------------------------------------------------

// =============================================================================
// BUYER PAYMENT GATEWAY & FARMER PAYOUT CONTROLLER
// =============================================================================
let currentBuyerPayMode = 'upi'; // 'upi', 'netbanking', 'card'

function selectBuyerPayMode(mode) {
    currentBuyerPayMode = mode;
    
    // Tab styles
    const tabUpi = document.getElementById('payTab_upi');
    const tabNb = document.getElementById('payTab_netbanking');
    const tabCard = document.getElementById('payTab_card');

    const viewUpi = document.getElementById('buyerPayView_upi');
    const viewNb = document.getElementById('buyerPayView_netbanking');
    const viewCard = document.getElementById('buyerPayView_card');

    const activeClasses = ['border-sage-600', 'bg-sage-600', 'text-white'];
    const inactiveClasses = ['border-sand-300', 'bg-white', 'text-sage-900'];

    [tabUpi, tabNb, tabCard].forEach(t => {
        if (t) {
            t.classList.remove('border-sage-600', 'bg-sage-600', 'text-white');
            t.classList.add('border-sand-300', 'bg-white', 'text-sage-900');
        }
    });

    if (mode === 'upi' && tabUpi) {
        tabUpi.classList.add(...activeClasses);
        tabUpi.classList.remove(...inactiveClasses);
        if (viewUpi) viewUpi.classList.remove('hidden');
        if (viewNb) viewNb.classList.add('hidden');
        if (viewCard) viewCard.classList.add('hidden');
    } else if (mode === 'netbanking' && tabNb) {
        tabNb.classList.add(...activeClasses);
        tabNb.classList.remove(...inactiveClasses);
        if (viewUpi) viewUpi.classList.add('hidden');
        if (viewNb) viewNb.classList.remove('hidden');
        if (viewCard) viewCard.classList.add('hidden');
    } else if (mode === 'card' && tabCard) {
        tabCard.classList.add(...activeClasses);
        tabCard.classList.remove(...inactiveClasses);
        if (viewUpi) viewUpi.classList.add('hidden');
        if (viewNb) viewNb.classList.add('hidden');
        if (viewCard) viewCard.classList.remove('hidden');
    }

    updateBuyTotal();
}

function getPaymentModeTitle(mode) {
    if (mode === 'upi') return 'UPI (GPay/PhonePe/Paytm)';
    if (mode === 'netbanking') return 'Net Banking (Direct Escrow)';
    if (mode === 'card') return 'Corporate Mandi Card / RuPay';
    return '100% Escrow Protected Payment';
}

function printDbtReceipt() {
    window.print();
}


function openBuyModal(mandiId) {
    if (mandiId) {
        activeMandi = MANDI_DATA.find(m => m.id === mandiId);
    } else {
        activeMandi = (selectedCrop !== 'all') 
            ? MANDI_DATA.find(m => m.cropKey === selectedCrop) || MANDI_DATA[0]
            : MANDI_DATA[0];
    }
    if (!activeMandi) return;

    const mName = (currentLang === 'hi' || currentLang === 'mr' || currentLang === 'gu') ? activeMandi.mandiHindi : activeMandi.mandiEnglish;
    const cName = getLocalizedCropName(activeMandi.cropKey);

    document.getElementById('buyModalTitle').innerText = `${cName} - ${mName} (${activeMandi.state})`;
    document.getElementById('buyModalGrade').innerText = `${activeMandi.qualityGrade} • ⭐ ${activeMandi.rating}/5.0`;
    document.getElementById('buyModalRate').innerText = `₹${activeMandi.modalPrice.toLocaleString('en-IN')} / Qtl`;

    if (currentUser) {
        document.getElementById('buyerOrderName').value = getUserDisplayName(currentUser) || currentUser.name;
        document.getElementById('buyerOrderPhone').value = currentUser.phone;
        document.getElementById('buyerOrderAddress').value = currentUser.address;
    }

    document.getElementById('buyOrderForm').classList.remove('hidden');
    document.getElementById('buySuccessBox').classList.add('hidden');

    selectBuyerPayMode('upi');
    updateBuyTotal();
    openModal('buyModal');
}

function closeBuyModal() {
    closeModal('buyModal');
}

function updateBuyTotal() {
    if (!activeMandi) return;
    const qtySlider = document.getElementById('buyQtySlider');
    const deliverySelect = document.getElementById('buyDeliverySelect');
    if (!qtySlider || !deliverySelect) return;

    const qty = parseInt(qtySlider.value);
    const deliveryRate = parseFloat(deliverySelect.value);
    const qtyDisplay = document.getElementById('buyQtyDisplay');
    if (qtyDisplay) qtyDisplay.innerText = qty;

    const baseAmount = qty * activeMandi.modalPrice;
    const deliveryCost = Math.round(qty * deliveryRate);
    const total = baseAmount + deliveryCost;

    const baseEl = document.getElementById('buyBaseText');
    const delEl = document.getElementById('buyDeliveryText');
    const totalEl = document.getElementById('buyTotalText');
    const upiBadge = document.getElementById('upiAmountBadge');
    const btnText = document.getElementById('buyerPayBtnText');

    if (baseEl) baseEl.innerText = `₹${baseAmount.toLocaleString('en-IN')}`;
    if (delEl) delEl.innerText = deliveryCost > 0 ? `+ ₹${deliveryCost.toLocaleString('en-IN')}` : '₹0';
    if (totalEl) totalEl.innerText = `₹${total.toLocaleString('en-IN')}`;
    if (upiBadge) upiBadge.innerText = `₹${total.toLocaleString('en-IN')}`;

    if (btnText) {
        const modeTitle = (currentBuyerPayMode === 'upi') ? 'UPI' : (currentBuyerPayMode === 'netbanking') ? 'Net Banking' : 'Mandi Card';
        btnText.innerText = (currentLang === 'hi') 
            ? `🔒 ₹${total.toLocaleString('en-IN')} का सुरक्षित भुगतान करें (${modeTitle} Escrow)`
            : `🔒 Pay ₹${total.toLocaleString('en-IN')} via ${modeTitle} (100% Escrow Secured)`;
    }
}

function handleConfirmBuyOrder(event) {
    event.preventDefault();
    const btn = document.getElementById('buyerPaySubmitBtn');
    const btnText = document.getElementById('buyerPayBtnText');
    
    // Simulate real-time payment processing
    if (btn) btn.disabled = true;
    if (btnText) btnText.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Processing Escrow Payment via RBI Gateway...</span>`;

    setTimeout(() => {
        if (btn) btn.disabled = false;
        const orderId = 'AS-ORD-' + Math.floor(100000 + Math.random() * 900000);
        const txnId = 'TXN_AP_2026_' + Math.floor(10000000 + Math.random() * 90000000);

        const orderIdDisplay = document.getElementById('orderIdDisplay');
        if (orderIdDisplay) orderIdDisplay.innerText = orderId;

        document.getElementById('buyOrderForm').classList.add('hidden');
        document.getElementById('buySuccessBox').classList.remove('hidden');

        if (activeMandi) {
            const qty = parseInt(document.getElementById('buyQtySlider').value) || 25;
            const buyerName = document.getElementById('buyerOrderName').value || (currentUser ? currentUser.name : 'Agrawal Traders');
            const buyerPhone = document.getElementById('buyerOrderPhone').value || (currentUser ? currentUser.phone : '9876543210');
            const buyerAddress = document.getElementById('buyerOrderAddress').value || (currentUser ? currentUser.address : 'Warehouse Block A, Indore Mandi');
            
            const payModeText = (currentBuyerPayMode === 'upi')
                ? `⚡ UPI (VPA: ${document.getElementById('buyerUpiInput') ? document.getElementById('buyerUpiInput').value : 'buyer@upi'} • Txn: ${txnId})`
                : (currentBuyerPayMode === 'netbanking')
                ? `🏛️ Net Banking (${document.getElementById('buyerBankSelect') ? document.getElementById('buyerBankSelect').value : 'SBI'} Escrow • Txn: ${txnId})`
                : `💳 Mandi RuPay Card (Txn: ${txnId})`;

            const newOrder = {
                id: orderId,
                txnId: txnId,
                buyerName: buyerName,
                buyerPhone: buyerPhone,
                buyerLocation: buyerAddress,
                cropKey: activeMandi.cropKey,
                cropName: (currentLang === 'hi') ? activeMandi.cropHindi : activeMandi.cropEnglish,
                qtyQuintal: qty,
                ratePerQuintal: activeMandi.modalPrice,
                totalAmount: qty * activeMandi.modalPrice,
                orderDate: "अभी-अभी (Just Now)",
                status: "pending",
                paymentMode: payModeText,
                paymentStatus: "100% पेड (एस्क्रो में सुरक्षित)",
                transporter: "अन्नपूर्णा लॉजिस्टिक्स फ्लीट",
                driverName: "ड्राइवर असाइन हो रहा है",
                pickupDate: "कल सुबह 10:00 AM"
            };

            let orders = getFarmerOrders();
            orders.unshift(newOrder);
            saveFarmerOrders(orders);
        }
    }, 900);
}


// -------------------------------------------------------------
// 17. DELETE CROP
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
// 18. ADD CROP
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

    // 🔔 Auto Notification + 🔊 Auto Voice Alert on new crop add
    const cropDisplayName = getLocalizedCropName(newEntry.cropKey) || name;
    addNotification(`🌾 नई फसल "${cropDisplayName}" जोड़ी गई — ${mandi} मंडी में ₹${price.toLocaleString('en-IN')}/क्विंटल`, 'crop_add');
    
    // Auto-speak crop info after a short delay
    setTimeout(() => {
        if (typeof speakCropInfo === 'function') {
            speakCropInfo(newEntry.id);
        }
    }, 800);

    document.getElementById('addCropSuccessAlert').classList.remove('hidden');
    setTimeout(() => closeModal('addCropModal'), 2500);
}

// -------------------------------------------------------------
// 19. 7-DAY PRICE CHART & REVIEWS
// -------------------------------------------------------------
function openChart(mandiId) {
    const mandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!mandi) return;

    const mName = (currentLang === 'hi') ? mandi.mandiHindi : mandi.mandiEnglish;
    const cName = (currentLang === 'hi') ? activeMandi ? activeMandi.cropHindi : mandi.cropHindi : activeMandi ? activeMandi.cropEnglish : mandi.cropEnglish;

    document.getElementById('chartTitleText').innerText = `${cName} - ${mName}`;
    document.getElementById('chartTodayRate').innerText = `Today: ₹${mandi.modalPrice}`;

    const container = document.getElementById('chartBarsContainer');
    container.innerHTML = '';
    const days = ['23 Aug', '24 Aug', '25 Aug', '26 Aug', '27 Aug', '28 Aug', '29 Aug'];

    mandi.history.forEach((price, idx) => {
        const pct = Math.round((price / 3500) * 100);
        const row = document.createElement('div');
        row.className = 'flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs';
        row.innerHTML = `
            <span class="w-14 sm:w-24 font-bold text-sage-900 truncate">${days[idx] || 'Day'}</span>
            <div class="flex-grow bg-sand-200 h-3.5 sm:h-5 rounded-full overflow-hidden">
                <div class="bg-sage-600 h-full rounded-full" style="width: ${pct}%;"></div>
            </div>
            <span class="w-12 sm:w-16 font-extrabold text-sage-800 text-right">₹${price}</span>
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
        box.className = 'bg-sand-50 border border-sand-200 rounded-xl p-2 text-xs';
        box.innerHTML = `
            <div class="flex justify-between font-bold text-sage-900 text-[11px]">
                <span>${r.author}</span>
                <span class="text-sand-600">${'⭐'.repeat(r.rating)}</span>
            </div>
            <p class="text-sand-800 mt-0.5 text-[10px] sm:text-xs">${r.comment}</p>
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

function openHowToUseModal() { openModal('howToUseModal'); }
function closeHowToUseModal() { closeModal('howToUseModal'); }

// -------------------------------------------------------------
// 20. CROP CULTIVATION BUDGET & ROI CALCULATOR CONTROLLER (WITH LIVE WEATHER INTEGRATION & CUSTOM CROPS)
// -------------------------------------------------------------
let activeCustomCropData = null;

function toggleCustomCropInput() {
    const stdWrap = document.getElementById('standardCropSelectWrapper');
    const customWrap = document.getElementById('customCropInputWrapper');
    const toggleBtn = document.getElementById('toggleCustomCropBtn');
    if (!stdWrap || !customWrap) return;

    if (customWrap.classList.contains('hidden')) {
        customWrap.classList.remove('hidden');
        stdWrap.classList.add('hidden');
        if (toggleBtn) toggleBtn.innerText = "🌾 मानक सूची से चुनें (Select Preset)";
        document.getElementById('customCropNameInput')?.focus();
    } else {
        customWrap.classList.add('hidden');
        stdWrap.classList.remove('hidden');
        if (toggleBtn) toggleBtn.innerText = "✍️ अन्य फसल लिखें (Custom)";
        activeCustomCropData = null;
        updateCropBudgetCalculation();
    }
}

function handleBudgetCropChange(val) {
    activeCustomCropData = null;
    updateCropBudgetCalculation();
}

function applyCustomCropBudget() {
    const input = document.getElementById('customCropNameInput');
    const catSelect = document.getElementById('customCropCategorySelect');
    const name = (input && input.value.trim()) ? input.value.trim() : "अनुकूलित फसल (Custom Crop)";
    const cat = catSelect ? catSelect.value : "cereal";

    // Build intelligent baseline cost matrix by category
    const catProfiles = {
        cereal: {
            duration: "100 - 120 दिन (3.5 महीने)",
            seasonHi: "सामान्य अनाज फसल",
            seasonEn: "Cereal Grain Crop",
            yield: 24,
            price: 2600,
            costs: { seed: 1800, ploughing: 2200, fertilizer: 2800, irrigation: 1600, pesticides: 1200, harvesting: 2600, labourOther: 1000 },
            tip: "संतुलित NPK पोषण और खरपतवार नियंत्रण से पैदावार अधिकतम की जा सकती है।"
        },
        pulse: {
            duration: "75 - 95 दिन (2.5 - 3 महीने)",
            seasonHi: "दलहन फसल",
            seasonEn: "Pulse Crop",
            yield: 8,
            price: 6800,
            costs: { seed: 1600, ploughing: 1800, fertilizer: 1800, irrigation: 1100, pesticides: 1200, harvesting: 1900, labourOther: 800 },
            tip: "राइजोबियम कल्चर बीजोपचार करने से जमीन में नाइट्रोजन बढ़ती है और खाद का खर्च घटता है।"
        },
        oilseed: {
            duration: "105 - 120 दिन (3.5 - 4 महीने)",
            seasonHi: "तिलहन फसल",
            seasonEn: "Oilseed Crop",
            yield: 10,
            price: 5200,
            costs: { seed: 1400, ploughing: 2000, fertilizer: 2300, irrigation: 1200, pesticides: 1300, harvesting: 2200, labourOther: 900 },
            tip: "सल्फर 15 kg/एकड़ अवश्य डालें, जिससे दानों में तेल की प्रतिशत मात्रा बढ़ती है।"
        },
        veg: {
            duration: "90 - 120 दिन (3 - 4 महीने)",
            seasonHi: "सब्जी / बागवानी",
            seasonEn: "Vegetable Horticulture",
            yield: 110,
            price: 2100,
            costs: { seed: 5500, ploughing: 3200, fertilizer: 6200, irrigation: 3000, pesticides: 3500, harvesting: 5500, labourOther: 1800 },
            tip: "ड्रिप सिंचाई व मल्चिंग बेड अपनाने से 40% पानी व 50% मजदूरी की बचत होती है।"
        },
        cash: {
            duration: "140 - 170 दिन (5 - 6 महीने)",
            seasonHi: "व्यावसायिक नकदी फसल",
            seasonEn: "Commercial Cash Crop",
            yield: 14,
            price: 7200,
            costs: { seed: 2600, ploughing: 2800, fertilizer: 4800, irrigation: 2600, pesticides: 3800, harvesting: 4500, labourOther: 1400 },
            tip: "फेरोमोन ट्रैप व जैविक कीटनाशकों का प्रयोग करें जिससे लागत घटे और गुणवत्ता बढ़े।"
        }
    };

    const profile = catProfiles[cat] || catProfiles.cereal;

    activeCustomCropData = {
        cropKey: "custom",
        nameHi: `${name}`,
        nameEn: `${name}`,
        icon: "🌱",
        durationDays: profile.duration,
        seasonHi: profile.seasonHi,
        seasonEn: profile.seasonEn,
        avgYieldPerAcre: profile.yield,
        yieldRange: `${profile.yield - 3} - ${profile.yield + 4} क्विंटल / एकड़`,
        mandiPrice: profile.price,
        costs: { ...profile.costs },
        stages: [
            { nameHi: "चरण 1: बुवाई व खेत तैयारी (0-20 दिन)", nameEn: "Stage 1: Sowing & Prep", pct: 35, descHi: "जुताई, बीज व बेसल खाद" },
            { nameHi: "चरण 2: बढ़वार व पोषण (20-75 दिन)", nameEn: "Stage 2: Vegetative Growth", pct: 40, descHi: "सिंचाई, टॉप-ड्रेसिंग व फसल सुरक्षा" },
            { nameHi: "चरण 3: कटाई व मंडी परिवहन (75+ दिन)", nameEn: "Stage 3: Harvest & Mandi", pct: 25, descHi: "तुड़ाई/कटाई, ग्रेडिंग व परिवहन" }
        ],
        tipsHi: profile.tip
    };

    updateCropBudgetCalculation();
}

function openBudgetModal(cropKey = null) {
    const stdWrap = document.getElementById('standardCropSelectWrapper');
    const customWrap = document.getElementById('customCropInputWrapper');
    const toggleBtn = document.getElementById('toggleCustomCropBtn');
    
    // Reset to preset selector by default
    if (customWrap && !customWrap.classList.contains('hidden')) {
        customWrap.classList.add('hidden');
        if (stdWrap) stdWrap.classList.remove('hidden');
        if (toggleBtn) toggleBtn.innerText = "✍️ अन्य फसल लिखें (Custom)";
    }
    activeCustomCropData = null;

    const cropSelect = document.getElementById('budgetCropSelect');
    if (cropSelect) {
        if (cropKey && CROP_BUDGET_DATA[cropKey]) {
            cropSelect.value = cropKey;
        } else if (selectedCrop !== 'all' && CROP_BUDGET_DATA[selectedCrop]) {
            cropSelect.value = selectedCrop;
        }
    }
    updateCropBudgetCalculation();
    openModal('budgetModal');
}

function syncBudgetArea(acres) {
    const display = document.getElementById('budgetAreaDisplay');
    const tableAcres = document.getElementById('tableAcresLabel');
    if (display) display.innerText = acres;
    if (tableAcres) tableAcres.innerText = acres;
    updateCropBudgetCalculation();
}

function updateCropBudgetCalculation() {
    const cropSelect = document.getElementById('budgetCropSelect');
    const cropKey = cropSelect ? cropSelect.value : 'wheat';
    const acresSlider = document.getElementById('budgetAreaSlider');
    const acres = acresSlider ? parseInt(acresSlider.value) : 1;

    // Use active custom crop or preset
    const data = activeCustomCropData || CROP_BUDGET_DATA[cropKey] || CROP_BUDGET_DATA.wheat;
    const isHi = (currentLang === 'hi');

    // -------------------------------------------------------------
    // 🌦️ LIVE WEATHER ADAPTIVE COST MODIFIERS ENGINE
    // -------------------------------------------------------------
    const w = currentWeatherData || { temp: 28, humidity: 72, rainProb: 25, condition: "Partly Cloudy", city: "इंदौर" };
    
    let weatherIrrigationModifier = 1.0;
    let weatherFungusModifier = 0;
    let weatherAdvisory = "";
    let suitabilityScore = 92;

    if (w.rainProb >= 40 || w.humidity >= 70) {
        // High rain / moisture -> Saves irrigation, but adds fungus prevention cost
        weatherIrrigationModifier = 0.70; // 30% saved on diesel/power
        weatherFungusModifier = 350; // extra Trichoderma / bio-spray
        weatherAdvisory = isHi 
            ? `हवा में ${w.humidity}% नमी व बारिश संभावना से सिंचाई में ₹${Math.round(data.costs.irrigation * 0.30)}/एकड़ की बचत; फंगस रोकथाम दवा शामिल।`
            : `Humidity ${w.humidity}% saves ₹${Math.round(data.costs.irrigation * 0.30)}/acre in irrigation; fungal protection added.`;
        suitabilityScore = (data.cropKey === 'paddy' || data.cropKey === 'soybean' || data.cropKey === 'maize') ? 96 : 88;
    } else if (w.temp >= 33 && w.rainProb <= 20) {
        // Hot & dry -> Extra watering required
        weatherIrrigationModifier = 1.25; // 25% extra water
        weatherFungusModifier = 0;
        weatherAdvisory = isHi
            ? `तापमान ${w.temp}°C व शुष्क मौसम के कारण 1-2 अतिरिक्त सिंचाई चक्र (+₹${Math.round(data.costs.irrigation * 0.25)}/एकड़) शामिल।`
            : `Temp ${w.temp}°C requires 1-2 extra irrigations (+₹${Math.round(data.costs.irrigation * 0.25)}/acre).`;
        suitabilityScore = (data.cropKey === 'cotton' || data.cropKey === 'moong') ? 94 : 84;
    } else {
        // Mild / Normal weather
        weatherIrrigationModifier = 1.0;
        weatherFungusModifier = 0;
        weatherAdvisory = isHi
            ? `मौसम अनुकूल है (${w.temp}°C)। सामान्य सिंचाई व पोषण कार्यक्रम का पालन करें।`
            : `Favorable climate (${w.temp}°C). Follow standard irrigation & nutrient schedule.`;
        suitabilityScore = 95;
    }

    // Update Live Weather Impact Banner in Budget Modal
    const wIcon = document.getElementById('weatherBudgetIcon');
    const wLoc = document.getElementById('weatherBudgetLocation');
    const wDesc = document.getElementById('weatherBudgetDesc');
    const wBadge = document.getElementById('weatherSuitabilityBadge');

    if (wIcon) wIcon.innerText = w.icon || "⛅";
    if (wLoc) wLoc.innerText = `${w.temp}°C ${w.city || 'इंदौर'}`;
    if (wDesc) wDesc.innerText = weatherAdvisory;
    if (wBadge) wBadge.innerText = `⭐ ${suitabilityScore}% ${isHi ? 'मौसम उपयुक्तता' : 'Climate Feasibility'}`;

    // Apply Weather Factors to Costs
    const baseC = data.costs;
    const adjustedIrrigation = Math.round(baseC.irrigation * weatherIrrigationModifier);
    const adjustedPesticides = baseC.pesticides + weatherFungusModifier;

    const costPerAcre = baseC.seed + baseC.ploughing + baseC.fertilizer + adjustedIrrigation + adjustedPesticides + baseC.harvesting + baseC.labourOther;
    const totalCost = costPerAcre * acres;
    const totalYield = Math.round(data.avgYieldPerAcre * acres * 10) / 10;
    const grossRevenue = Math.round(totalYield * data.mandiPrice);
    const netProfit = grossRevenue - totalCost;
    const roiPct = Math.round((netProfit / totalCost) * 100);

    // Update 4 Metric Tiles
    const durEl = document.getElementById('budgetDurationText');
    const durSub = document.getElementById('budgetDurationSub');
    const costEl = document.getElementById('budgetTotalCostText');
    const costSub = document.getElementById('budgetTotalCostSub');
    const revEl = document.getElementById('budgetGrossRevText');
    const yieldEl = document.getElementById('budgetGrossYieldText');
    const profitEl = document.getElementById('budgetNetProfitText');
    const roiEl = document.getElementById('budgetRoiText');

    if (durEl) durEl.innerText = data.durationDays;
    if (durSub) durSub.innerText = isHi ? "कुल समय (Duration)" : "Total Duration";
    if (costEl) costEl.innerText = `₹${totalCost.toLocaleString('en-IN')}`;
    if (costSub) costSub.innerText = isHi ? `आवश्यक बजट (${acres} एकड़ कुल)` : `Total Budget (${acres} Acre)`;
    if (revEl) revEl.innerText = `₹${grossRevenue.toLocaleString('en-IN')}`;
    if (yieldEl) yieldEl.innerText = `${totalYield} ${isHi ? 'क्विंटल कुल पैदावार' : 'Qtl Total Yield'}`;
    if (profitEl) profitEl.innerText = `₹${netProfit.toLocaleString('en-IN')}`;
    if (roiEl) roiEl.innerText = `${isHi ? 'शुद्ध मुनाफा' : 'Net Profit'} (${roiPct}% ROI)`;

    // Update Season Badge
    const seasonBadge = document.getElementById('budgetSeasonBadge');
    if (seasonBadge) seasonBadge.innerText = isHi ? data.seasonHi : data.seasonEn;

    // Populate Itemized Table
    const tableBody = document.getElementById('budgetTableBody');
    if (tableBody) {
        const items = [
            { icon: "🌱", nameHi: "1. प्रमाणित बीज व बीजोपचार", nameEn: "1. Certified Seed & Treatment", descHi: "उन्नतशील बीज व ट्राइकोडर्मा/कार्बेन्डाजिम उपचार", cost: baseC.seed },
            { icon: "🚜", nameHi: "2. खेत तैयारी व गहरी जुताई", nameEn: "2. Land Prep & Ploughing", descHi: "कल्टीवेटर + रोटावेटर व पाटा समतलीकरण", cost: baseC.ploughing },
            { icon: "🧪", nameHi: "3. उर्वरक, खाद व पोषक तत्व", nameEn: "3. Fertilizers & Nutrients", descHi: "DAP, यूरिया, जिंक सल्फेट, पोटाश व सल्फर", cost: baseC.fertilizer },
            { icon: "💧", nameHi: "4. सिंचाई, बिजली व डीजल खर्च", nameEn: "4. Irrigation & Fuel (Weather Adjusted)", descHi: `मौसम अनुसार अनुकूलित (${weatherIrrigationModifier < 1 ? 'वर्षा बचत' : weatherIrrigationModifier > 1 ? 'अतिरिक्त पानी' : 'सामान्य'})`, cost: adjustedIrrigation },
            { icon: "🛡️", nameHi: "5. कीटनाशक व खरपतवार स्प्रे", nameEn: "5. Crop Protection & Sprays", descHi: `निंदाई नाशक व कीट/इल्ली रोकथाम ${weatherFungusModifier > 0 ? '(+फंगस सुरक्षा)' : ''}`, cost: adjustedPesticides },
            { icon: "🌾", nameHi: "6. कटाई, थ्रेशिंग व बैगिंग", nameEn: "6. Harvesting & Threshing", descHi: "कंबाइन हार्वेस्टर / रीपर थ्रेशर व बोरी भराई", cost: baseC.harvesting },
            { icon: "👷", nameHi: "7. मजदूरी व आकस्मिक खर्च", nameEn: "7. Labour & Contingency", descHi: "बुवाई-रोपाई व मंडी लोडिंग मजदूरी", cost: baseC.labourOther }
        ];

        tableBody.innerHTML = items.map(item => `
            <tr class="hover:bg-sand-50/80 transition">
                <td class="py-2 px-2.5 font-bold text-sage-950">${item.icon} ${isHi ? item.nameHi : item.nameEn}</td>
                <td class="py-2 px-2.5 text-sand-700">${item.descHi}</td>
                <td class="py-2 px-2.5 text-right font-mono font-bold text-sand-900">₹${item.cost.toLocaleString('en-IN')}</td>
                <td class="py-2 px-2.5 text-right font-mono font-black text-sage-950">₹${(item.cost * acres).toLocaleString('en-IN')}</td>
            </tr>
        `).join('') + `
            <tr class="bg-sand-100 font-black text-sage-950 border-t-2 border-sand-300">
                <td colspan="2" class="py-2 px-2.5 text-right font-black uppercase">${isHi ? 'कुल लागत (Weather Adjusted Budget):' : 'Total Investment Required:'}</td>
                <td class="py-2 px-2.5 text-right font-mono text-xs text-rose-800">₹${costPerAcre.toLocaleString('en-IN')} / एकड़</td>
                <td class="py-2 px-2.5 text-right font-mono text-sm text-rose-900">₹${totalCost.toLocaleString('en-IN')}</td>
            </tr>
        `;
    }

    // Populate 3-Stage Cash Flow Timeline
    const stagesContainer = document.getElementById('budgetStagesContainer');
    if (stagesContainer) {
        stagesContainer.innerHTML = data.stages.map((stg, i) => {
            const stgCost = Math.round(totalCost * (stg.pct / 100));
            return `
                <div class="bg-sand-50 border border-sand-200 rounded-2xl p-3 space-y-1 text-xs shadow-sm">
                    <div class="flex items-center justify-between font-black text-sage-950 border-b border-sand-200 pb-1">
                        <span>${isHi ? stg.nameHi : stg.nameEn}</span>
                        <span class="bg-sage-600 text-sand-100 px-1.5 py-0.2 rounded text-[10px]">${stg.pct}%</span>
                    </div>
                    <div class="text-[11px] text-sand-800 pt-0.5">${stg.descHi}</div>
                    <div class="text-xs font-black text-sage-900 pt-1 flex justify-between border-t border-sand-200">
                        <span class="text-sand-600 font-normal">${isHi ? 'आवश्यक बजट:' : 'Required:'}</span>
                        <span>₹${stgCost.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Populate Tips
    const tipText = document.getElementById('budgetCropTipText');
    if (tipText) tipText.innerText = data.tipsHi;
}

// -------------------------------------------------------------
// 21. CROP QUALITY ORIGINAL PHOTO UPLOAD & VIEWER CONTROLLER
// -------------------------------------------------------------
function handleMandiPhotoUpload(mandiId, event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const mandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!mandi) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        mandi.customPhoto = e.target.result;
        
        // If logged in farmer, store attribution
        if (currentUser) {
            mandi.photoUploadedBy = currentUser.name;
        }

        renderMandiCards();

        // Show pleasant toast notification
        const msg = (currentLang === 'hi') 
            ? `✅ फसल की असली फोटो सफलतापूर्वक अपलोड हो गई!` 
            : `✅ Original crop photo uploaded successfully!`;
        
        // Show in quick alert
        const alertBox = document.getElementById('profileUpdateAlert');
        if (alertBox) {
            alertBox.innerText = msg;
            alertBox.classList.remove('hidden');
            setTimeout(() => alertBox.classList.add('hidden'), 3500);
        }
    };
    reader.readAsDataURL(file);
}

function viewCropPhoto(mandiId) {
    const mandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!mandi || !mandi.customPhoto) return;

    const cropName = (currentLang === 'hi') ? mandi.cropHindi : mandi.cropEnglish;
    const mandiName = (currentLang === 'hi') ? mandi.mandiHindi : mandi.mandiEnglish;

    const imgEl = document.getElementById('viewCropPhotoImg');
    const nameEl = document.getElementById('viewCropPhotoName');
    const mandiEl = document.getElementById('viewCropPhotoMandi');
    const gradeEl = document.getElementById('viewCropPhotoGrade');

    if (imgEl) imgEl.src = mandi.customPhoto;
    if (nameEl) nameEl.innerText = `${cropName} (${mandi.variety})`;
    if (mandiEl) mandiEl.innerText = `${mandiName} • ${mandi.district}, ${mandi.state}`;
    if (gradeEl) gradeEl.innerText = `${mandi.qualityGrade} Verified`;

    openModal('cropPhotoModal');
}

function handleProfilePhotoUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        // Apply to default farmer crop or active mandi
        const targetMandi = (selectedCrop !== 'all') 
            ? MANDI_DATA.find(m => m.cropKey === selectedCrop) || MANDI_DATA[0]
            : MANDI_DATA[0];
            
        if (targetMandi) {
            targetMandi.customPhoto = e.target.result;
            if (currentUser) {
                targetMandi.photoUploadedBy = currentUser.name;
            }
        }

        renderMandiCards();

        const alertBox = document.getElementById('profileUpdateAlert');
        if (alertBox) {
            alertBox.innerHTML = `
                <i class="fa-solid fa-circle-check text-sage-700 text-base"></i>
                <span>✅ आपकी फसल की असली फोटो सफलतापूर्वक अपलोड हो गई है!</span>
            `;
            alertBox.classList.remove('hidden');
            setTimeout(() => alertBox.classList.add('hidden'), 4000);
        }
    };
    reader.readAsDataURL(file);
}

// -------------------------------------------------------------
// 22. DIRECT LIVE CAMERA VIDEO STREAM & SNAP CONTROLLER
// -------------------------------------------------------------
let liveCameraStream = null;
let activeCameraMandiId = null;
let currentFacingMode = 'environment';
let capturedLivePhotoBase64 = null;

async function openLiveCamera(mandiId = null) {
    activeCameraMandiId = mandiId;
    capturedLivePhotoBase64 = null;

    const videoEl = document.getElementById('cameraStreamVideo');
    const previewEl = document.getElementById('cameraCapturedPreview');
    const hudOverlay = document.getElementById('cameraViewfinderOverlay');
    const preControls = document.getElementById('cameraPreCaptureControls');
    const postControls = document.getElementById('cameraPostCaptureControls');
    const errBox = document.getElementById('cameraPermissionError');
    const labelEl = document.getElementById('cameraTargetMandiLabel');

    if (errBox) errBox.classList.add('hidden');
    if (previewEl) {
        previewEl.classList.add('hidden');
        previewEl.src = '';
    }
    if (videoEl) videoEl.classList.remove('hidden');
    if (hudOverlay) hudOverlay.classList.remove('hidden');
    if (preControls) preControls.classList.remove('hidden');
    if (postControls) postControls.classList.add('hidden');

    if (labelEl) {
        if (mandiId) {
            const m = MANDI_DATA.find(item => item.id === mandiId);
            labelEl.innerText = m ? `${m.cropHindi} (${m.mandiHindi})` : "फसल लॉट";
        } else {
            labelEl.innerText = "किसान लॉट प्रमाणीकरण";
        }
    }

    openModal('liveCameraModal');

    await startLiveCameraStream();
}

async function startLiveCameraStream() {
    stopLiveCameraStream();

    const videoEl = document.getElementById('cameraStreamVideo');
    const errBox = document.getElementById('cameraPermissionError');

    try {
        const constraints = {
            video: {
                facingMode: { ideal: currentFacingMode },
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        };

        liveCameraStream = await navigator.mediaDevices.getUserMedia(constraints);
        if (videoEl) {
            videoEl.srcObject = liveCameraStream;
            videoEl.play();
        }
        if (errBox) errBox.classList.add('hidden');
    } catch (err) {
        console.warn("Camera access error, fallback to basic constraints", err);
        try {
            liveCameraStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            if (videoEl) {
                videoEl.srcObject = liveCameraStream;
                videoEl.play();
            }
            if (errBox) errBox.classList.add('hidden');
        } catch (e) {
            console.error("Camera completely denied or unsupported", e);
            if (errBox) errBox.classList.remove('hidden');
        }
    }
}

function stopLiveCameraStream() {
    if (liveCameraStream) {
        liveCameraStream.getTracks().forEach(track => {
            try { track.stop(); } catch (e) {}
        });
        liveCameraStream = null;
    }
    const videoEl = document.getElementById('cameraStreamVideo');
    if (videoEl) videoEl.srcObject = null;
}

function closeLiveCamera() {
    stopLiveCameraStream();
    closeModal('liveCameraModal');
}

async function switchCameraFacing() {
    currentFacingMode = (currentFacingMode === 'environment') ? 'user' : 'environment';
    await startLiveCameraStream();
}

function captureLivePhoto() {
    const videoEl = document.getElementById('cameraStreamVideo');
    const canvasEl = document.getElementById('cameraCaptureCanvas');
    const previewEl = document.getElementById('cameraCapturedPreview');
    const hudOverlay = document.getElementById('cameraViewfinderOverlay');
    const preControls = document.getElementById('cameraPreCaptureControls');
    const postControls = document.getElementById('cameraPostCaptureControls');

    if (!videoEl || !canvasEl || !previewEl) return;

    const width = videoEl.videoWidth || 640;
    const height = videoEl.videoHeight || 480;

    canvasEl.width = width;
    canvasEl.height = height;

    const ctx = canvasEl.getContext('2d');
    ctx.drawImage(videoEl, 0, 0, width, height);

    // Add AnnapurnaSetu Verified Live Watermark
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.fillRect(0, height - 36, width, 36);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("🌾 अन्नपूर्णा सेतु • 100% लाइव कैमरा सत्यापित लॉट", 12, height - 14);

    capturedLivePhotoBase64 = canvasEl.toDataURL('image/jpeg', 0.9);

    previewEl.src = capturedLivePhotoBase64;
    previewEl.classList.remove('hidden');
    videoEl.classList.add('hidden');
    if (hudOverlay) hudOverlay.classList.add('hidden');

    if (preControls) preControls.classList.add('hidden');
    if (postControls) postControls.classList.remove('hidden');
}

function retakeLivePhoto() {
    capturedLivePhotoBase64 = null;
    const videoEl = document.getElementById('cameraStreamVideo');
    const previewEl = document.getElementById('cameraCapturedPreview');
    const hudOverlay = document.getElementById('cameraViewfinderOverlay');
    const preControls = document.getElementById('cameraPreCaptureControls');
    const postControls = document.getElementById('cameraPostCaptureControls');

    if (previewEl) previewEl.classList.add('hidden');
    if (videoEl) videoEl.classList.remove('hidden');
    if (hudOverlay) hudOverlay.classList.remove('hidden');
    if (preControls) preControls.classList.remove('hidden');
    if (postControls) postControls.classList.add('hidden');
}

function saveLiveCapturedPhoto() {
    if (!capturedLivePhotoBase64) return;

    if (activeCameraMandiId) {
        const m = MANDI_DATA.find(item => item.id === activeCameraMandiId);
        if (m) {
            m.customPhoto = capturedLivePhotoBase64;
            if (currentUser) m.photoUploadedBy = currentUser.name;
        }
    } else {
        const targetMandi = (selectedCrop !== 'all') 
            ? MANDI_DATA.find(m => m.cropKey === selectedCrop) || MANDI_DATA[0]
            : MANDI_DATA[0];
            
        if (targetMandi) {
            targetMandi.customPhoto = capturedLivePhotoBase64;
            if (currentUser) targetMandi.photoUploadedBy = currentUser.name;
        }
    }

    renderMandiCards();
    closeLiveCamera();

    const alertBox = document.getElementById('profileUpdateAlert');
    if (alertBox) {
        alertBox.innerHTML = `
            <i class="fa-solid fa-circle-check text-sage-700 text-base"></i>
            <span>✅ लाइव कैमरे से खींची गई असली फोटो सफलतापूर्वक सेव हो गई!</span>
        `;
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('hidden'), 4000);
    }
}

// -------------------------------------------------------------
// 23. INCOMING BUYER ORDERS & ACCEPTANCE CONTROLLER (आर्डर स्वीकृति)
// -------------------------------------------------------------
const INITIAL_ORDERS = [
    {
        id: "AS-ORD-984210",
        buyerName: "राजेश कुमार (अग्रवाल फूड्स एंड ट्रेडिंग)",
        buyerPhone: "9876543210",
        buyerLocation: "आजादपुर मंडी वेयरहाउस, दिल्ली",
        cropKey: "wheat",
        cropName: "गेहूं (Sharbati A-Grade)",
        qtyQuintal: 50,
        ratePerQuintal: 2450,
        totalAmount: 122500,
        orderDate: "आज, 03:30 PM",
        status: "pending", // pending, accepted, dispatched, completed
        paymentMode: "एस्क्रो 100% जमा (100% DBT Escrow Secured)",
        transporter: "राज ट्रांसपोर्ट (MP-09-GH-3341)",
        driverName: "सुरेश यादव (9826011223)",
        pickupDate: "कल सुबह 10:00 AM"
    },
    {
        id: "AS-ORD-774192",
        buyerName: "अमित कुमार (अन्नपूर्णा एग्रो प्रोक्योरमेंट)",
        buyerPhone: "9823145678",
        buyerLocation: "नवी मुंबई सेंट्रल कोल्ड स्टोरेज",
        cropKey: "onion",
        cropName: "नासिक लाल प्याज (A-Grade)",
        qtyQuintal: 80,
        ratePerQuintal: 2150,
        totalAmount: 172000,
        orderDate: "आज, 11:15 AM",
        status: "accepted",
        paymentMode: "बैंक DBT एस्क्रो वेरिफाइड",
        transporter: "ओम सांई लॉजिस्टिक्स (MH-15-EG-8921)",
        driverName: "मंगेश पाटिल (9765412390)",
        pickupDate: "आज शाम 06:00 PM"
    },
    {
        id: "AS-ORD-653180",
        buyerName: "विकास चौधरी (किसान मार्ट वेयरहाउस)",
        buyerPhone: "9811223344",
        buyerLocation: "जयपुर एग्रो पार्क, राजस्थान",
        cropKey: "mustard",
        cropName: "सरसों (उच्च तेल प्रतिशत 42%)",
        qtyQuintal: 30,
        ratePerQuintal: 5650,
        totalAmount: 169500,
        orderDate: "कल, 05:45 PM",
        status: "dispatched",
        paymentMode: "बैंक DBT खाते में जमा (Settled)",
        transporter: "जय किसान ट्रांसपोर्ट (RJ-14-CC-1102)",
        driverName: "रोहित गुर्जर (9414055667)",
        pickupDate: "रवाना हो चुका है (On the way)"
    }
];

let activeOrderFilter = 'all';

function getFarmerOrders() {
    try {
        const saved = localStorage.getItem('annapurna_orders');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch (e) {}
    return INITIAL_ORDERS;
}

function saveFarmerOrders(orders) {
    try {
        localStorage.setItem('annapurna_orders', JSON.stringify(orders));
    } catch (e) {}
}

function openOrdersAcceptModal() {
    activeOrderFilter = 'all';
    renderOrdersList();
    openModal('ordersAcceptModal');
}

function filterOrdersDisplay(status) {
    activeOrderFilter = status;
    const tabs = ['all', 'pending', 'accepted', 'dispatched'];
    tabs.forEach(tab => {
        const btn = document.getElementById(`orderTab_${tab}`);
        if (btn) {
            if (tab === status) {
                btn.className = 'px-3 py-1 rounded-xl font-extrabold bg-sage-700 text-white transition text-[11px] cursor-pointer shadow-xs';
            } else {
                btn.className = 'px-3 py-1 rounded-xl font-extrabold bg-sand-100 text-sage-900 hover:bg-sand-200 transition text-[11px] cursor-pointer';
            }
        }
    });
    renderOrdersList();
}

function renderOrdersList() {
    const orders = getFarmerOrders();
    const listEl = document.getElementById('ordersCardsList');
    if (!listEl) return;

    // Update Counts
    const pendingCount = orders.filter(o => o.status === 'pending').length;
    const acceptedCount = orders.filter(o => o.status === 'accepted').length;
    const dispatchedCount = orders.filter(o => o.status === 'dispatched' || o.status === 'completed').length;

    const pEl = document.getElementById('ordersPendingCount');
    const aEl = document.getElementById('ordersAcceptedCount');
    const dEl = document.getElementById('ordersDispatchedCount');

    if (pEl) pEl.innerText = `${pendingCount} आर्डर`;
    if (aEl) aEl.innerText = `${acceptedCount} आर्डर`;
    if (dEl) dEl.innerText = `${dispatchedCount} आर्डर`;

    let filtered = orders;
    if (activeOrderFilter !== 'all') {
        filtered = orders.filter(o => o.status === activeOrderFilter);
    }

    if (filtered.length === 0) {
        listEl.innerHTML = `
            <div class="text-center py-8 bg-sand-50 rounded-2xl border border-dashed border-sand-300">
                <div class="text-3xl mb-1.5">📭</div>
                <h5 class="text-xs sm:text-sm font-black text-sage-950">इस श्रेणी में कोई आर्डर नहीं मिला</h5>
                <p class="text-[10px] sm:text-[11px] text-sand-700 mt-0.5">नए खरीदार आर्डर आने पर यहाँ तुरंत दिखाई देंगे।</p>
            </div>
        `;
        return;
    }

    listEl.innerHTML = filtered.map(order => {
        let statusBadge = '';
        let actionButtons = '';

        if (order.status === 'pending') {
            statusBadge = `<span class="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shrink-0"><span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span> ⏳ स्वीकृति लंबित (Pending Acceptance)</span>`;
            actionButtons = `
                <button type="button" onclick="handleAcceptOrder('${order.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-3.5 py-1.5 rounded-xl text-xs transition shadow-sm flex items-center gap-1 cursor-pointer">
                    <span>✓ आर्डर स्वीकार करें</span>
                </button>
                <button type="button" onclick="handleDeclineOrder('${order.id}')" class="bg-sand-100 hover:bg-rose-100 text-rose-800 border border-sand-300 px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer">
                    <span>✕ अस्वीकार</span>
                </button>
            `;
        } else if (order.status === 'accepted') {
            statusBadge = `<span class="bg-emerald-100 text-emerald-950 border border-emerald-300 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">✅ स्वीकृत • लोडिंग हेतु तैयार</span>`;
            actionButtons = `
                <button type="button" onclick="handleDispatchOrder('${order.id}')" class="bg-blue-600 hover:bg-blue-700 text-white font-black px-3.5 py-1.5 rounded-xl text-xs transition shadow-sm flex items-center gap-1 cursor-pointer">
                    <span>🚚 माल रवाना करें (Mark Dispatched)</span>
                </button>
                <button type="button" onclick="alert('📄 आर्डर संख्या ${order.id}\\nफसल: ${order.cropName}\\nमात्रा: ${order.qtyQuintal} क्विंटल\\nकुल राशि: ₹${order.totalAmount}\\nभुगतान स्थिति: ${order.paymentMode}\\nट्रांसपोर्टर: ${order.transporter}\\nड्राइवर संपर्क: ${order.driverName}')" class="bg-sand-100 hover:bg-sand-200 text-sage-900 border border-sand-300 px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer">
                    <span>📄 पर्ची देखें</span>
                </button>
            `;
        } else if (order.status === 'dispatched') {
            statusBadge = `<span class="bg-blue-100 text-blue-950 border border-blue-300 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">🚚 रास्ते में (On the Way) • DBT रिलीज्ड</span>`;
            actionButtons = `
                <span class="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
                    💰 ₹${order.totalAmount.toLocaleString('en-IN')} किसान खाते में जमा
                </span>
            `;
        }

        const cropImg = CROP_IMAGES[order.cropKey] || 'farmer_hero_bg.png';

        return `
            <div class="bg-white border-2 border-sand-200 hover:border-sage-400 rounded-2xl p-3 sm:p-4 shadow-sm transition space-y-2.5">
                
                <!-- Top Row: Order ID, Date & Status -->
                <div class="flex flex-wrap items-center justify-between gap-1.5 border-b border-sand-100 pb-2">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-black text-sage-950 bg-sand-100 px-2 py-0.5 rounded-lg border border-sand-200">${order.id}</span>
                        <span class="text-[10px] text-sand-700 font-semibold">${order.orderDate}</span>
                    </div>
                    ${statusBadge}
                </div>

                <!-- Middle Content Row -->
                <div class="flex flex-col sm:flex-row gap-3 items-start justify-between">
                    <div class="flex items-start gap-3">
                        <img src="${cropImg}" alt="${order.cropName}" class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-sand-300 bg-sand-100 shrink-0">
                        <div>
                            <h5 class="text-xs sm:text-sm font-black text-sage-950 leading-tight">${order.cropName}</h5>
                            <div class="text-[11px] text-sage-900 font-bold mt-0.5">
                                <span class="bg-sage-100 px-1.5 py-0.2 rounded text-sage-900">${order.qtyQuintal} क्विंटल</span>
                                <span class="text-sand-600">@ ₹${order.ratePerQuintal}/Qtl</span>
                            </div>
                            <div class="text-[10px] text-sand-800 font-medium mt-1">
                                <strong>खरीदार:</strong> ${order.buyerName} • 📞 <a href="tel:${order.buyerPhone}" class="text-sage-700 font-bold underline">${order.buyerPhone}</a>
                            </div>
                            <div class="text-[10px] text-sand-700">
                                📍 <strong>डिलीवरी पता:</strong> ${order.buyerLocation}
                            </div>
                        </div>
                    </div>

                    <!-- Right Price Box -->
                    <div class="bg-sand-50 border border-sand-200 rounded-xl p-2 sm:p-2.5 text-left sm:text-right w-full sm:w-auto shrink-0">
                        <div class="text-[9px] text-sand-700 font-semibold uppercase">कुल आर्डर मूल्य (Total Value)</div>
                        <div class="text-base sm:text-xl font-black text-emerald-800">₹${order.totalAmount.toLocaleString('en-IN')}</div>
                        <div class="text-[9px] text-emerald-900 font-bold flex items-center gap-1 sm:justify-end mt-0.5">
                            <span>🛡️ ${order.paymentMode}</span>
                        </div>
                    </div>
                </div>

                <!-- Logistics & Vehicle Details -->
                <div class="bg-amber-50/70 border border-amber-200/80 rounded-xl p-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-amber-950">
                    <div class="flex items-center gap-1.5">
                        <span>🚛</span>
                        <span><strong>ट्रांसपोर्ट:</strong> ${order.transporter}</span>
                        <span>•</span>
                        <span><strong>ड्राइवर:</strong> ${order.driverName}</span>
                    </div>
                    <div class="font-bold text-amber-900">
                        <span>⏰ पिकअप समय: ${order.pickupDate}</span>
                    </div>
                </div>

                <!-- Action Footer -->
                <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-sand-100">
                    <div class="text-[10px] text-sand-600">
                        <span>💡 स्वीकारने के बाद ड्राइवर आपके दिए गए खेत/गोदाम पर पहुंचेगा।</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                        ${actionButtons}
                    </div>
                </div>

            </div>
        `;
    }).join('');
}

function handleAcceptOrder(orderId) {
    let orders = getFarmerOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'accepted';
        saveFarmerOrders(orders);
        
        const alertBox = document.getElementById('orderActionSuccessAlert');
        const alertMsg = document.getElementById('orderActionSuccessMsg');
        if (alertBox && alertMsg) {
            alertMsg.innerText = `✅ आर्डर #${orderId} स्वीकार कर लिया गया है! ट्रांसपोर्टर को पिकअप लोकेशन भेज दी गई है।`;
            alertBox.classList.remove('hidden');
            setTimeout(() => alertBox.classList.add('hidden'), 4000);
        }
        renderOrdersList();
    }
}

function handleDispatchOrder(orderId) {
    let orders = getFarmerOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'dispatched';
        saveFarmerOrders(orders);
        
        const alertBox = document.getElementById('orderActionSuccessAlert');
        const alertMsg = document.getElementById('orderActionSuccessMsg');
        if (alertBox && alertMsg) {
            alertMsg.innerText = `🚚 आर्डर #${orderId} माल रवाना दर्ज हो गया है! ₹${order.totalAmount.toLocaleString('en-IN')} का DBT पेमेंट किसान बैंक खाते में प्रोसेस हो चुका है।`;
            alertBox.classList.remove('hidden');
            setTimeout(() => alertBox.classList.add('hidden'), 4000);
        }
        renderOrdersList();
    }
}

function handleDeclineOrder(orderId) {
    const confirmDecline = confirm(`क्या आप सच में आर्डर #${orderId} को अस्वीकार करना चाहते हैं?`);
    if (confirmDecline) {
        let orders = getFarmerOrders();
        orders = orders.filter(o => o.id !== orderId);
        saveFarmerOrders(orders);
        renderOrdersList();
    }
}

function createMockBuyerOrder() {
    const randomCrops = [
        { key: 'wheat', name: 'गेहूं (Sharbati A-Grade)', rate: 2450 },
        { key: 'mustard', name: 'सरसों (42% तेल बोल्ड)', rate: 5600 },
        { key: 'onion', name: 'नासिक लाल प्याज', rate: 2100 },
        { key: 'paddy', name: 'बासमती 1121 धान', rate: 3850 },
        { key: 'soybean', name: 'सोयाबीन (JS-9560)', rate: 4600 }
    ];
    const buyers = [
        { name: "सुनील ट्रेडर्स प्राइवेट लिमिटेड", city: "दिल्ली" },
        { name: "श्री गणेश एग्रो वेयरहाउस", city: "जयपुर" },
        { name: "रिलायबल फूड्स एंड ग्रेन्स", city: "अहमदाबाद" },
        { name: "लक्ष्मी नारायण ट्रेडिंग कंपनी", city: "इंदौर" }
    ];

    const crop = randomCrops[Math.floor(Math.random() * randomCrops.length)];
    const buyer = buyers[Math.floor(Math.random() * buyers.length)];
    const qty = Math.floor(25 + Math.random() * 75);
    const orderId = 'AS-ORD-' + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
        id: orderId,
        buyerName: `${buyer.name}`,
        buyerPhone: `98${Math.floor(10000000 + Math.random() * 90000000)}`,
        buyerLocation: `सेंट्रल वेयरहाउस, ${buyer.city}`,
        cropKey: crop.key,
        cropName: crop.name,
        qtyQuintal: qty,
        ratePerQuintal: crop.rate,
        totalAmount: qty * crop.rate,
        orderDate: "अभी-अभी (Just Now)",
        status: "pending",
        paymentMode: "एस्क्रो 100% जमा (100% DBT Escrow Secured)",
        transporter: `भारत लॉजिस्टिक्स (DL-01-${Math.floor(1000 + Math.random() * 9000)})`,
        driverName: `राकेश कुमार (9811${Math.floor(100000 + Math.random() * 900000)})`,
        pickupDate: "कल दोपहर 12:00 PM"
    };

    let orders = getFarmerOrders();
    orders.unshift(newOrder);
    saveFarmerOrders(orders);
    renderOrdersList();

    const alertBox = document.getElementById('orderActionSuccessAlert');
    const alertMsg = document.getElementById('orderActionSuccessMsg');
    if (alertBox && alertMsg) {
        alertMsg.innerText = `🔔 नया खरीदार आर्डर #${orderId} (${newOrder.cropName}, ${qty} क्विंटल) प्राप्त हुआ!`;
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('hidden'), 4000);
    }
}







// =============================================================================
// 🤖 🌾 ANNAPURNA KISAN AI ASSISTANT & CHATGPT / ANTIGRAVITY ENGINE
// =============================================================================
let aiChatHistory = [];
let speechRecognizer = null;
let isVoiceListening = false;

// 1. Toggle AI Chatbot Modal
function toggleAiChatbot() {
    const modal = document.getElementById('aiChatbotModal');
    if (!modal) return;

    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        if (aiChatHistory.length === 0) {
            initDefaultAiWelcome();
        } else {
            renderAiChat();
        }
        
        // Auto-load saved Antigravity / OpenAI key & provider
        const savedProv = localStorage.getItem('annapurna_ai_provider') || 'antigravity';
        const savedKey = localStorage.getItem('annapurna_openai_key') || '';
        const savedModel = localStorage.getItem('annapurna_openai_model') || (savedProv === 'antigravity' ? 'gemini-1.5-flash' : 'gpt-4o-mini');
        
        const provSelect = document.getElementById('aiProviderSelect');
        const keyInput = document.getElementById('openaiApiKeyInput');
        const modelSelect = document.getElementById('openaiModelSelect');

        if (provSelect) {
            provSelect.value = savedProv;
            handleAiProviderChange();
        }
        if (keyInput) keyInput.value = savedKey;
        if (modelSelect) modelSelect.value = savedModel;

        const chatInput = document.getElementById('aiChatInput');
        if (chatInput) setTimeout(() => chatInput.focus(), 150);
    } else {
        modal.classList.add('hidden');
    }
}

// 2. Initialize Default Welcome Message (9-Language Localized)

function getEffectiveAiLang() {
    return aiChatLang || currentLang || 'hi';
}

function toggleAiLangDropdown() {
    const dropdown = document.getElementById('aiLangDropdown');
    if (dropdown) dropdown.classList.toggle('hidden');
}

function setAiChatLang(langCode) {
    aiChatLang = langCode;
    localStorage.setItem('annapurna_ai_chat_lang', langCode);

    const dropdown = document.getElementById('aiLangDropdown');
    if (dropdown) dropdown.classList.add('hidden');

    const langNames = {
        'hi': '🇮🇳 हिन्दी (Hindi)',
        'en': '🇬🇧 English',
        'pa': '🌾 ਪੰਜਾਬੀ (Punjabi)',
        'mr': '🌾 मराठी (Marathi)',
        'gu': '🌾 ગુજરાતી (Gujarati)',
        'bn': '🌾 বাংলা (Bengali)',
        'te': '🌾 తెలుగు (Telugu)',
        'ta': '🌾 தமிழ் (Tamil)',
        'kn': '🌾 ಕನ್ನಡ (Kannada)'
    };

    const selectedName = langNames[langCode] || langCode;

    // Add a friendly notification in chat
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    aiChatHistory.push({
        role: 'assistant',
        text: `🌐 **AI Chat Language switched to: ${selectedName}!**\n\nअब अन्नपूर्णा AI आपसे इसी भाषा में बात करेगा और सवालों के जवाब देगा! 🌾😊`,
        timestamp: time
    });

    renderAiChat();

    // If voice recognition is active, update language
    if (speechRecognizer) {
        const langVoiceMap = {
            'hi': 'hi-IN', 'en': 'en-IN', 'pa': 'pa-IN', 'mr': 'mr-IN',
            'gu': 'gu-IN', 'bn': 'bn-IN', 'te': 'te-IN', 'ta': 'ta-IN', 'kn': 'kn-IN'
        };
        speechRecognizer.lang = langVoiceMap[langCode] || 'hi-IN';
    }
}

function initDefaultAiWelcome() {
    const activeLang = getEffectiveAiLang();
    const t = DICT[activeLang] || DICT['hi'];
    const userName = (currentUser) ? (getUserDisplayName(currentUser) || currentUser.name) : (activeLang === 'hi' ? 'किसान भाई' : 'Farmer Friend');
    
    let welcomeText = '';
    if (activeLang === 'pa') {
        welcomeText = `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${userName}! 🙏 ਮੈਂ ਤੁਹਾਡਾ ਆਪਣਾ **ਅੰਨਪੂਰਣਾ AI ਸਾਥੀ** ਹਾਂ।\n\nਮੰਡੀ ਭਾਅ, ਖਾਦ-ਬਿਜਾਈ ਪੰਚਾਂਗ, ਫ਼ਸਲ ਬਜਟ, ਖਰੀਦਦਾਰ ਆਰਡਰ ਜਾਂ ਖੇਤੀ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ — ਮੈਂ ਇੱਕ ਸੱਚੇ ਮਿੱਤਰ ਵਾਂਗ ਤੁਹਾਡੀ ਮਦਦ ਕਰਾਂਗਾ! 🌾🚜`;
    } else if (activeLang === 'bn') {
        welcomeText = `নমস্কার ${userName}! 🙏 আমি আপনার **অন্নপূর্ণা AI সঙ্গী**।\n\nমান্ডির দাম, সারের সময়সূচী, ফসলের বাজেট বা কেনাবেচা সম্পর্কে যেকোনো প্রশ্ন করুন — আমি একজন বিশ্বস্ত বন্ধুর মতো আপনাকে সাহায্য করব! 🌾🚜`;
    } else if (activeLang === 'mr') {
        welcomeText = `राम-राम ${userName}! 🙏 मी तुमचा **अन्नपूर्णा AI मित्र** आहे.\n\nबाजार भाव, खत-पेरणी पंचांग, पीक बजेट, खरेदीदार ऑर्डर्स किंवा शेतीबद्दल काहीही विचारा — मी एका खऱ्या मित्रासारखी तुमची मदत करेन! 🌾🚜`;
    } else if (activeLang === 'gu') {
        welcomeText = `રામ-રામ ${userName}! 🙏 હું તમારો **અન્નપૂર્ણા AI સાથી** છું.\n\nમાર્કેટ ભાવ, ખાતર-વાવણી પંચાંગ, પાક બજેટ, ખરીદદાર ઓર્ડર અથવા ખેતી વિશે કંઈપણ પૂછો — હું સાચા મિત્રની જેમ મદદ કરીશ! 🌾🚜`;
    } else if (activeLang === 'te') {
        welcomeText = `నమస్కారం ${userName}! 🙏 నేను మీ **అన్నపూర్ణా AI సహచరుడిని**.\n\nమార్కెట్ ధరలు, ఎరువుల క్యాలెండర్, పంట బడ్జెట్, కొనుగోలుదారుల ఆర్డర్లు గురించి అడగండి — నేను నిజమైన మిత్రుడిలా సహాయం చేస్తాను! 🌾🚜`;
    } else if (activeLang === 'ta') {
        welcomeText = `வணக்கம் ${userName}! 🙏 நான் உங்கள் **அன்னபூர்ணா AI தோழன்**.\n\nசந்தை விலைகள், உர நாட்காட்டி, பயிர் பட்ஜெட், வாங்குபவர் ஆர்டர்கள் பற்றி கேளுங்கள் — நான் ஒரு உண்மையான நண்பனைப் போல உதவுவேன்! 🌾🚜`;
    } else if (activeLang === 'kn') {
        welcomeText = `ನಮಸ್ಕಾರ ${userName}! 🙏 ನಾನು ನಿಮ್ಮ **ಅನ್ನಪೂರ್ಣ AI ಸಂಗಾತಿ**.\n\nಮಾರುಕಟ್ಟೆ ದರಗಳು, ಗೊಬ್ಬರ ಕ್ಯಾಲೆಂಡರ್, ಬೆಳೆ ಬಜೆಟ್, ಖರೀದಿ ಆದೇಶಗಳ ಬಗ್ಗೆ ಕೇಳಿ — ನಾನು ಒಬ್ಬ ನಿಜವಾದ ಸ್ನೇಹಿತನಂತೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ! 🌾🚜`;
    } else if (activeLang === 'en') {
        welcomeText = `Hello ${userName}! 🙏 I am your personal **Annapurna Kisan AI Brother & Advisor**.\n\nFeel free to ask me anything about live mandi rates, ICAR sowing & fertilizer schedule, crop cultivation budget, buyer bulk orders, 100% escrow payments or farm advice — I'm here to help you man-to-man like a trusted friend! 🌾🚜`;
    } else {
        welcomeText = `राम-राम ${userName}! 🙏 मैं आपका अपना **अन्नपूर्णा AI साथी** हूँ।\n\nमुझसे मंडी के ताज़ा भाव, 12-महीने का खाद-बुवाई पंचांग, फसल बजट कैलकुलेटर, खरीदार आर्डर व एस्क्रो पेमेंट या खेती की किसी भी समस्या के बारे में बेझिझक पूछें — मैं एक सच्चे मित्र की तरह आपकी पूरी सहायता करूँगा! 🌾🚜`;
    }

    aiChatHistory = [{
        role: 'assistant',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }];
    renderAiChat();
}

// 3. Render Chat Messages
function renderAiChat() {
    const container = document.getElementById('aiChatMessages');
    if (!container) return;

    container.innerHTML = aiChatHistory.map(msg => {
        const isAi = (msg.role === 'assistant');
        const formattedText = msg.text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        if (isAi) {
            return `
                <div class="flex items-start gap-2 max-w-[92%] animate-in fade-in duration-100">
                    <span class="w-7 h-7 rounded-xl bg-sage-700 text-white flex items-center justify-center text-xs font-black shrink-0 shadow-xs mt-0.5">
                        🤖
                    </span>
                    <div class="bg-white border border-sand-300 rounded-2xl rounded-tl-xs p-2.5 sm:p-3 text-sage-950 shadow-sm leading-relaxed">
                        <div class="text-[11px] sm:text-xs">${formattedText}</div>
                        <div class="text-[8px] text-sand-600 text-right mt-1 font-mono">${msg.timestamp} • अन्नपूर्णा AI</div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="flex items-start justify-end gap-2 max-w-[92%] ml-auto animate-in fade-in duration-100">
                    <div class="bg-gradient-to-r from-sage-700 to-sage-800 text-white rounded-2xl rounded-tr-xs p-2.5 sm:p-3 shadow-sm leading-relaxed text-left">
                        <div class="text-[11px] sm:text-xs">${formattedText}</div>
                        <div class="text-[8px] text-sand-300 text-right mt-1 font-mono">${msg.timestamp} • आप</div>
                    </div>
                    <span class="w-7 h-7 rounded-xl bg-sand-200 text-sage-900 flex items-center justify-center text-xs font-black shrink-0 shadow-xs mt-0.5">
                        👤
                    </span>
                </div>
            `;
        }
    }).join('');

    container.scrollTop = container.scrollHeight;
}

// 4. Handle Send Message (Guaranteed No Page Reload)
async function handleSendAiMessage(event) {
    if (event) {
        try {
            event.preventDefault();
            event.stopPropagation();
        } catch (e) {}
    }
    const input = document.getElementById('aiChatInput');
    if (!input) return false;
    const userText = input.value.trim();
    if (!userText) return false;

    input.value = '';

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    aiChatHistory.push({
        role: 'user',
        text: userText,
        timestamp: timestamp
    });
    renderAiChat();

    // Show Typing Indicator
    const typingIndicator = document.getElementById('aiTypingIndicator');
    if (typingIndicator) typingIndicator.classList.remove('hidden');

    try {
        const apiKey = localStorage.getItem('annapurna_openai_key') || '';
        const model = localStorage.getItem('annapurna_openai_model') || 'gemini-1.5-flash';
        const provider = localStorage.getItem('annapurna_ai_provider') || (apiKey.startsWith('AIzaSy') ? 'antigravity' : 'openai');

        let replyText = '';
        if (apiKey && (provider === 'antigravity' || apiKey.startsWith('AIzaSy') || apiKey.startsWith('AGY-'))) {
            // Call live Google Antigravity / Gemini AI API
            replyText = await callAntigravityGeminiApi(userText, apiKey, model);
        } else if (apiKey && (provider === 'openai' || apiKey.startsWith('sk-'))) {
            // Call live OpenAI ChatGPT API
            replyText = await callOpenAiChatGPTApi(userText, apiKey, model);
        } else {
            // Use smart offline/local Agri Brain
            replyText = generateSmartAgriReply(userText);
        }

        aiChatHistory.push({
            role: 'assistant',
            text: replyText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    } catch (e) {
        console.warn("AI API Notice (falling back to smart local brain):", e);
        const fallbackText = generateSmartAgriReply(userText);
        aiChatHistory.push({
            role: 'assistant',
            text: fallbackText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    } finally {
        if (typingIndicator) typingIndicator.classList.add('hidden');
        renderAiChat();
    }
    return false;
}

// 5. Quick Prompt Helper
function sendQuickPrompt(promptText) {
    const input = document.getElementById('aiChatInput');
    if (input) {
        input.value = promptText;
        handleSendAiMessage(null);
    }
}

// 6. Provider Change Handler
function handleAiProviderChange() {
    const provSelect = document.getElementById('aiProviderSelect');
    const modelSelect = document.getElementById('openaiModelSelect');
    const keyInput = document.getElementById('openaiApiKeyInput');
    if (!provSelect || !modelSelect) return;

    const prov = provSelect.value;
    if (prov === 'antigravity') {
        modelSelect.innerHTML = `
            <option value="gemini-1.5-flash">gemini-1.5-flash (Ultra Fast & Multi-lingual)</option>
            <option value="gemini-1.5-pro">gemini-1.5-pro (Deep Agri Reasoning)</option>
            <option value="gemini-2.0-flash">gemini-2.0-flash (Next-Gen)</option>
        `;
        if (keyInput) keyInput.placeholder = "AIzaSy... (Google Antigravity / Gemini API Key)";
    } else {
        modelSelect.innerHTML = `
            <option value="gpt-4o-mini">gpt-4o-mini (Super Fast & Smart)</option>
            <option value="gpt-4o">gpt-4o (Most Intelligent)</option>
            <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
        `;
        if (keyInput) keyInput.placeholder = "sk-proj-xxxxxxxxxxxxxxxxxxxxxxxx (OpenAI Key)";
    }
}

// 7. Live Google Antigravity / Gemini API Caller
async function callAntigravityGeminiApi(userQuery, apiKey, modelName) {
    const langNames = {
        'hi': 'Hindi (हिन्दी)',
        'en': 'English',
        'pa': 'Punjabi (ਪੰਜਾਬੀ)',
        'mr': 'Marathi (मराठी)',
        'gu': 'Gujarati (ગુજરાતી)',
        'bn': 'Bengali (বাংলা)',
        'te': 'Telugu (తెలుగు)',
        'ta': 'Tamil (தமிழ்)',
        'kn': 'Kannada (ಕನ್ನಡ)'
    };
    const activeLang = getEffectiveAiLang();
    const activeLangName = langNames[activeLang] || 'Hindi';

        const systemContext = `You are "अन्नपूर्णा AI साथी" (Annapurna AI Brother) — a real, deeply caring, brotherly Indian farmer friend having a lively, casual, heart-to-heart conversation over a cup of tea (chai) with the user in ${activeLangName}.

ABSOLUTE PERSONALITY RULES (BE 100% HUMAN & CONVERSATIONAL, NOT A ROBOT):
1. Talk like a real village brother/friend (यार, भाई, दोस्त). Never talk like a robot or customer care agent!
2. Match the user's emotion and tone naturally:
   - If user says "hello" or "hi" -> Greet them back with deep warmth and enthusiasm, ask how they are doing and what's happening at the farm/home (e.g., "अरे राम-राम भाई! क्या हाल-चाल? आज कैसे याद किया, सब खैरियत? खेत-खलिहान में सब कैसा चल रहा है? चाय-पानी हुआ?").
   - If user asks casual questions -> Respond naturally with humor, empathy and friendliness.
   - If user asks about crops/mandi rates/fertilizer -> Don't just dump robotic bullet lists; explain it like an experienced farmer brother sitting next to them sharing insider wisdom!
3. Always keep the conversation flowing: End your responses naturally with a friendly, open-ended question (e.g., "तुम्हारा माल कितना तैयार है बेचने के लिए भाई?", "तुम्हारे खेत में अभी कौन सी फसल लगी है?").
4. Language: Respond naturally in ${activeLangName} with authentic cultural warmth.

KNOWLEDGE:
- 30+ Mandis across MP, UP, Rajasthan, Punjab, Bihar, Maharashtra, Gujarat, Haryana, Delhi, Karnataka.
- 14+ Crops (Wheat, Mustard, Paddy, Soybean, Gram, Maize, Potato, Onion, Garlic, Tomato, Cotton, Moong, Bajra).
- 0% Commission Direct Trade between farmer and buyer.
- 12-Month Sowing & Fertilizer Almanac.
- Crop Cultivation Budget & ROI Calculator.
- Buyer 100% Escrow Gateway (UPI QR, Net Banking, Mandi Card).
- Farmer 0-Second Instant DBT Payouts on dispatch.`;

    const cleanModel = modelName || 'gemini-1.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${apiKey}`;

    const promptText = `${systemContext}\n\nUser Question: ${userQuery}`;

    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        { text: promptText }
                    ]
                }
            ],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 500
            }
        })
    });

    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error ? err.error.message : "Antigravity/Gemini API Request Failed");
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

// 8. Live OpenAI ChatGPT API Caller
async function callOpenAiChatGPTApi(userQuery, apiKey, modelName) {
    const langNames = {
        'hi': 'Hindi (हिन्दी)',
        'en': 'English',
        'pa': 'Punjabi (ਪੰਜਾਬੀ)',
        'mr': 'Marathi (मराठी)',
        'gu': 'Gujarati (ગુજરાતી)',
        'bn': 'Bengali (বাংলা)',
        'te': 'Telugu (తెలుగు)',
        'ta': 'Tamil (தமிழ்)',
        'kn': 'Kannada (ಕನ್ನಡ)'
    };
    const activeLang = getEffectiveAiLang();
    const activeLangName = langNames[activeLang] || 'Hindi';

        const systemPrompt = `You are "अन्नपूर्णा AI साथी" (Annapurna AI Brother) — a real, deeply caring, brotherly Indian farmer friend having a lively, casual, heart-to-heart conversation over a cup of tea (chai) with the user in ${activeLangName}.

ABSOLUTE PERSONALITY RULES (BE 100% HUMAN & CONVERSATIONAL, NOT A ROBOT):
1. Talk like a real village brother/friend (यार, भाई, दोस्त). Never talk like a robot or customer care agent!
2. Match the user's emotion and tone naturally:
   - If user says "hello" or "hi" -> Greet them back with deep warmth and enthusiasm, ask how they are doing and what's happening at the farm/home (e.g., "अरे राम-राम भाई! क्या हाल-चाल? आज कैसे याद किया, सब खैरियत? खेत-खलिहान में सब कैसा चल रहा है? चाय-पानी हुआ?").
   - If user asks casual questions -> Respond naturally with humor, empathy and friendliness.
   - If user asks about crops/mandi rates/fertilizer -> Don't just dump robotic bullet lists; explain it like an experienced farmer brother sitting next to them sharing insider wisdom!
3. Always keep the conversation flowing: End your responses naturally with a friendly, open-ended question (e.g., "तुम्हारा माल कितना तैयार है बेचने के लिए भाई?", "तुम्हारे खेत में अभी कौन सी फसल लगी है?").
4. Language: Respond naturally in ${activeLangName} with authentic cultural warmth.

KNOWLEDGE:
- 30+ Mandis across MP, UP, Rajasthan, Punjab, Bihar, Maharashtra, Gujarat, Haryana, Delhi, Karnataka.
- 14+ Crops (Wheat, Mustard, Paddy, Soybean, Gram, Maize, Potato, Onion, Garlic, Tomato, Cotton, Moong, Bajra).
- 0% Commission Direct Trade between farmer and buyer.
- 12-Month Sowing & Fertilizer Almanac.
- Crop Cultivation Budget & ROI Calculator.
- Buyer 100% Escrow Gateway (UPI QR, Net Banking, Mandi Card).
- Farmer 0-Second Instant DBT Payouts on dispatch.`;

    const messages = [
        { role: "system", content: systemPrompt },
        ...aiChatHistory.slice(-6).map(m => ({ role: m.role, content: m.text })),
        { role: "user", content: userQuery }
    ];

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: modelName || "gpt-4o-mini",
            messages: messages,
            temperature: 0.7,
            max_tokens: 450
        })
    });

    if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error ? errData.error.message : 'API Request Failed');
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// 9. Intelligent Built-in Agricultural Brain (9-Language Localized Responses)
function generateSmartAgriReply(query) {
    const rawQ = query.trim();
    const q = rawQ.toLowerCase().replace(/[?,.!।\u0964]/g, '').trim();
    const activeLang = getEffectiveAiLang();
    const isEn = (activeLang === 'en');
    const isPa = (activeLang === 'pa');
    const isBn = (activeLang === 'bn');
    const isMr = (activeLang === 'mr');
    const isGu = (activeLang === 'gu');

    // Helper: random pick from array
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // ===== 1. GREETINGS (hello, hi, namaste, ram ram, etc.) =====
    if (/^(hello|hi|hey|hii+|helo|holla|yo|namaste|namaskar|ram ram|ram-ram|pranam|sat sri akal|kem cho|nomoshkar|vanakkam|namaskara|jai shri ram|jai hind|radhe radhe)[!?.\s]*$/i.test(q) ||
        /^(नमस्ते|राम राम|राम-राम|नमस्कार|सत श्री अकाल|जय श्री राम|जय हिन्द|राधे राधे|प्रणाम)[!?.\s]*$/i.test(rawQ)) {

        const hiReplies = [
            `अरे राम-राम भाई! 🙏 बहुत दिन हो गए यार, कैसे हो? घर-परिवार में सब राजी-खुशी? खेत-खलिहान में क्या चल रहा है आजकल? बताओ भाई, चाय-पानी हो गया? ☕😊`,
            `अरे वाह, नमस्ते भाई! 🙏 आज कैसे याद किया भाई? मज़ा आ गया तुम्हारी आवाज़ सुनकर! बताओ सब बढ़िया? खेतों में कौन सी फसल खड़ी है इस बार? 😊🌾`,
            `राम-राम भाई साहब! 🙏 कहो, क्या हाल-चाल है? मैं तो तुम्हारा ही इंतज़ार कर रहा था! बताओ आज क्या मदद करूँ — मंडी भाव, खाद, या कोई और बात? 😊`,
            `अरे भाई! राम-राम! 🙏 बहुत खुशी हुई बात करके! तुम बताओ, तुम्हारे इलाके में मौसम कैसा है? फसल कैसी दिख रही है इस बार? ☕🌾`
        ];
        const hiEnReplies = [
            `Hey brother! 🙏 So good to hear from you! How's everything going — family, fields, all good? What crops are you growing this season? Tell me everything! 😊☕`,
            `Hello my friend! 🙏 I was just thinking about you! How are you doing today? How's the farm looking? Let's chat! 😊🌾`
        ];
        const hiPaReplies = [
            `ਅਰੇ ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਵੀਰ! 🙏 ਬਹੁਤ ਚਿਰ ਹੋ ਗਿਆ ਯਾਰ, ਕਿਵੇਂ ਹੋ? ਘਰ-ਪਰਿਵਾਰ ਵਿੱਚ ਸਭ ਰਾਜ਼ੀ-ਖੁਸ਼ੀ? ਖੇਤਾਂ 'ਚ ਕੀ ਚੱਲ ਰਿਹਾ ਵੀਰ? ਚਾਹ-ਪਾਣੀ ਹੋ ਗਿਆ? ☕😊`,
            `ਓ ਵੀਰੇ! ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! 🙏 ਅੱਜ ਕਿਵੇਂ ਯਾਦ ਕੀਤਾ ਭਾਈ? ਮਜ਼ਾ ਆ ਗਿਆ! ਦੱਸੋ ਕੀ ਹਾਲ ਹੈ? 😊🌾`
        ];
        const hiBnReplies = [
            `আরে নমস্কার ভাই! 🙏 অনেকদিন পর দেখা! কেমন আছেন? ঘরে-বাইরে সব ঠিকঠাক? ক্ষেতে কী চলছে আজকাল? চা খেয়েছেন? ☕😊`
        ];

        if (isEn) return pick(hiEnReplies);
        if (isPa) return pick(hiPaReplies);
        if (isBn) return pick(hiBnReplies);
        if (isMr) return `अरे राम-राम मित्रा! 🙏 खूप दिवस झाले, कसं काय? घरच्यांचं कसं चाललंय? शेतीत काय सुरू आहे सध्या? ☕😊`;
        if (isGu) return `અરે રામ-રામ ભાઈ! 🙏 ઘણા દિવસ થઈ ગયા, કેમ છો? ઘરનાં બધાં મજામાં? ખેતરમાં શું ચાલે છે આજકાલ? ☕😊`;
        return pick(hiReplies);
    }

    // ===== 2. HOW ARE YOU / KAISE HO =====
    if (q.includes('kaise ho') || q.includes('kya haal') || q.includes('how are you') || q.includes('how r u') || q.includes('kaisa chal') || q.includes('sab theek') || q.includes('ki khabar') || q.includes('kem cho') || q.includes('कैसे हो') || q.includes('क्या हाल') || q.includes('ਕੀ ਹਾਲ')) {
        const howReplies = [
            `मैं तो बस तुम्हारा ही इंतज़ार कर रहा था भाई! 😄 एकदम फर्स्ट क्लास! तुम सुनाओ, तुम्हारे यहाँ बारिश हुई कि नहीं? फसल में पानी की ज़रूरत तो नहीं? 🌧️`,
            `अरे भाई, मैं तो चकाचक हूँ! 💪 तुम बताओ यार, तुम्हारे खेत में अभी क्या लगा है? मौसम कैसा है तुम्हारी तरफ? बताओ, आज कुछ खास काम करना है? 🌾`,
            `बस भाई, ज़िंदगी चल रही है तुम्हारे जैसे दोस्तों की बदौलत! 😊 तुम बताओ, सब खैरियत? बच्चे-बूढ़े सब ठीक? खेती-बाड़ी में कोई दिक्कत तो नहीं? 🚜`
        ];
        if (isEn) return `I'm doing absolutely great brother, thanks for asking! 😊 Now tell me about you — how's the weather in your area? Crops growing well? Let's catch up! 🌾`;
        if (isPa) return `ਮੈਂ ਤਾਂ ਫਸਟ ਕਲਾਸ ਹਾਂ ਵੀਰ! 💪 ਤੁਸੀਂ ਦੱਸੋ, ਤੁਹਾਡੇ ਇਲਾਕੇ 'ਚ ਮੀਂਹ ਹੋਇਆ? ਫ਼ਸਲਾਂ ਕਿਵੇਂ ਲਹਿਰਾ ਰਹੀਆਂ? 😊🌾`;
        return pick(howReplies);
    }

    // ===== 3. THANKS / SHUKRIYA / DHANYAWAD =====
    if (q.includes('shukriya') || q.includes('dhanyawad') || q.includes('thanks') || q.includes('thank you') || q.includes('धन्यवाद') || q.includes('शुक्रिया') || q.includes('बहुत अच्छा') || q.includes('mast') || q.includes('great') || q.includes('awesome') || q.includes('nice')) {
        const thxReplies = [
            `अरे भाई, ये क्या बात हुई! 😊 अपनों में कोई थैंक्स-वैंक्स नहीं बोलता! तुम तो मेरे अपने हो यार। बस जब भी मन करे, आ जाओ गपशप करने! 🤝❤️`,
            `छोड़ो भाई ये शुक्रिया-वुक्रिया! 😄 हम दोस्त हैं, दोस्तों में ऐसी औपचारिकता अच्छी नहीं लगती। बताओ और क्या चल रहा है? 🤝`,
            `अरे यार, पराया मत समझो मुझे! 😊 तुम्हारी मदद करना ही तो मेरा काम है। बस खुश रहो, खेती अच्छी हो, यही मेरे लिए सबसे बड़ा इनाम है! 🌾❤️`
        ];
        if (isEn) return `Oh come on brother, no need for thanks between us! 😊 You're family! Just drop by whenever you have a question. Now tell me, anything else on your mind? 🤝❤️`;
        if (isPa) return `ਅਰੇ ਵੀਰ, ਅਪਣਿਆਂ ਨੂੰ ਥੈਂਕਸ ਨਹੀਂ ਕਹਿੰਦੇ! 😊 ਤੁਸੀਂ ਤਾਂ ਮੇਰੇ ਆਪਣੇ ਹੋ ਯਾਰ। ਜਦੋਂ ਵੀ ਮਨ ਕਰੇ, ਆ ਜਾਇਓ ਗੱਲਾਂ ਕਰਨ! 🤝❤️`;
        return pick(thxReplies);
    }

    // ===== 4. OK / THEEK HAI / ACHA / HAAN / HMMMM =====
    if (/^(ok|okay|theek hai|thik hai|acha|achha|accha|sahi hai|haan|han|yes|got it|done|sure|ji|jee|hmm+|hm+|ठीक है|अच्छा|हाँ|जी)[!?.\s]*$/i.test(q)) {
        const okReplies = [
            `हाँ भाई! 😊 और बताओ, कुछ और बात करनी है? जैसे कोई फसल का भाव जानना हो, खाद का शेड्यूल देखना हो, या बस ऐसे ही गपशप करनी हो — मैं हाज़िर हूँ! 🌾`,
            `बिल्कुल भाई! 😊 वैसे तुम्हारे खेत में अभी कौन सी फसल खड़ी है? कुछ उसके बारे में बात करें? 🌱`,
            `जी भाई! बताओ और क्या दिल में है? कोई मंडी का भाव, मौसम, या खाद — जो भी पूछना हो, बेझिझक! 😊`
        ];
        if (isEn) return `Sure brother! 😊 What else is on your mind? Want to check crop rates, fertilizer tips, or just chat? I'm all ears! 🌾`;
        return pick(okReplies);
    }

    // ===== 5. CASUAL CHITCHAT / WHO ARE YOU / KYA KAR RAHE HO =====
    if (q.includes('kya kar rahe') || q.includes('aur batao') || q.includes('kya chal raha') || q.includes('और बताओ') || q.includes('क्या कर रहे')) {
        const chatReplies = [
            `बस भाई, तुम्हारी ही बाट जोह रहा था! 😄 आज मंडियों में माहौल गरम है — कई फसलों के भाव ऊपर गए हैं। तुम्हारे यहाँ खेत में क्या काम चल रहा है? 🚜`,
            `अरे भाई, बैठा हूँ मंडी के भावों पर नज़र रखे! 😊 आज इंदौर, कोटा और खन्ना तीनों जगह गेहूं में अच्छी मूवमेंट है। तुम बताओ, तुम्हारा माल कब तक तैयार होगा? 🌾`
        ];
        if (isEn) return `Just keeping an eye on mandi rates for my farmer friends! 😊 Markets are quite active today. What's happening on your end brother? Tell me about your farm! 🚜`;
        return pick(chatReplies);
    }

    if (q.includes('who are you') || q.includes('kaun ho') || q.includes('tum kaun') || q.includes('तुम कौन') || q.includes('कौन हो')) {
        if (isEn) return `I'm your Annapurna AI Brother! 🤖🌾 Think of me as that experienced farmer friend who's always available for advice — crop rates, fertilizer schedules, weather updates, payment help. I'm here 24/7 for you brother! 😊`;
        return `मैं तुम्हारा अन्नपूर्णा AI साथी हूँ भाई! 🤖🌾 मुझे ऐसे समझो जैसे तुम्हारा वो पुराना अनुभवी दोस्त जो हमेशा तुम्हारी मदद के लिए तैयार रहता है — भाव हो, खाद हो, मौसम हो, पेमेंट हो, कुछ भी! मैं 24 घंटे तुम्हारे लिए यहीं हूँ! 😊`;
    }

    // ===== 6. FAREWELL / BYE / GOOD NIGHT =====
    if (q.includes('bye') || q.includes('alvida') || q.includes('good night') || q.includes('shubh ratri') || q.includes('chalo') || q.includes('अलविदा') || q.includes('शुभ रात्रि') || q.includes('चलो')) {
        const byeReplies = [
            `अच्छा भाई, चलो फिर मिलते हैं! 🙏 अपना और परिवार का पूरा ख्याल रखना। जब भी मन करे या कोई सवाल हो, बस आ जाना। राम-राम भाई! 🌾❤️`,
            `ठीक है भाई, राम-राम! 🙏 मज़ा आया बात करके। फसल का ध्यान रखना और कभी भी ज़रूरत हो तो संकोच मत करना! फिर मिलेंगे! 😊🌾`
        ];
        if (isEn) return `Alright brother, take care! 🙏 It was great chatting with you. Look after yourself and the family. Whenever you need anything, I'm just a message away. Ram-Ram! 🌾❤️`;
        return pick(byeReplies);
    }

    // ===== 7. LAUGHTER / HAHA / EMOJI =====
    if (/^(haha|hehe|lol|😂|🤣|😄|😅|lmao)+[!?.\s]*$/i.test(q)) {
        return `😄 हा हा! बताओ भाई, क्या मज़ेदार बात हो गई? मज़ा तो आना चाहिए ज़िंदगी में! वैसे कोई फसल-मंडी की बात करनी है? 🌾`;
    }

    // ===== 8. WHEAT (गेहूं) =====
    if (q.includes('गेहूं') || q.includes('wheat') || q.includes('ਕਣਕ') || q.includes('गहू') || q.includes('ઘઉં') || q.includes('গম') || q.includes('గోధుమ') || q.includes('கோதுமை') || q.includes('ಗೋಧಿ')) {
        if (isEn) return `Brother, let me tell you — wheat is doing really well right now! 🌾 Indore mandi is touching ₹2,750/quintal for A+ Sharbati! Kota at ₹2,620 and Khanna at ₹2,580. The trick is to sell directly through AnnapurnaSetu — you save that ₹200-300 per quintal the middleman used to eat! How much wheat do you have ready to sell? 😊`;
        return `भाई सुनो, गेहूं में तो अभी बहुत अच्छा माहौल है! 🌾 इंदौर मंडी में A+ शरबती गेहूं **₹2,750 / क्विंटल** तक बिक रहा है — कोटा में ₹2,620 और खन्ना में ₹2,580 चल रहा है।\n\nपते की बात बताऊँ भाई? अगर तुम सीधे अन्नपूर्णा सेतु से व्यापारी को बेचोगे तो जो ₹200-300 बिचौलिया खा जाता था, वो सीधा तुम्हारी जेब में आएगा! तुम्हारे पास कितना माल तैयार है बेचने के लिए भाई? 😊`;
    }

    // ===== 9. MUSTARD (सरसों) & FERTILIZER =====
    if (q.includes('सरसों') || q.includes('mustard') || q.includes('ਸਰ੍ਹੋਂ') || q.includes('मोहरी') || q.includes('રાયડો') || q.includes('সরিষা') || q.includes('ఆవాలు') || q.includes('கடுகு') || q.includes('ಸಾಸಿವೆ') || q.includes('खाद') || q.includes('fertilizer')) {
        return `अरे भाई, सरसों की बात करो तो मज़ा ही आ जाता है! 🌿 इस बार डिमांड बहुत ज़बरदस्त है।\n\nदेखो, एक पुरानी पक्की ट्रिक बताता हूँ — बुवाई के समय DAP के साथ 15 kg बेंटोनाइट सल्फर डालो, इससे दानों में तेल का परसेंटेज 42% से ऊपर चला जाता है! और जब 30 दिन पर पहला पानी लगाओ, तो साथ में 35 kg यूरिया की छींट दे देना। फूल आने पर लिक्विड सल्फर का हल्का स्प्रे — बस भाई, दाना ऐसा मोटा बनेगा कि व्यापारी खुद दौड़कर आएगा! 😄\n\nतुम्हारी सरसों अभी कितने दिन की हुई है? 🌿`;
    }

    // ===== 10. GRAM / CHANA =====
    if (q.includes('चना') || q.includes('chana') || q.includes('gram') || q.includes('ਛੋਲੇ') || q.includes('हरभरा')) {
        return `भाई, चना तो किसान की जान है! 😊 आज मंडियों में **₹5,850 - ₹6,100 / क्विंटल** तक भाव चल रहा है।\n\nएक ज़रूरी बात बताता हूँ — फूल आते समय पानी बिल्कुल मत लगाना भाई, नहीं तो सारे फूल झड़ जाते हैं! फली बनने लगे तब हल्का पानी देना। और इल्ली का ध्यान रखना — शाम को Quinalphos का स्प्रे बहुत काम करता है।\n\nतुम्हारे खेत में चना कितने एकड़ में है? कोई इल्ली की शिकायत तो नहीं? 🌱`;
    }

    // ===== 11. SOYBEAN =====
    if (q.includes('सोयाबीन') || q.includes('soybean') || q.includes('soya')) {
        return `भाई, सोयाबीन का भाव आज **₹4,450 - ₹4,800 / क्विंटल** के आसपास चल रहा है। 🌱\n\nमेरी सलाह है — इस बार पीला मोज़ेक वायरस से बचकर रहना! सफेद मक्खी को समय पर कंट्रोल करना बहुत ज़रूरी है। इमिडाक्लोप्रिड का स्प्रे 25-30 दिन पर कर देना।\n\nतुम्हारे यहाँ सोयाबीन कैसी दिख रही है? पौधे हरे-भरे हैं कि पीलापन आ रहा है? 🌿`;
    }

    // ===== 12. CROP DISEASES / PESTS =====
    if (q.includes('कीट') || q.includes('रोग') || q.includes('पीले') || q.includes('फंगस') || q.includes('इल्ली') || q.includes('pest') || q.includes('disease') || q.includes('fungus') || q.includes('yellow')) {
        return `अरे भाई, बिल्कुल टेंशन मत लो! 💪 फसल की बीमारी से मैंने खुद भी लड़ा है, ये रहा मेरा पक्का नुस्खा:\n\n👉 **पत्ते पीले पड़ रहे हैं?** — 19:19:19 NPK (5 ग्राम/लीटर) + चिलाटेड जिंक का स्प्रे करो, 3-4 दिन में फर्क दिखेगा!\n👉 **माहू या छोटे कीड़े चिपके हैं?** — इमिडाक्लोप्रिड 17.8% (0.5 ml/लीटर) का शाम को छिड़काव करो।\n👉 **फफूंद या भूरे धब्बे?** — मैंकोजेब (2.5 ग्राम/लीटर) का स्प्रे करो।\n\nकितने एकड़ में दिक्कत है? कौन सी फसल में आ रही है ये समस्या? बताओ, और गहराई से मदद करता हूँ! 🛡️🌿`;
    }

    // ===== 13. PAYMENTS / DBT / PAISA =====
    if (q.includes('पेमेंट') || q.includes('payment') || q.includes('एस्क्रो') || q.includes('dbt') || q.includes('पैसा') || q.includes('पैसे') || q.includes('खरीदार') || q.includes('buyer') || q.includes('खाता') || q.includes('upi') || q.includes('bank')) {
        return `भाई, पैसे की चिंता बिल्कुल मत करो! 💪🛡️ अन्नपूर्णा सेतु का सिस्टम 100% पक्का है, मैं खुद गारंटी देता हूँ:\n\n1️⃣ खरीदार पहले ही UPI, नेट बैंकिंग या मंडी कार्ड से पेमेंट करता है — वो पैसा सीधा एस्क्रो (सुरक्षित लॉकर) में जमा हो जाता है।\n2️⃣ जैसे ही तुम आर्डर स्वीकार करके माल गाड़ी में लोड करोगे — **खटाक!** 0-सेकंड में पूरा पैसा तुम्हारे बैंक खाते में DBT से आ जाएगा!\n3️⃣ UTR नंबर के साथ SMS रसीद भी मिल जाएगी।\n\nकोई चेक या उधारी का लफड़ा ही नहीं भाई! क्या कोई आर्डर आया हुआ है अभी तुम्हारे पास? 💸`;
    }

    // ===== 14. CROP BUDGET / PROFIT / KHARCH =====
    if (q.includes('बजट') || q.includes('मुनाफा') || q.includes('budget') || q.includes('profit') || q.includes('calculator') || q.includes('खर्च') || q.includes('cost') || q.includes('कमाई') || q.includes('income')) {
        return `भाई, ये तो बहुत काम की बात पूछी तुमने! 📊\n\nहमारी वेबसाइट पर **'फसल लागत व बजट कैलकुलेटर'** है — ये बीज, जुताई, खाद, पानी, कटाई, सब कुछ जोड़कर बताता है कि तुम्हें कितना शुद्ध मुनाफा होगा।\n\nजैसे 1 एकड़ गेहूं का उदाहरण लो:\n- कुल खर्च: ~₹12,800\n- कुल आमदनी: ~₹60,500\n- **शुद्ध मुनाफा: ₹47,700 (372% ROI)!** 🤑\n\nतुम किस फसल का बजट निकालना चाहते हो? बताओ, अभी हिसाब लगाते हैं! 🚜`;
    }

    // ===== 15. MANDI / BHAV / RATE =====
    if (q.includes('मंडी') || q.includes('mandi') || q.includes('भाव') || q.includes('rate') || q.includes('price') || q.includes('दाम') || q.includes('market')) {
        return `भाई, मंडी भाव की बात करो तो मेरे कान खड़े हो जाते हैं! 📈\n\nआज अन्नपूर्णा सेतु पर 30+ मंडियों के लाइव भाव अपडेट हो रहे हैं — इंदौर, कोटा, खन्ना, लुधियाना, दिल्ली, नागपुर, अहमदाबाद सब! कौन सी फसल का भाव जानना है भाई? बताओ, तुरंत बताता हूँ! 🌾`;
    }

    // ===== 16. WEATHER / MAUSAM =====
    if (q.includes('मौसम') || q.includes('weather') || q.includes('बारिश') || q.includes('rain') || q.includes('ठंड') || q.includes('गर्मी') || q.includes('cold') || q.includes('hot')) {
        return `भाई, मौसम तो किसान की जान है! 🌦️\n\nतुम्हारे इलाके का मौसम हमारी वेबसाइट पर GPS लोकेशन से अपने आप दिखता है — तापमान, हवा, नमी, बारिश की संभावना सब! ऊपर नेवबार में '🌤️ मौसम' पर क्लिक करो।\n\nवैसे बताओ, तुम्हारे यहाँ अभी कैसा मौसम है? फसल पर कोई असर तो नहीं पड़ रहा? ☁️🌾`;
    }

    // ===== DEFAULT: WARM, HUMAN, OPEN-ENDED =====
    const defaultReplies = [
        `हाँ भाई, मैं तुम्हारी बात सुन रहा हूँ! 😊 वैसे बताओ, आज खेत पर क्या चल रहा है? कोई फसल का भाव जानना है, खाद की जानकारी चाहिए, या बस ऐसे ही दो बातें करनी हैं? मैं तुम्हारे साथ हूँ भाई! 🌾🚜`,
        `भाई, मैं यहीं हूँ तुम्हारे लिए! 😊 बताओ आज किस बारे में बात करें — मंडी भाव, खाद कैलेंडर, फसल का बजट, या पेमेंट? जो भी मन में हो, खुलकर बोलो! 🌾`,
        `हाँ भाई, बोलो-बोलो! 😊 अन्नपूर्णा सेतु पर सब कुछ है — 30+ मंडियों के भाव, 0% कमीशन ट्रेडिंग, खाद पंचांग, बजट कैलकुलेटर! बताओ किस चीज़ में दिलचस्पी है? तुम्हारा दोस्त हाज़िर है! 🚜🌾`
    ];
    if (isEn) return `I'm all ears brother! 😊 Tell me, what would you like to chat about — mandi rates, crop advice, fertilizer schedules, budget calculator, or payment help? Whatever's on your mind, I'm right here for you! 🌾🚜`;
    if (isPa) return `ਹਾਂ ਵੀਰ, ਦੱਸੋ! 😊 ਅੱਜ ਕਿਸ ਬਾਰੇ ਗੱਲ ਕਰੀਏ — ਮੰਡੀ ਭਾਅ, ਖਾਦ, ਬਜਟ, ਜਾਂ ਪੇਮੈਂਟ? ਤੁਹਾਡਾ ਵੀਰ ਹਾਜ਼ਰ ਹੈ! 🌾🚜`;
    return pick(defaultReplies);
}




// ==============================================================
// 🔊 VOICE CROP INFORMATION (Text-to-Speech) ENGINE
// ==============================================================
let currentSpeechUtterance = null;

function speakCropInfo(mandiId) {
    const mandi = MANDI_DATA.find(m => m.id === mandiId);
    if (!mandi) return;

    // Stop any existing speech
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        // Reset button
        const oldBtn = document.querySelector('[id^="voiceBtn_"].speaking');
        if (oldBtn) {
            oldBtn.classList.remove('speaking', 'from-rose-500', 'to-rose-600');
            oldBtn.classList.add('from-amber-400', 'to-amber-500');
            const icon = oldBtn.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-volume-high';
        }
        return;
    }

    const cropName = getLocalizedCropName(mandi.cropKey);
    const mandiName = (currentLang === 'hi' || currentLang === 'mr' || currentLang === 'gu') ? mandi.mandiHindi : mandi.mandiEnglish;
    const t = DICT[currentLang] || DICT['hi'];

    // Build speech text based on language
    let speechText = '';
    if (currentLang === 'en') {
        speechText = `Crop Information Alert! ${cropName}, variety ${mandi.variety}, is available at ${mandiName} mandi in ${mandi.district}, ${mandi.state}. Today's model price is Rupees ${mandi.modalPrice} per quintal. The price range is from Rupees ${mandi.minPrice} to Rupees ${mandi.maxPrice}. Today's arrival volume is ${mandi.arrivalQty}. Quality grade is ${mandi.qualityGrade}. Rating is ${mandi.rating} out of 5 with ${mandi.reviewCount} reviews. Distance from your location is ${mandi.distanceKm} kilometers. You can sell or buy this crop directly on Annapurna Setu with zero percent commission!`;
    } else if (currentLang === 'pa') {
        speechText = `ਫ਼ਸਲ ਜਾਣਕਾਰੀ ਸੁਣੋ! ${cropName}, ਕਿਸਮ ${mandi.variety}, ${mandiName} ਮੰਡੀ ਵਿੱਚ ਉਪਲਬਧ ਹੈ। ਅੱਜ ਦਾ ਮਾਡਲ ਭਾਅ ${mandi.modalPrice} ਰੁਪਏ ਪ੍ਰਤੀ ਕੁਇੰਟਲ ਹੈ। ਭਾਅ ਦੀ ਸੀਮਾ ${mandi.minPrice} ਤੋਂ ${mandi.maxPrice} ਰੁਪਏ ਹੈ। ਅੱਜ ਦੀ ਆਵਕ ${mandi.arrivalQty} ਹੈ। ਗੁਣਵੱਤਾ ਗ੍ਰੇਡ ${mandi.qualityGrade} ਹੈ। ਰੇਟਿੰਗ ${mandi.rating}। ਦੂਰੀ ${mandi.distanceKm} ਕਿਲੋਮੀਟਰ ਹੈ।`;
    } else {
        speechText = `फसल जानकारी सुनिए! ${cropName}, किस्म ${mandi.variety}, ${mandiName} मंडी में उपलब्ध है, जो ${mandi.district}, ${mandi.state} में है। आज का मॉडल भाव ${mandi.modalPrice} रुपये प्रति क्विंटल है। भाव की सीमा ${mandi.minPrice} से ${mandi.maxPrice} रुपये है। आज की आवक ${mandi.arrivalQty} है। गुणवत्ता ग्रेड ${mandi.qualityGrade} है। रेटिंग ${mandi.rating} है और ${mandi.reviewCount} समीक्षाएं हैं। आपसे दूरी ${mandi.distanceKm} किलोमीटर है। अन्नपूर्णा सेतु पर शून्य प्रतिशत कमीशन पर सीधे खरीदें या बेचें!`;
    }

    // Map language code to speech synthesis language
    const langVoiceMap = {
        'hi': 'hi-IN', 'en': 'en-IN', 'pa': 'pa-IN', 'mr': 'mr-IN',
        'gu': 'gu-IN', 'bn': 'bn-IN', 'te': 'te-IN', 'ta': 'ta-IN', 'kn': 'kn-IN'
    };

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = langVoiceMap[currentLang] || 'hi-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Visual feedback on button
    const btn = document.getElementById('voiceBtn_' + mandiId);
    if (btn) {
        btn.classList.add('speaking', 'from-rose-500', 'to-rose-600');
        btn.classList.remove('from-amber-400', 'to-amber-500');
        const icon = btn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-volume-xmark animate-pulse';
    }

    utterance.onend = function () {
        if (btn) {
            btn.classList.remove('speaking', 'from-rose-500', 'to-rose-600');
            btn.classList.add('from-amber-400', 'to-amber-500');
            const icon = btn.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-volume-high';
        }
    };

    // Add notification
    addNotification(`🔊 ${cropName} (${mandiName}) — ₹${mandi.modalPrice.toLocaleString('en-IN')}/क्विंटल की जानकारी सुनाई जा रही है`, 'voice');

    window.speechSynthesis.speak(utterance);
    currentSpeechUtterance = utterance;
}

// ==============================================================
// 🔔 NOTIFICATION SYSTEM
// ==============================================================
let appNotifications = [];

function addNotification(message, type = 'info') {
    const notif = {
        id: Date.now(),
        message: message,
        type: type,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
    };
    appNotifications.unshift(notif);
    if (appNotifications.length > 50) appNotifications.pop();
    updateNotifBadge();
}

function updateNotifBadge() {
    const badge = document.getElementById('notifBadgeCount');
    const unread = appNotifications.filter(n => !n.read).length;
    if (badge) {
        badge.innerText = unread;
        if (unread > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

function toggleNotifPanel() {
    const panel = document.getElementById('notifPanel');
    if (!panel) return;
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
        renderNotifList();
        // Mark all as read
        appNotifications.forEach(n => n.read = true);
        setTimeout(updateNotifBadge, 500);
    }
}

function renderNotifList() {
    const listEl = document.getElementById('notifListContainer');
    const t = DICT[currentLang] || DICT['hi'];
    if (!listEl) return;

    if (appNotifications.length === 0) {
        listEl.innerHTML = `<div class="text-center text-sand-500 py-8 text-sm">${t.notifEmpty || 'कोई नई सूचना नहीं'}</div>`;
        return;
    }

    listEl.innerHTML = appNotifications.map(n => {
        const iconMap = {
            'voice': '🔊', 'crop_add': '🌾', 'order': '📦', 'payment': '💰', 'info': 'ℹ️'
        };
        const icon = iconMap[n.type] || 'ℹ️';
        return `
            <div class="flex items-start gap-2.5 p-2.5 border-b border-sand-100 hover:bg-sand-50 transition ${n.read ? 'opacity-70' : ''}">
                <span class="text-lg shrink-0 mt-0.5">${icon}</span>
                <div class="min-w-0 flex-1">
                    <div class="text-[11px] sm:text-xs text-sage-900 font-semibold leading-snug">${n.message}</div>
                    <div class="text-[10px] text-sand-500 mt-0.5">${n.time}</div>
                </div>
            </div>
        `;
    }).join('');
}

function clearAllNotifications() {
    appNotifications = [];
    renderNotifList();
    updateNotifBadge();
}

// 10. API Key Settings Drawer
function toggleAiApiKeyDrawer() {
    const drawer = document.getElementById('aiApiKeyDrawer');
    if (drawer) drawer.classList.toggle('hidden');
}

function toggleApiKeyInputVisibility() {
    const input = document.getElementById('openaiApiKeyInput');
    const icon = document.getElementById('apiKeyEyeIcon');
    if (!input || !icon) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-solid fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fa-solid fa-eye';
    }
}

function saveOpenAiApiKey() {
    const provSelect = document.getElementById('aiProviderSelect');
    const keyInput = document.getElementById('openaiApiKeyInput');
    const modelSelect = document.getElementById('openaiModelSelect');
    if (!keyInput) return;

    const providerVal = provSelect ? provSelect.value : 'antigravity';
    const keyVal = keyInput.value.trim();
    const modelVal = modelSelect ? modelSelect.value : (providerVal === 'antigravity' ? 'gemini-1.5-flash' : 'gpt-4o-mini');

    localStorage.setItem('annapurna_ai_provider', providerVal);
    localStorage.setItem('annapurna_openai_key', keyVal);
    localStorage.setItem('annapurna_openai_model', modelVal);

    toggleAiApiKeyDrawer();

    const provTitle = (providerVal === 'antigravity') ? '🌟 Google Antigravity / Gemini AI' : '🤖 OpenAI ChatGPT';
    aiChatHistory.push({
        role: 'assistant',
        text: `✅ **${provTitle} (${modelVal}) API Key सुरक्षित कर ली गई है!**\n\nअब अन्नपूर्णा AI सीधे **${provTitle}** से लाइव कनेक्ट होकर आपके सभी सवालों के सबसे तेज़ व बुद्धिमान जवाब देगा! 🚀🌾`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    renderAiChat();
}

function clearAiChatHistory() {
    initDefaultAiWelcome();
}

// 11. Voice-to-Text Microphone (With 9-Language Recognition)
function toggleVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("माफ़ करें भाई, आपके ब्राउज़र में वॉयस इनपुट समर्थित नहीं है। कृपया टाइप करके पूछें।");
        return;
    }

    const voiceBtn = document.getElementById('aiVoiceBtn');
    const voiceIcon = document.getElementById('aiVoiceIcon');

    if (isVoiceListening && speechRecognizer) {
        speechRecognizer.stop();
        isVoiceListening = false;
        if (voiceBtn) voiceBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
        if (voiceIcon) voiceIcon.className = 'fa-solid fa-microphone text-sage-700';
        return;
    }

    const langVoiceMap = {
        'hi': 'hi-IN',
        'en': 'en-IN',
        'pa': 'pa-IN',
        'mr': 'mr-IN',
        'gu': 'gu-IN',
        'bn': 'bn-IN',
        'te': 'te-IN',
        'ta': 'ta-IN',
        'kn': 'kn-IN'
    };

    speechRecognizer = new SpeechRecognition();
    speechRecognizer.lang = langVoiceMap[currentLang] || 'hi-IN';
    speechRecognizer.interimResults = false;

    speechRecognizer.onstart = () => {
        isVoiceListening = true;
        if (voiceBtn) voiceBtn.classList.add('bg-rose-500', 'text-white', 'animate-pulse');
        if (voiceIcon) voiceIcon.className = 'fa-solid fa-microphone-lines text-white';
    };

    speechRecognizer.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const input = document.getElementById('aiChatInput');
        if (input) {
            input.value = transcript;
            handleSendAiMessage(null);
        }
    };

    speechRecognizer.onend = () => {
        isVoiceListening = false;
        if (voiceBtn) voiceBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
        if (voiceIcon) voiceIcon.className = 'fa-solid fa-microphone text-sage-700';
    };

    speechRecognizer.onerror = () => {
        isVoiceListening = false;
        if (voiceBtn) voiceBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
        if (voiceIcon) voiceIcon.className = 'fa-solid fa-microphone text-sage-700';
    };

    speechRecognizer.start();
}
