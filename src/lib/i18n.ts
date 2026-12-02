import type { Lang } from "./site";

/**
 * Complete site copy in English, Telugu and Hindi.
 * Every UI string lives here so no page is left partially translated.
 */

export const dict = {
  nav: {
    home: { en: "Home", te: "హోమ్", hi: "होम" },
    about: { en: "About Us", te: "మా గురించి", hi: "हमारे बारे में" },
    services: { en: "Our Services", te: "మా సేవలు", hi: "हमारी सेवाएँ" },
    wedding: { en: "Wedding Catering", te: "వివాహ కేటరింగ్", hi: "विवाह कैटरिंग" },
    corporate: { en: "Corporate Catering", te: "కార్పొరేట్ కేటరింగ్", hi: "कॉर्पोरेट कैटरिंग" },
    birthday: { en: "Birthday Catering", te: "పుట్టినరోజు కేటరింగ్", hi: "जन्मदिन कैटरिंग" },
    traditional: { en: "Traditional Functions", te: "సాంప్రదాయ వేడుకలు", hi: "पारंपरिक समारोह" },
    outdoor: { en: "Outdoor Catering", te: "అవుట్‌డోర్ కేటరింగ్", hi: "आउटडोर कैटरिंग" },
    menu: { en: "Menu", te: "మెనూ", hi: "मेनू" },
    packages: { en: "Packages", te: "ప్యాకేజీలు", hi: "पैकेज" },
    gallery: { en: "Food Gallery", te: "ఫుడ్ గ్యాలరీ", hi: "फ़ूड गैलरी" },
    specialities: { en: "Specialities", te: "ప్రత్యేకతలు", hi: "विशेषताएँ" },
    customMenu: { en: "Custom Menu", te: "కస్టమ్ మెనూ", hi: "कस्टम मेनू" },
    book: { en: "Book Catering", te: "కేటరింగ్ బుక్ చేయండి", hi: "कैटरिंग बुक करें" },
    reviews: { en: "Customer Reviews", te: "కస్టమర్ సమీక్షలు", hi: "ग्राहक समीक्षाएँ" },
    contact: { en: "Contact Us", te: "మమ్మల్ని సంప్రదించండి", hi: "संपर्क करें" },
  },
  common: {
    exploreMenu: { en: "Explore Menu", te: "మెనూ చూడండి", hi: "मेनू देखें" },
    planEvent: { en: "Plan Your Event", te: "మీ ఈవెంట్ ప్లాన్ చేయండి", hi: "अपना इवेंट प्लान करें" },
    bookNow: { en: "Book Now", te: "ఇప్పుడే బుక్ చేయండి", hi: "अभी बुक करें" },
    enquire: { en: "Send Enquiry", te: "విచారణ పంపండి", hi: "पूछताछ भेजें" },
    callUs: { en: "Call Us", te: "మాకు కాల్ చేయండి", hi: "हमें कॉल करें" },
    whatsapp: { en: "WhatsApp Us", te: "వాట్సాప్ చేయండి", hi: "व्हाट्सऐप करें" },
    viewAll: { en: "View All", te: "అన్నీ చూడండి", hi: "सभी देखें" },
    learnMore: { en: "Learn More", te: "మరింత తెలుసుకోండి", hi: "और जानें" },
    priceOnRequest: { en: "Price on request", te: "ధర అడిగి తెలుసుకోండి", hi: "कीमत पूछें" },
    perPlate: { en: "per plate", te: "ప్లేట్‌కు", hi: "प्रति प्लेट" },
    minGuests: { en: "Minimum guests", te: "కనీస అతిథులు", hi: "न्यूनतम अतिथि" },
    veg: { en: "Vegetarian", te: "శాకాహారం", hi: "शाकाहारी" },
    nonVeg: { en: "Non-Vegetarian", te: "మాంసాహారం", hi: "माँसाहारी" },
    both: { en: "Veg & Non-Veg", te: "శాకాహారం & మాంసాహారం", hi: "शाकाहारी और माँसाहारी" },
    representative: {
      en: "Representative image",
      te: "ప్రాతినిధ్య చిత్రం",
      hi: "प्रतिनिधि छवि",
    },
    loading: { en: "Loading…", te: "లోడ్ అవుతోంది…", hi: "लोड हो रहा है…" },
    skipIntro: { en: "Skip Intro", te: "ఇంట్రో దాటవేయండి", hi: "इंट्रो छोड़ें" },
    next: { en: "Next", te: "తదుపరి", hi: "आगे" },
    back: { en: "Back", te: "వెనుకకు", hi: "पीछे" },
    submit: { en: "Submit", te: "సమర్పించండి", hi: "जमा करें" },
    step: { en: "Step", te: "దశ", hi: "चरण" },
    of: { en: "of", te: "/", hi: "में से" },
    language: { en: "Language", te: "భాష", hi: "भाषा" },
  },
  intro: {
    line1: {
      en: "From the heart of Hyderabad",
      te: "హైదరాబాద్ గుండెల నుండి",
      hi: "हैदराबाद के दिल से",
    },
    line2: {
      en: "A tradition of taste, served on a banana leaf",
      te: "అరటి ఆకుపై అందించే రుచుల సంప్రదాయం",
      hi: "केले के पत्ते पर परोसी स्वाद की परंपरा",
    },
    welcome: { en: "Welcome to", te: "స్వాగతం", hi: "स्वागत है" },
  },
  hero: {
    eyebrow: { en: "Nandihills · Kothapet · Hyderabad", te: "నందిహిల్స్ · కోతపేట్ · హైదరాబాద్", hi: "नंदीहिल्स · कोठापेट · हैदराबाद" },
    headline: {
      en: "Where Tradition Meets the Art of Hospitality.",
      te: "సంప్రదాయం ఆతిథ్య కళను కలిసే చోటు.",
      hi: "जहाँ परंपरा आतिथ्य की कला से मिलती है।",
    },
    sub: {
      en: "Weddings, corporate gatherings, birthdays and traditional functions — authentic South Indian catering, served with devotion.",
      te: "వివాహాలు, కార్పొరేట్ కార్యక్రమాలు, పుట్టినరోజులు మరియు సాంప్రదాయ వేడుకలు — భక్తితో అందించే అసలు దక్షిణ భారత కేటరింగ్.",
      hi: "विवाह, कॉर्पोरेट आयोजन, जन्मदिन और पारंपरिक समारोह — प्रामाणिक दक्षिण भारतीय कैटरिंग, श्रद्धा के साथ।",
    },
  },
  home: {
    storyEyebrow: { en: "Our Story", te: "మా కథ", hi: "हमारी कहानी" },
    storyTitle: {
      en: "Hospitality, the way our grandmothers taught us",
      te: "మా పిల్లలకు మా అమ్మమ్మలు నేర్పిన ఆతిథ్యం",
      hi: "आतिथ्य, जैसा हमारी दादी-नानी ने सिखाया",
    },
    storyBody1: {
      en: "Sri Chakra Caterers began in the kitchens of Kothapet with a simple belief — every guest is family. From intimate home ceremonies to grand wedding halls, we carry the flavours of Telugu tradition to your table.",
      te: "శ్రీ చక్ర కేటరర్స్ కోతపేట్ వంటగదుల్లో ఒక సరళమైన నమ్మకంతో ప్రారంభమైంది — ప్రతి అతిథి మన కుటుంబమే. చిన్న ఇంటి వేడుకల నుండి ఘనమైన కల్యాణ మండపాల వరకు, తెలుగు సంప్రదాయ రుచులను మీ బల్లెం వరకు తెస్తాము.",
      hi: "श्री चक्र कैटरर्स की शुरुआत कोठापेट की रसोई से एक सरल आस्था के साथ हुई — हर मेहमान परिवार है। छोटे घरेलू समारोहों से लेकर भव्य विवाह हॉल तक, हम तेलुगु परंपरा के स्वाद आपकी थाली तक पहुँचाते हैं।",
    },
    storyBody2: {
      en: "Fresh produce every morning, hand-ground spices, and cooks who treat every meal like a prasadam — that is our promise on every plate.",
      te: "ప్రతి ఉదయం తాజా కూరగాయలు, చేతితో రుబ్బిన మసాలాలు, ప్రతి భోజనాన్ని ప్రసాదంలా భావించే వంటకాలు — ప్రతి ప్లేట్‌లో ఇదే మా హామీ.",
      hi: "हर सुबह ताज़ी सब्ज़ियाँ, हाथ से पिसे मसाले, और हर भोजन को प्रसाद समझने वाले रसोइए — हर प्लेट में यही हमारा वादा है।",
    },
    categoriesEyebrow: { en: "Taste the Variety", te: "వైవిధ్యాన్ని ఆస్వాదించండి", hi: "विविधता का स्वाद लें" },
    categoriesTitle: { en: "Food Categories", te: "ఆహార వర్గాలు", hi: "भोजन श्रेणियाँ" },
    servicesEyebrow: { en: "What We Do", te: "మేము ఏమి చేస్తాము", hi: "हम क्या करते हैं" },
    servicesTitle: { en: "Catering Services", te: "కేటరింగ్ సేవలు", hi: "कैटरिंग सेवाएँ" },
    promiseEyebrow: { en: "Our Promise", te: "మా హామీ", hi: "हमारा वादा" },
    promiseTitle: { en: "Quality in Every Grain", te: "ప్రతి బియ్యంలో నాణ్యత", hi: "हर दाने में गुणवत्ता" },
    promiseItems: [
      {
        title: { en: "Fresh, every single day", te: "ప్రతిరోజూ తాజాగా", hi: "हर दिन ताज़ा" },
        body: {
          en: "Vegetables and produce sourced the same morning; nothing stale ever enters our kitchen.",
          te: "అదే ఉదయం కొనుగోలు చేసిన కూరగాయలు; పాడైనవి మా వంటగదిలోకి రావు.",
          hi: "उसी सुबह खरीदी गई सब्ज़ियाँ; बासी कुछ भी हमारी रसोई में नहीं आता।",
        },
      },
      {
        title: { en: "Hygiene you can see", te: "కనిపించే పరిశుభ్రత", hi: "दिखने वाली स्वच्छता" },
        body: {
          en: "Gloved, capped serving staff, covered vessels and clean serving lines at every event.",
          te: "గ్లోవ్స్, క్యాప్ ధరించిన సర్వింగ్ సిబ్బంది, కప్పిన పాత్రలు, ప్రతి ఈవెంట్‌లో శుభ్రమైన సర్వింగ్.",
          hi: "दस्ताने व टोपी पहने स्टाफ़, ढके बर्तन और हर आयोजन में साफ़ सर्विंग लाइन।",
        },
      },
      {
        title: { en: "On time, every time", te: "ప్రతిసారీ సమయానికి", hi: "हर बार समय पर" },
        body: {
          en: "Buffet ready before the first guest arrives — our teams plan to the minute.",
          te: "మొదటి అతిథి రాకముందే బుఫే సిద్ధం — మా బృందాలు నిమిషానికి ప్రణాళిక వేస్తాయి.",
          hi: "पहले मेहमान के आने से पहले बुफे तैयार — हमारी टीम मिनट-दर-मिनट योजना बनाती है।",
        },
      },
      {
        title: { en: "Tradition on the leaf", te: "ఆకుపై సంప్రదాయం", hi: "पत्ते पर परंपरा" },
        body: {
          en: "Authentic banana-leaf service and sadya-style spreads for auspicious occasions.",
          te: "శుభ సందర్భాలకు అసలు అరటి ఆకు విందు మరియు సద్య శైలి విందులు.",
          hi: "शुभ अवसरों के लिए प्रामाणिक केले-पत्ते की सेवा और सद्य-शैली के भोज।",
        },
      },
    ],
    signatureEyebrow: { en: "Chef's Pride", te: "చెఫ్ గర్వం", hi: "शेफ़ का गर्व" },
    signatureTitle: { en: "Signature Dishes", te: "సిగ్నేచర్ వంటకాలు", hi: "सिग्नेचर व्यंजन" },
    packagesEyebrow: { en: "Celebration Menus", te: "వేడుక మెనూలు", hi: "उत्सव मेनू" },
    packagesTitle: { en: "Catering Packages", te: "కేటరింగ్ ప్యాకేజీలు", hi: "कैटरिंग पैकेज" },
    packagesSub: {
      en: "Thoughtfully composed menus for every scale of celebration. Final pricing is confirmed with you before anything is published or booked.",
      te: "ప్రతి స్థాయి వేడుకకు అలోచనతో రూపొందించిన మెనూలు. ఏదీ ప్రచురించడానికి లేదా బుక్ చేయడానికి ముందు తుది ధర మీతో నిర్ధారించబడుతుంది.",
      hi: "हर स्तर के उत्सव के लिए सोचे-समझे मेनू। कुछ भी प्रकाशित या बुक करने से पहले अंतिम मूल्य आपके साथ तय किया जाता है।",
    },
    galleryEyebrow: { en: "From Our Kitchen", te: "మా వంటగది నుండి", hi: "हमारी रसोई से" },
    galleryTitle: { en: "Food Gallery", te: "ఫుడ్ గ్యాలరీ", hi: "फ़ूड गैलरी" },
    reviewsEyebrow: { en: "Kind Words", te: "ప్రశంసలు", hi: "सराहना" },
    reviewsTitle: { en: "What Our Guests Say", te: "మా అతిథులు ఏమంటారు", hi: "हमारे मेहमान क्या कहते हैं" },
    bookingEyebrow: { en: "Begin Your Celebration", te: "మీ వేడుక ప్రారంభించండి", hi: "अपना उत्सव शुरू करें" },
    bookingTitle: {
      en: "Tell us about your event",
      te: "మీ ఈవెంట్ గురించి మాకు చెప్పండి",
      hi: "हमें अपने इवेंट के बारे में बताएं",
    },
    bookingSub: {
      en: "Share a few details and our team will call you back with a tailored menu and quotation. An enquiry is not a confirmed booking — we confirm every event personally.",
      te: "కొన్ని వివరాలు పంచుకోండి, మా బృందం అనుకూల మెనూ మరియు కోటేషన్‌తో మీకు తిరిగి కాల్ చేస్తుంది. విచారణ అనేది నిర్ధారిత బుకింగ్ కాదు — ప్రతి ఈవెంట్‌ను మేము వ్యక్తిగతంగా నిర్ధారిస్తాము.",
      hi: "कुछ विवरण साझा करें और हमारी टीम अनुकूल मेनू और कोटेशन के साथ आपको वापस कॉल करेगी। पूछताछ का मतलब पुष्ट बुकिंग नहीं है — हम हर इवेंट की व्यक्तिगत रूप से पुष्टि करते हैं।",
    },
  },
  services: {
    wedding: {
      title: { en: "Wedding Catering", te: "వివాహ కేటరింగ్", hi: "विवाह कैटरिंग" },
      body: {
        en: "From pellikuthuru to the grand reception — multi-day wedding feasts with banana-leaf service, live counters and traditional sweet counters.",
        te: "పెళ్లికూతురు నుండి ఘనమైన రిసెప్షన్ వరకు — అరటి ఆకు విందు, లైవ్ కౌంటర్లు, సాంప్రదాయ స్వీట్ కౌంటర్లతో బహుళ-రోజుల వివాహ విందులు.",
        hi: "पेल्लिकूतुरू से भव्य रिसेप्शन तक — केले-पत्ते की सेवा, लाइव काउंटर और पारंपरिक मिठाई काउंटर के साथ बहु-दिवसीय विवाह भोज।",
      },
    },
    corporate: {
      title: { en: "Corporate Catering", te: "కార్పొరేట్ కేటరింగ్", hi: "कॉर्पोरेट कैटरिंग" },
      body: {
        en: "Boardroom lunches, conferences and annual days — punctual, professional service with boxed meals or full buffets.",
        te: "బోర్డ్‌రూమ్ లంచ్‌లు, కాన్ఫరెన్స్‌లు, వార్షికోత్సవాలు — బాక్స్డ్ భోజనం లేదా పూర్తి బుఫేతో సమయపాలన, వృత్తిపరమైన సేవ.",
        hi: "बोर्डरूम लंच, कॉन्फ्रेंस और वार्षिकोत्सव — बॉक्स्ड भोजन या पूर्ण बुफे के साथ समयनिष्ठ, पेशेवर सेवा।",
      },
    },
    birthday: {
      title: { en: "Birthday Catering", te: "పుట్టినరోజు కేటరింగ్", hi: "जन्मदिन कैटरिंग" },
      body: {
        en: "First birthdays to milestone celebrations — kid-friendly counters, chaat stalls and festive spreads that delight every age.",
        te: "మొదటి పుట్టినరోజుల నుండి మైలురాళ్ల వేడుకల వరకు — పిల్లలకు ఇష్టమైన కౌంటర్లు, చాట్ స్టాల్‌లు, ప్రతి వయసుకు నచ్చే విందులు.",
        hi: "पहले जन्मदिन से विशेष उत्सवों तक — बच्चों के पसंदीदा काउंटर, चाट स्टॉल और हर उम्र के लिए उत्सव भोज।",
      },
    },
    traditional: {
      title: { en: "Traditional Functions", te: "సాంప్రదాయ వేడుకలు", hi: "पारंपरिक समारोह" },
      body: {
        en: "Seemantham, upanayanam, gruhapravesham and festivals — vedic-menu cooking with the discipline your rituals deserve.",
        te: "సీమంతం, ఉపనయనం, గృహప్రవేశం, పండుగలు — మీ ఆచారాలకు తగిన క్రమశిక్షణతో సాంప్రదాయ వంటకాలు.",
        hi: "सीमंत, उपनयन, गृहप्रवेश और त्योहार — आपकी रस्मों के अनुरूप अनुशासन के साथ पारंपरिक भोजन।",
      },
    },
    outdoor: {
      title: { en: "Outdoor Catering", te: "అవుట్‌డోర్ కేటరింగ్", hi: "आउटडोर कैटरिंग" },
      body: {
        en: "Farmhouse gatherings, garden parties and open-ground events — we bring the full kitchen to your venue, anywhere in Hyderabad.",
        te: "ఫార్మ్‌హౌస్ కార్యక్రమాలు, గార్డెన్ పార్టీలు, బహిరంగ ప్రాంగణ ఈవెంట్‌లు — హైదరాబాద్‌లో ఎక్కడైనా మీ వేదికకు పూర్తి వంటగదిని తెస్తాము.",
        hi: "फ़ार्महाउस समारोह, गार्डन पार्टी और खुले मैदान के आयोजन — हैदराबाद में कहीं भी हम पूरी रसोई आपके स्थल पर लाते हैं।",
      },
    },
  },
  menuPage: {
    eyebrow: { en: "Our Menu", te: "మా మెనూ", hi: "हमारा मेनू" },
    title: { en: "A Feast for Every Occasion", te: "ప్రతి సందర్భానికి విందు", hi: "हर अवसर के लिए भोज" },
    sub: {
      en: "Explore our full catalogue. Prices are finalised with you at the time of booking — nothing here is a confirmed rate until we speak.",
      te: "మా పూర్తి జాబితాను చూడండి. బుకింగ్ సమయంలో ధరలు మీతో ఖరారు చేయబడతాయి — మనం మాట్లాడే వరకు ఇక్కడిది నిర్ధారిత రేటు కాదు.",
      hi: "हमारी पूरी सूची देखें। बुकिंग के समय कीमतें आपके साथ तय की जाती हैं — जब तक हम बात न करें, यहाँ कोई दर अंतिम नहीं है।",
    },
    all: { en: "All", te: "అన్నీ", hi: "सभी" },
    searchPlaceholder: { en: "Search dishes…", te: "వంటకాలు వెతకండి…", hi: "व्यंजन खोजें…" },
    empty: { en: "No dishes found.", te: "వంటకాలు కనుగొనబడలేదు.", hi: "कोई व्यंजन नहीं मिला।" },
    priceNote: {
      en: "Dish prices shown (if any) are indicative and confirmed at booking.",
      te: "చూపిన ధరలు (ఉంటే) సూచనప్రాయం; బుకింగ్‌లో ఖరారు అవుతాయి.",
      hi: "दर्शाई गई कीमतें (यदि कोई हों) सांकेतिक हैं और बुकिंग पर तय होती हैं।",
    },
  },
  packagesPage: {
    eyebrow: { en: "Packages", te: "ప్యాకేజీలు", hi: "पैकेज" },
    title: { en: "Choose Your Celebration Style", te: "మీ వేడుక శైలిని ఎంచుకోండి", hi: "अपनी उत्सव शैली चुनें" },
    sub: {
      en: "Every package is fully customisable. Prices are confirmed personally before booking — send an enquiry for a tailored quotation.",
      te: "ప్రతి ప్యాకేజీ పూర్తిగా అనుకూలీకరించదగినది. బుకింగ్ ముందు ధరలు వ్యక్తిగతంగా ఖరారు అవుతాయి — అనుకూల కోటేషన్ కోసం విచారణ పంపండి.",
      hi: "हर पैकेज पूरी तरह अनुकूलन योग्य है। बुकिंग से पहले कीमतें व्यक्तिगत रूप से तय होती हैं — अनुकूल कोटेशन के लिए पूछताछ भेजें।",
    },
    includes: { en: "Includes", te: "ఇందులో ఉన్నవి", hi: "शामिल है" },
    liveCounters: { en: "Live counters", te: "లైవ్ కౌంటర్లు", hi: "लाइव काउंटर" },
    customisable: { en: "Fully customisable", te: "పూర్తి అనుకూలం", hi: "पूरी तरह अनुकूलन योग्य" },
    enquirePackage: { en: "Enquire About This Package", te: "ఈ ప్యాకేజీ గురించి అడగండి", hi: "इस पैकेज के बारे में पूछें" },
  },
  booking: {
    title: { en: "Book Your Catering", te: "మీ కేటరింగ్ బుక్ చేయండి", hi: "अपनी कैटरिंग बुक करें" },
    sub: {
      en: "Eight quick steps. Our team reviews every enquiry and confirms personally — submitting this form does not confirm a booking.",
      te: "ఎనిమిది త్వరిత దశలు. మా బృందం ప్రతి విచారణను సమీక్షించి వ్యక్తిగతంగా నిర్ధారిస్తుంది — ఈ ఫారమ్ సమర్పించడం బుకింగ్ నిర్ధారణ కాదు.",
      hi: "आठ आसान चरण। हमारी टीम हर पूछताछ की समीक्षा कर व्यक्तिगत रूप से पुष्टि करती है — यह फ़ॉर्म जमा करना बुकिंग की पुष्टि नहीं है।",
    },
    steps: [
      { en: "Event Type", te: "ఈవెంట్ రకం", hi: "इवेंट प्रकार" },
      { en: "Food Preference", te: "ఆహార ఎంపిక", hi: "भोजन पसंद" },
      { en: "Package", te: "ప్యాకేజీ", hi: "पैकेज" },
      { en: "Event Date", te: "ఈవెంట్ తేదీ", hi: "इवेंट तिथि" },
      { en: "Guests", te: "అతిథులు", hi: "अतिथि" },
      { en: "Venue", te: "వేదిక", hi: "स्थल" },
      { en: "Your Details", te: "మీ వివరాలు", hi: "आपका विवरण" },
      { en: "Review", te: "సమీక్ష", hi: "समीक्षा" },
    ],
    eventTypes: {
      wedding: { en: "Wedding", te: "వివాహం", hi: "विवाह" },
      corporate: { en: "Corporate Event", te: "కార్పొరేట్ ఈవెంట్", hi: "कॉर्पोरेट इवेंट" },
      birthday: { en: "Birthday", te: "పుట్టినరోజు", hi: "जन्मदिन" },
      traditional: { en: "Traditional Function", te: "సాంప్రదాయ వేడుక", hi: "पारंपरिक समारोह" },
      outdoor: { en: "Outdoor Event", te: "అవుట్‌డోర్ ఈవెంట్", hi: "आउटडोर इवेंट" },
      other: { en: "Other", te: "ఇతర", hi: "अन्य" },
    },
    pickPackage: { en: "Choose a package", te: "ప్యాకేజీ ఎంచుకోండి", hi: "पैकेज चुनें" },
    customMenuOption: {
      en: "I'll build a custom menu",
      te: "నేను కస్టమ్ మెనూ తయారు చేస్తాను",
      hi: "मैं कस्टम मेनू बनाऊँगा/बनाऊँगी",
    },
    selectDishes: { en: "Select dishes you love", te: "మీకు ఇష్టమైన వంటకాలు ఎంచుకోండి", hi: "अपने पसंदीदा व्यंजन चुनें" },
    fields: {
      date: { en: "Event date", te: "ఈవెంట్ తేదీ", hi: "इवेंट तिथि" },
      guests: { en: "Number of guests", te: "అతిథుల సంఖ్య", hi: "अतिथियों की संख्या" },
      guestsHint: { en: "Minimum 10 guests", te: "కనీసం 10 మంది అతిథులు", hi: "न्यूनतम 10 अतिथि" },
      venue: { en: "Venue / function hall", te: "వేదిక / ఫంక్షన్ హాల్", hi: "स्थल / फ़ंक्शन हॉल" },
      location: { en: "Area / city (optional)", te: "ప్రాంతం / నగరం (ఐచ్ఛికం)", hi: "क्षेत्र / शहर (वैकल्पिक)" },
      name: { en: "Your name", te: "మీ పేరు", hi: "आपका नाम" },
      phone: { en: "Phone number", te: "ఫోన్ నంబర్", hi: "फ़ोन नंबर" },
      email: { en: "Email (optional)", te: "ఇమెయిల్ (ఐచ్ఛికం)", hi: "ईमेल (वैकल्पिक)" },
      requirements: { en: "Additional requirements", te: "అదనపు అవసరాలు", hi: "अतिरिक्त आवश्यकताएँ" },
    },
    reviewTitle: { en: "Review your enquiry", te: "మీ విచారణను సమీక్షించండి", hi: "अपनी पूछताछ की समीक्षा करें" },
    reviewNote: {
      en: "Submitting sends an enquiry to our team. We will call you to discuss and confirm. This is not a confirmed booking yet.",
      te: "సమర్పించడం వల్ల మా బృందానికి విచారణ వెళ్తుంది. చర్చించి నిర్ధారించడానికి మేము మీకు కాల్ చేస్తాము. ఇది ఇంకా నిర్ధారిత బుకింగ్ కాదు.",
      hi: "जमा करने पर हमारी टीम को पूछताछ जाती है। हम चर्चा और पुष्टि के लिए आपको कॉल करेंगे। यह अभी पुष्ट बुकिंग नहीं है।",
    },
    submitEnquiry: { en: "Submit Enquiry", te: "విచారణ సమర్పించండి", hi: "पूछताछ जमा करें" },
    submitting: { en: "Submitting…", te: "సమర్పిస్తోంది…", hi: "जमा हो रहा है…" },
    successTitle: { en: "Enquiry received!", te: "విచారణ అందింది!", hi: "पूछताछ मिल गई!" },
    successBody: {
      en: "Thank you. Your enquiry ID is below — our team will call you within one working day to plan your event.",
      te: "ధన్యవాదాలు. మీ విచారణ ID క్రింద ఉంది — మీ ఈవెంట్ ప్లాన్ చేయడానికి ఒక పనిదినంలో మా బృందం మీకు కాల్ చేస్తుంది.",
      hi: "धन्यवाद। आपकी पूछताछ ID नीचे है — हमारी टीम एक कार्यदिवस में आपके इवेंट की योजना के लिए कॉल करेगी।",
    },
    enquiryId: { en: "Enquiry ID", te: "విచారణ ID", hi: "पूछताछ ID" },
    continueWhatsapp: { en: "Continue on WhatsApp", te: "వాట్సాప్‌లో కొనసాగండి", hi: "व्हाट्सऐप पर जारी रखें" },
    error: {
      en: "Something went wrong. Please try again or reach us on WhatsApp.",
      te: "ఏదో తప్పైంది. మళ్లీ ప్రయత్నించండి లేదా వాట్సాప్‌లో మమ్మల్ని సంప్రదించండి.",
      hi: "कुछ गलत हो गया। कृपया पुनः प्रयास करें या व्हाट्सऐप पर संपर्क करें।",
    },
    validation: {
      required: { en: "This field is required", te: "ఈ ఫీల్డ్ అవసరం", hi: "यह फ़ील्ड आवश्यक है" },
      phone: { en: "Enter a valid phone number", te: "సరైన ఫోన్ నంబర్ నమోదు చేయండి", hi: "मान्य फ़ोन नंबर दर्ज करें" },
      email: { en: "Enter a valid email address", te: "సరైన ఇమెయిల్ నమోదు చేయండి", hi: "मान्य ईमेल दर्ज करें" },
      date: { en: "Choose a future date", te: "భవిష్యత్ తేదీ ఎంచుకోండి", hi: "भविष्य की तिथि चुनें" },
      guests: { en: "At least 10 guests", te: "కనీసం 10 మంది అతిథులు", hi: "कम से कम 10 अतिथि" },
    },
  },
  contact: {
    eyebrow: { en: "Contact", te: "సంప్రదింపు", hi: "संपर्क" },
    title: { en: "We'd Love to Hear From You", te: "మీ నుండి వినాలని ఉంది", hi: "हमें आपसे सुनना अच्छा लगेगा" },
    sub: {
      en: "Call, WhatsApp or send a message — we respond within one working day.",
      te: "కాల్ చేయండి, వాట్సాప్ చేయండి లేదా సందేశం పంపండి — ఒక పనిదినంలో స్పందిస్తాము.",
      hi: "कॉल करें, व्हाट्सऐप करें या संदेश भेजें — हम एक कार्यदिवस में जवाब देते हैं।",
    },
    addressLabel: { en: "Address", te: "చిరునామా", hi: "पता" },
    phoneLabel: { en: "Phone", te: "ఫోన్", hi: "फ़ोन" },
    hoursLabel: { en: "Hours", te: "సమయాలు", hi: "समय" },
    hoursValue: { en: "Every day, 9 AM – 9 PM", te: "ప్రతిరోజూ, ఉదయం 9 – రాత్రి 9", hi: "प्रतिदिन, सुबह 9 – रात 9" },
    formName: { en: "Your name", te: "మీ పేరు", hi: "आपका नाम" },
    formPhone: { en: "Phone number", te: "ఫోన్ నంబర్", hi: "फ़ोन नंबर" },
    formEmail: { en: "Email (optional)", te: "ఇమెయిల్ (ఐచ్ఛికం)", hi: "ईमेल (वैकल्पिक)" },
    formMessage: { en: "Your message", te: "మీ సందేశం", hi: "आपका संदेश" },
    send: { en: "Send Message", te: "సందేశం పంపండి", hi: "संदेश भेजें" },
    success: { en: "Message sent! We'll be in touch soon.", te: "సందేశం పంపబడింది! త్వరలో సంప్రదిస్తాము.", hi: "संदेश भेजा गया! हम जल्द संपर्क करेंगे।" },
  },
  reviewsPage: {
    eyebrow: { en: "Reviews", te: "సమీక్షలు", hi: "समीक्षाएँ" },
    title: { en: "Genuine Words From Our Guests", te: "మా అతిథుల నిజమైన మాటలు", hi: "हमारे मेहमानों के सच्चे शब्द" },
    sub: {
      en: "Every review shown here comes from a real customer and is published only with their approval.",
      te: "ఇక్కడ చూపిన ప్రతి సమీక్ష నిజమైన కస్టమర్ నుండి వచ్చింది మరియు వారి అనుమతితోనే ప్రచురించబడింది.",
      hi: "यहाँ दिखाई गई हर समीक्षा वास्तविक ग्राहक की है और उनकी स्वीकृति से ही प्रकाशित होती है।",
    },
    googleCta: { en: "See our Google Business Profile", te: "మా Google వ్యాపార ప్రొఫైల్ చూడండి", hi: "हमारी Google बिज़नेस प्रोफ़ाइल देखें" },
    noneYet: {
      en: "Verified customer reviews will appear here soon. Be our next happy guest!",
      te: "ధృవీకరించబడిన కస్టమర్ సమీక్షలు త్వరలో ఇక్కడ కనిపిస్తాయి. మీరే మా తదుపరి సంతోష అతిథి!",
      hi: "सत्यापित ग्राहक समीक्षाएँ जल्द ही यहाँ दिखेंगी। हमारे अगले खुश मेहमान बनें!",
    },
  },
  about: {
    eyebrow: { en: "About Us", te: "మా గురించి", hi: "हमारे बारे में" },
    title: { en: "Rooted in Tradition, Served with Love", te: "సంప్రదాయంలో వేళ్లు, ప్రేమతో వడ్డన", hi: "परंपरा में जड़ें, प्रेम से परोसा" },
    body1: {
      en: "Sri Chakra Caterers is a family-run catering house from Nandihills, Kothapet, Hyderabad. What began as cooking for neighbourhood ceremonies has grown into a full-service catering team trusted for weddings, corporate events and traditional functions across the city.",
      te: "శ్రీ చక్ర కేటరర్స్ హైదరాబాద్ కోతపేట్ నందిహిల్స్‌కు చెందిన కుటుంబ కేటరింగ్ సంస్థ. పరిసరాల వేడుకలకు వంట చేయడంతో మొదలైనది ఇప్పుడు నగరమంతా వివాహాలు, కార్పొరేట్ ఈవెంట్‌లు, సాంప్రదాయ వేడుకలకు నమ్మకమైన పూర్తి సేవా బృందంగా ఎదిగింది.",
      hi: "श्री चक्र कैटरर्स हैदराबाद के कोठापेट, नंदीहिल्स का पारिवारिक कैटरिंग संस्थान है। पड़ोस के समारोहों के लिए खाना बनाने से शुरू होकर आज शहर भर में विवाह, कॉर्पोरेट और पारंपरिक आयोजनों के लिए विश्वसनीय पूर्ण-सेवा टीम बन गया है।",
    },
    body2: {
      en: "Our kitchen honours the Telangana way — seasonal vegetables, hand-pounded spices, slow-cooked dals and sweets made the day they are served. On the banana leaf or in an elegant buffet, our food carries the warmth of home.",
      te: "మా వంటగది తెలంగాణ పద్ధతిని గౌరవిస్తుంది — సీజనల్ కూరగాయలు, చేతితో దంచిన మసాలాలు, మెల్లగా ఉడికిన పప్పులు, వడ్డించే రోజే తయారుచేసిన తీపులు. అరటి ఆకుపైనా, అందమైన బుఫేలోనా, మా ఆహారంలో ఇంటి ప్రేమ ఉంటుంది.",
      hi: "हमारी रसोई तेलंगाना की परंपरा का सम्मान करती है — मौसमी सब्ज़ियाँ, हाथ के कूटे मसाले, धीरे पकी दालें और परोसने वाले दिन बनी मिठाइयाँ। केले के पत्ते पर हो या सुंदर बुफे में, हमारे खाने में घर की गर्माहट है।",
    },
    valuesTitle: { en: "What We Stand For", te: "మా విలువలు", hi: "हमारे मूल्य" },
    values: [
      {
        title: { en: "Authenticity", te: "అసలైన రుచి", hi: "प्रामाणिकता" },
        body: {
          en: "Recipes passed down generations, never shortcuts.",
          te: "తరతరాలుగా వచ్చిన వంటకాలు, సత్వరమార్గాలు లేవు.",
          hi: "पीढ़ियों से चली रेसिपी, कोई शॉर्टकट नहीं।",
        },
      },
      {
        title: { en: "Purity", te: "పవిత్రత", hi: "शुद्धता" },
        body: {
          en: "Clean kitchens, clean ingredients, clean intentions.",
          te: "శుభ్రమైన వంటగది, శుద్ధ పదార్థాలు, మంచి ఉద్దేశం.",
          hi: "साफ़ रसोई, शुद्ध सामग्री, नेक नीयत।",
        },
      },
      {
        title: { en: "Hospitality", te: "ఆతిథ్యం", hi: "आतिथ्य" },
        body: {
          en: "Every guest served as if they were family.",
          te: "ప్రతి అతిథిని కుటుంబ సభ్యుడిలా పలకరించడం.",
          hi: "हर मेहमान की सेवा परिवार की तरह।",
        },
      },
    ],
  },
  specialities: {
    eyebrow: { en: "Specialities", te: "ప్రత్యేకతలు", hi: "विशेषताएँ" },
    title: { en: "What Makes Us Different", te: "మమ్మల్ని ప్రత్యేకం చేసేవి", hi: "जो हमें अलग बनाता है" },
    items: [
      {
        title: { en: "Banana Leaf Sadya", te: "అరటి ఆకు సద్య", hi: "केज़ पत्ता सद्य" },
        body: {
          en: "Full traditional spreads served on fresh banana leaves — an experience in itself.",
          te: "తాజా అరటి ఆకులపై సాంప్రదాయ విందు — అదే ఒక అనుభూతి.",
          hi: "ताज़े केले के पत्तों पर पारंपरिक भोज — अपने आप में एक अनुभव।",
        },
      },
      {
        title: { en: "Live Counters", te: "లైవ్ కౌంటర్లు", hi: "लाइव काउंटर" },
        body: {
          en: "Dosa, chaat, and tandoor counters where your guests watch their food come alive.",
          te: "దోస, చాట్, తందూర్ కౌంటర్లు — మీ అతిథులు వంట జరగడం చూస్తారు.",
          hi: "डोसा, चाट और तंदूर काउंटर — मेहमान खाना बनते देखें।",
        },
      },
      {
        title: { en: "Festival Menus", te: "పండుగ మెనూలు", hi: "त्योहार मेनू" },
        body: {
          en: "Ugadi, Sankranti, Bonalu, Diwali — seasonal menus designed for every festival.",
          te: "ఉగాది, సంక్రాంతి, బోనాలు, దీపావళి — ప్రతి పండుగకు ప్రత్యేక మెనూ.",
          hi: "उगादि, संक्रांति, बोनालु, दीवाली — हर त्योहार का विशेष मेनू।",
        },
      },
      {
        title: { en: "Custom Menus", te: "కస్టమ్ మెనూలు", hi: "कस्टम मेनू" },
        body: {
          en: "Build your own menu with our chefs — Jain, vegan and allergy-aware options available.",
          te: "మా చెఫ్‌లతో మీ స్వంత మెనూ — జైన్, వీగన్, అలర్జీ అవగాహన ఎంపికలు అందుబాటులో.",
          hi: "हमारे शेफ़ों के साथ अपना मेनू बनाएं — जैन, वीगन और एलर्जी विकल्प उपलब्ध।",
        },
      },
    ],
  },
  customMenuPage: {
    eyebrow: { en: "Custom Menu", te: "కస్టమ్ మెనూ", hi: "कस्टम मेनू" },
    title: { en: "Design Your Own Feast", te: "మీ స్వంత విందును రూపొందించండి", hi: "अपना भोज स्वयं डिज़ाइन करें" },
    sub: {
      en: "Pick dishes from our catalogue and send them with your enquiry — our team will craft a quotation around your exact menu.",
      te: "మా జాబితా నుండి వంటకాలు ఎంచుకుని మీ విచారణతో పంపండి — మీ మెనూకు అనుగుణంగా కోటేషన్ ఇస్తాము.",
      hi: "हमारी सूची से व्यंजन चुनें और पूछताछ के साथ भेजें — हम आपके मेनू के अनुसार कोटेशन बनाएंगे।",
    },
    selected: { en: "Selected dishes", te: "ఎంచుకున్న వంటకాలు", hi: "चुने गए व्यंजन" },
    proceed: { en: "Continue to Booking", te: "బుకింగ్‌కు కొనసాగండి", hi: "बुकिंग पर जाएं" },
    clear: { en: "Clear all", te: "అన్నీ తొలగించండి", hi: "सब हटाएं" },
  },
  footer: {
    tagline: {
      en: "Authentic South Indian catering for weddings, corporate events and traditional functions across Hyderabad.",
      te: "హైదరాబాద్ అంతటా వివాహాలు, కార్పొరేట్ ఈవెంట్‌లు, సాంప్రదాయ వేడుకలకు అసలు దక్షిణ భారత కేటరింగ్.",
      hi: "हैदराबाद भर में विवाह, कॉर्पोरेट और पारंपरिक आयोजनों के लिए प्रामाणिक दक्षिण भारतीय कैटरिंग।",
    },
    explore: { en: "Explore", te: "అన్వేషించండి", hi: "देखें" },
    servicesHeading: { en: "Services", te: "సేవలు", hi: "सेवाएँ" },
    contactHeading: { en: "Contact", te: "సంప్రదింపు", hi: "संपर्क" },
    rights: { en: "All rights reserved.", te: "అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.", hi: "सर्वाधिकार सुरक्षित।" },
    crafted: { en: "Crafted with devotion in Hyderabad", te: "హైదరాబాద్‌లో భక్తితో నిర్మితం", hi: "हैदराबाद में श्रद्धा से निर्मित" },
  },
  admin: {
    login: { en: "Admin Login", te: "అడ్మిన్ లాగిన్", hi: "एडमिन लॉगिन" },
    dashboard: { en: "Dashboard", te: "డాష్‌బోర్డ్", hi: "डैशबोर्ड" },
    signOut: { en: "Sign Out", te: "సైన్ అవుట్", hi: "साइन आउट" },
  },
  notFound: {
    title: { en: "Page not found", te: "పేజీ కనుగొనబడలేదు", hi: "पृष्ठ नहीं मिला" },
    body: {
      en: "The page you are looking for does not exist or has moved.",
      te: "మీరు వెతుకుతున్న పేజీ లేదు లేదా మార్చబడింది.",
      hi: "आप जो पृष्ठ खोज रहे हैं वह मौजूद नहीं है या स्थानांतरित हो गया है।",
    },
    home: { en: "Back to Home", te: "హోమ్‌కు తిరిగి వెళ్లండి", hi: "होम पर वापस जाएं" },
  },
} as const;

export type Dict = typeof dict;

export type TKey =
  | keyof typeof dict.nav
  | keyof typeof dict.common;

export function t(entry: Record<Lang, string> | { en: string; te: string; hi: string }, lang: Lang): string {
  return entry[lang] ?? entry.en;
}

export const navLinks: Array<{ href: string; key: keyof typeof dict.nav }> = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/menu", key: "menu" },
  { href: "/packages", key: "packages" },
  { href: "/gallery", key: "gallery" },
  { href: "/specialities", key: "specialities" },
  { href: "/reviews", key: "reviews" },
  { href: "/contact", key: "contact" },
];

export const serviceLinks: Array<{
  href: string;
  key: keyof typeof dict.services;
}> = [
  { href: "/wedding-catering", key: "wedding" },
  { href: "/corporate-catering", key: "corporate" },
  { href: "/birthday-catering", key: "birthday" },
  { href: "/traditional-functions", key: "traditional" },
  { href: "/outdoor-catering", key: "outdoor" },
];
