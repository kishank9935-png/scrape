/**
 * ============================================================================
 * अपना कबाड़ी वाला — Central Business Configuration (आसान संपादन फ़ाइल)
 * ============================================================================
 * इस फ़ाइल में व्यापार की सभी जानकारी एक ही जगह रखी गई है।
 * अपनी वास्तविक जानकारी (फोन नंबर, WhatsApp, पता, सेवा क्षेत्र, समीक्षाएं)
 * यहाँ बदलें — पूरी वेबसाइट अपने आप अपडेट हो जाएगी।
 *
 * Replace the clearly marked placeholder values below with your real details.
 * ============================================================================
 */

window.KABADI_CONFIG = {
  business: {
    name: "अपना कबाड़ी वाला",
    englishName: "Apna Kabadi Wala",
    tagline: "आपके घर से कबाड़ पिकअप सेवा",
    description:
      "गांव, कस्बों और आसपास के क्षेत्रों में घर-घर जाकर सही तौल और उचित दाम पर पुराना कबाड़ खरीदने की विश्वसनीय स्थानीय सेवा।",
    // IMPORTANT: Replace XXXXXXXXXX with your 10-digit Indian mobile number (keep 91 prefix for wa.me & tel)
    phoneDisplay: "+91 XXXXX XXXXX (यहाँ फोन नंबर लिखें)",
    phoneHref: "tel:+91XXXXXXXXXX",
    whatsappDisplay: "+91 XXXXX XXXXX (यहाँ WhatsApp नंबर लिखें)",
    // Digits only with country code 91, e.g. "919876543210"
    whatsappNumber: "91XXXXXXXXXX",
    emailPlaceholder: "[आपका-ईमेल@example.com]",
    addressPlaceholder:
      "[दुकान / गोदाम का पता लिखें — जैसे: मुख्य बाजार रोड, नजदीक बस स्टैंड, कस्बा व जिला, पिन कोड]",
    workingHours: "सोमवार से रविवार: सुबह 8:00 बजे से शाम 7:00 बजे तक",
    serviceRadiusPlaceholder:
      "[आपके कस्बे का नाम] एवं आसपास के [XX] किमी के सभी गांव व मोहल्ले",
    // Optional: Paste a Google Maps Embed iframe src URL here when ready. Leave empty "" to show the setup placeholder.
    googleMapsEmbedUrl: "",
    // Optional: Paste a Google Maps share/directions link here when ready. Leave empty "" to use placeholder state.
    googleMapsShareUrl: "",
    copyrightYear: "2026"
  },

  // Hero & About images
  images: {
    hero: "assets/images/hero-kabadi-pickup.jpg",
    about: "assets/images/about-kabadi-weighing.jpg"
  },

  // 10 Scrap Categories (कोई काल्पनिक भाव नहीं जोड़े गए हैं — भाव पूछने के लिए WhatsApp बटन है)
  categories: [
    {
      id: "iron-steel",
      name: "लोहा और स्टील",
      englishLabel: "Iron & Steel",
      description:
        "पुराने सरिया, ग्रिल, टीन शेड, लोहे के पाइप, अलमारी और टूटे-फूटे स्टील के सामान।",
      image: "assets/images/cat-iron-steel.jpg",
      alt: "भारत में पुराने लोहे और स्टील के कबाड़ का संग्रह"
    },
    {
      id: "copper",
      name: "तांबा",
      englishLabel: "Copper",
      description:
        "तांबे के पुराने तार, मोटर वाइंडिंग, तांबे के बर्तन और कूलर/पंखे की कॉइल।",
      image: "assets/images/cat-copper.jpg",
      alt: "पुराने तांबे के तार और बर्तन का कबाड़"
    },
    {
      id: "brass",
      name: "पीतल",
      englishLabel: "Brass",
      description:
        "पुराने पीतल के बर्तन, नल-टोंटी, फिटिंग और पीतल का अन्य स्क्रैप सामान।",
      image: "assets/images/cat-brass.jpg",
      alt: "पीतल के पुराने बर्तन और स्क्रैप सामग्री"
    },
    {
      id: "aluminium",
      name: "एल्युमिनियम",
      englishLabel: "Aluminium",
      description:
        "एल्युमिनियम के बर्तन, खिड़की के फ्रेम, बिजली के तार और शीट का कबाड़।",
      image: "assets/images/cat-aluminium.jpg",
      alt: "एल्युमिनियम के बर्तन और धातु का कबाड़"
    },
    {
      id: "newspaper",
      name: "पुराना अखबार",
      englishLabel: "Old Newspapers",
      description:
        "घर और दुकान में इकट्ठे हुए पुराने हिंदी व अंग्रेजी अखबार की रद्दी।",
      image: "assets/images/cat-newspaper.jpg",
      alt: "रस्सी से बंधे पुराने अखबार के बंडल"
    },
    {
      id: "books-notebooks",
      name: "किताबें और कॉपियां",
      englishLabel: "Books & Notebooks",
      description:
        "स्कूल-कॉलेज की पुरानी किताबें, भरी हुई कॉपियां, रजिस्टर और कागज की रद्दी।",
      image: "assets/images/cat-books.jpg",
      alt: "पुरानी किताबें और कॉपियां रद्दी के लिए तैयार"
    },
    {
      id: "cardboard-carton",
      name: "गत्ता और कार्टन",
      englishLabel: "Cardboard & Cartons",
      description:
        "दुकान व घर के खाली कार्टन बॉक्स, पैकिंग गत्ता और ब्राउन पेपर शीट्स।",
      image: "assets/images/cat-cardboard.jpg",
      alt: "तह किए हुए पुराने गत्ते और कार्टन के बंडल"
    },
    {
      id: "plastic",
      name: "प्लास्टिक",
      englishLabel: "Plastic",
      description:
        "पुरानी बाल्टी, टब, बोतलें, केन, पाइप और घर का टूटा-फूटा प्लास्टिक सामान।",
      image: "assets/images/cat-plastic.jpg",
      alt: "छंटाई किया हुआ पुराना प्लास्टिक कबाड़ और बोतलें"
    },
    {
      id: "old-battery",
      name: "पुरानी बैटरी",
      englishLabel: "Old Batteries",
      description:
        "इन्वर्टर, ट्रैक्टर, कार और बाइक की पुरानी व खराब बैटरियां सुरक्षित रीसाइक्लिंग हेतु।",
      image: "assets/images/cat-battery.jpg",
      alt: "पुरानी इन्वर्टर और वाहन बैटरियां"
    },
    {
      id: "old-electronics",
      name: "पुराने इलेक्ट्रॉनिक सामान",
      englishLabel: "Old Electronics",
      description:
        "खराब टीवी, फ्रिज, कूलर, वाशिंग मशीन, कंप्यूटर, प्रिंटर और मोटर आदि इलेक्ट्रॉनिक कबाड़।",
      image: "assets/images/cat-electronics.jpg",
      alt: "पुराने और खराब इलेक्ट्रॉनिक उपकरण कबाड़ के लिए"
    }
  ],

  // Editable Service Area Placeholders (अपनी वास्तविक जगहों के नाम यहाँ लिखें)
  serviceAreas: [
    {
      name: "[मुख्य कस्बा / बाजार का नाम]",
      type: "मुख्य केंद्र (Placeholder)",
      note: "रोज़ाना पिकअप उपलब्ध"
    },
    {
      name: "[गांव का नाम 1]",
      type: "गांव क्षेत्र (Placeholder)",
      note: "कॉल या WhatsApp से बुकिंग"
    },
    {
      name: "[गांव का नाम 2]",
      type: "गांव क्षेत्र (Placeholder)",
      note: "कॉल या WhatsApp से बुकिंग"
    },
    {
      name: "[गांव का नाम 3]",
      type: "गांव क्षेत्र (Placeholder)",
      note: "कॉल या WhatsApp से बुकिंग"
    },
    {
      name: "[नजदीकी मोहल्ला / कॉलोनी]",
      type: "कस्बा क्षेत्र (Placeholder)",
      note: "उसी दिन पिकअप सुविधा"
    },
    {
      name: "[तहसील / ब्लॉक क्षेत्र का नाम]",
      type: "आसपास का क्षेत्र (Placeholder)",
      note: "बड़े कबाड़ के लिए विशेष वाहन"
    }
  ],

  // Editable Sample Customer Reviews (ये केवल उदाहरण प्लेसहोल्डर हैं — वास्तविक ग्राहक समीक्षाएं यहाँ जोड़ें)
  reviews: [
    {
      isPlaceholder: true,
      customerName: "[ग्राहक का नाम 1 — उदाहरण]",
      location: "[गांव / मोहल्ला का नाम]",
      rating: 5,
      text: "[यहाँ वास्तविक ग्राहक की समीक्षा जोड़ें — जैसे: घर पर आकर डिजिटल कांटे से बिल्कुल सही तौल की और तुरंत नकद/UPI से पेमेंट दे दिया। सेवा बहुत साफ-सुथरी और भरोसेमंद है।]"
    },
    {
      isPlaceholder: true,
      customerName: "[ग्राहक का नाम 2 — उदाहरण]",
      location: "[कस्बा / बाजार का नाम]",
      rating: 5,
      text: "[यहाँ वास्तविक ग्राहक की समीक्षा जोड़ें — जैसे: दुकान का सारा पुराना गत्ता और लोहा समय पर उठाकर ले गए। कहीं जाने की जरूरत नहीं पड़ी और भाव भी सही मिला।]"
    },
    {
      isPlaceholder: true,
      customerName: "[ग्राहक का नाम 3 — उदाहरण]",
      location: "[गांव का नाम]",
      rating: 5,
      text: "[यहाँ वास्तविक ग्राहक की समीक्षा जोड़ें — जैसे: WhatsApp पर मैसेज करने के कुछ ही समय में टीम घर पहुंच गई। व्यवहार बहुत अच्छा था और तौल पूरी तरह पारदर्शी रही।]"
    }
  ]
};
