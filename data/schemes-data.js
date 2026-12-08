// Auto-synced fallback for file:// protocol (instant open without a local server)
window.SCHEMES_DATA = [
  {
    "id": "pm-kisan",
    "name": {
      "en": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      "hi": "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)"
    },
    "ministry": {
      "en": "Ministry of Agriculture & Farmers Welfare",
      "hi": "कृषि एवं किसान कल्याण मंत्रालय"
    },
    "category": "agriculture",
    "benefitValue": 6000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹6,000 / year (Direct Bank Transfer)",
      "hi": "₹6,000 / वर्ष (सीधे बैंक खाते में)"
    },
    "summary": {
      "en": "Income support of ₹6,000 per year in three equal ₹2,000 installments to all landholding farmer families.",
      "hi": "सभी भूमिधारक किसान परिवारों को ₹2,000 की तीन समान किस्तों में ₹6,000 प्रति वर्ष की आय सहायता।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "maxIncome": 800000,
      "occupations": ["farmer"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": [],
      "ruralOnly": false
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "land-record", "en": "Land Ownership / Khatauni Record", "hi": "भूमि स्वामित्व / खतौनी रिकॉर्ड" },
      { "id": "bank-passbook", "en": "Aadhaar-seeded Bank Passbook", "hi": "आधार से जुड़ा बैंक पासबुक" },
      { "id": "mobile", "en": "Active Mobile Number for e-KYC", "hi": "ई-केवाईसी के लिए सक्रिय मोबाइल नंबर" }
    ],
    "applyUrl": "https://pmkisan.gov.in/"
  },
  {
    "id": "pmfby",
    "name": {
      "en": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
      "hi": "प्रधानमंत्री फसल बीमा योजना (PMFBY)"
    },
    "ministry": {
      "en": "Ministry of Agriculture & Farmers Welfare",
      "hi": "कृषि एवं किसान कल्याण मंत्रालय"
    },
    "category": "agriculture",
    "benefitValue": 25000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Up to ₹25,000+ crop loss protection",
      "hi": "₹25,000+ तक फसल नुकसान सुरक्षा"
    },
    "summary": {
      "en": "Comprehensive crop insurance against natural calamities, pests, and diseases at nominal 1.5%–2% farmer premium.",
      "hi": "प्राकृतिक आपदाओं, कीटों और रोगों से फसल नुकसान के लिए 1.5%–2% नाममात्र प्रीमियम पर संपूर्ण फसल बीमा।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "maxIncome": 1500000,
      "occupations": ["farmer"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": [],
      "ruralOnly": false
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "land-record", "en": "Land Record / Tenancy Agreement", "hi": "भूमि रिकॉर्ड / बटाईदार प्रमाणपत्र" },
      { "id": "sowing-cert", "en": "Crop Sowing Certificate", "hi": "फसल बुवाई प्रमाणपत्र" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" }
    ],
    "applyUrl": "https://pmfby.gov.in/"
  },
  {
    "id": "kcc",
    "name": {
      "en": "Kisan Credit Card (KCC)",
      "hi": "किसान क्रेडिट कार्ड (KCC)"
    },
    "ministry": {
      "en": "Ministry of Agriculture & Farmers Welfare",
      "hi": "कृषि एवं किसान कल्याण मंत्रालय"
    },
    "category": "agriculture",
    "benefitValue": 12000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "4% interest credit up to ₹3 Lakh (~₹12,000/yr saved)",
      "hi": "₹3 लाख तक 4% ब्याज पर ऋण (~₹12,000/वर्ष बचत)"
    },
    "summary": {
      "en": "Short-term affordable credit for seeds, fertilizers, and allied farming needs at an effective 4% interest rate on timely repayment.",
      "hi": "बीज, खाद और कृषि जरूरतों के लिए समय पर भुगतान पर प्रभावी 4% ब्याज दर पर सस्ता अल्पकालिक ऋण।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 75,
      "maxIncome": 1500000,
      "occupations": ["farmer"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": [],
      "ruralOnly": false
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card & PAN Card", "hi": "आधार कार्ड और पैन कार्ड" },
      { "id": "land-record", "en": "Land Holding Documents", "hi": "भूमि स्वामित्व दस्तावेज़" },
      { "id": "photo", "en": "2 Passport-size Photographs", "hi": "2 पासपोर्ट साइज फोटो" }
    ],
    "applyUrl": "https://www.myscheme.gov.in/schemes/kcc"
  },
  {
    "id": "soil-health-card",
    "name": {
      "en": "Soil Health Card Scheme",
      "hi": "मृदा स्वास्थ्य कार्ड योजना"
    },
    "ministry": {
      "en": "Ministry of Agriculture & Farmers Welfare",
      "hi": "कृषि एवं किसान कल्याण मंत्रालय"
    },
    "category": "agriculture",
    "benefitValue": 2000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Free soil testing (~₹2,000/yr input savings)",
      "hi": "मुफ्त मिट्टी जांच (~₹2,000/वर्ष खाद बचत)"
    },
    "summary": {
      "en": "Free nutrient status report of farm soil every 2 years with crop-wise fertilizer recommendations to boost yield.",
      "hi": "फसल की पैदावार बढ़ाने के लिए हर 2 साल में खेत की मिट्टी की मुफ्त जांच और उर्वरक सलाह।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "maxIncome": 2000000,
      "occupations": ["farmer"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": [],
      "ruralOnly": false
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "land-record", "en": "Plot / Khasra Number", "hi": "खेत / खसरा नंबर" }
    ],
    "applyUrl": "https://soilhealth.dac.gov.in/"
  },
  {
    "id": "ayushman-bharat",
    "name": {
      "en": "Ayushman Bharat - PM-JAY",
      "hi": "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना"
    },
    "ministry": {
      "en": "Ministry of Health & Family Welfare",
      "hi": "स्वास्थ्य एवं परिवार कल्याण मंत्रालय"
    },
    "category": "healthcare",
    "benefitValue": 500000,
    "benefitType": "cover",
    "benefitLabel": {
      "en": "₹5,00,000 / year cashless health cover",
      "hi": "₹5,00,000 / वर्ष कैशलेस स्वास्थ्य बीमा"
    },
    "summary": {
      "en": "Free cashless secondary and tertiary hospitalization cover up to ₹5 lakh per family per year at empanelled hospitals.",
      "hi": "पंजीकृत अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक मुफ्त कैशलेस इलाज की सुविधा।"
    },
    "eligibility": {
      "minAge": 0,
      "maxAge": 100,
      "maxIncome": 250000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["bpl", "senior"],
      "ruralOnly": false
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "ration-card", "en": "Ration Card / SECC Family ID", "hi": "राशन कार्ड / परिवार पहचान पत्र" },
      { "id": "mobile", "en": "Mobile Number for Ayushman Card e-KYC", "hi": "आयुष्मान कार्ड ई-केवाईसी हेतु मोबाइल नंबर" }
    ],
    "applyUrl": "https://beneficiary.nha.gov.in/"
  },
  {
    "id": "pmmvy",
    "name": {
      "en": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
      "hi": "प्रधानमंत्री मातृ वंदना योजना (PMMVY)"
    },
    "ministry": {
      "en": "Ministry of Women & Child Development",
      "hi": "महिला एवं बाल विकास मंत्रालय"
    },
    "category": "women_child",
    "benefitValue": 5000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "₹5,000 maternity cash incentive",
      "hi": "₹5,000 मातृत्व नकद सहायता"
    },
    "summary": {
      "en": "Direct cash transfer of ₹5,000 in installments to pregnant and lactating mothers for nutrition and wage compensation.",
      "hi": "गर्भवती और स्तनपान कराने वाली माताओं को पोषण और स्वास्थ्य देखभाल के लिए ₹5,000 की सीधी नकद सहायता।"
    },
    "eligibility": {
      "minAge": 19,
      "maxAge": 50,
      "maxIncome": 800000,
      "occupations": ["all"],
      "genders": ["female"],
      "categories": ["all"],
      "specialAny": ["pregnant"],
      "requireSpecial": true
    },
    "documents": [
      { "id": "aadhaar", "en": "Mother's Aadhaar Card", "hi": "माता का आधार कार्ड" },
      { "id": "mcp-card", "en": "MCP (Mother & Child Protection) Card", "hi": "एमसीपी (मातृ एवं शिशु सुरक्षा) कार्ड" },
      { "id": "bank-passbook", "en": "Bank / Post Office Passbook", "hi": "बैंक या डाकघर पासबुक" }
    ],
    "applyUrl": "https://pmmvy.wcd.gov.in/"
  },
  {
    "id": "jsy",
    "name": {
      "en": "Janani Suraksha Yojana (JSY)",
      "hi": "जननी सुरक्षा योजना (JSY)"
    },
    "ministry": {
      "en": "Ministry of Health & Family Welfare",
      "hi": "स्वास्थ्य एवं परिवार कल्याण मंत्रालय"
    },
    "category": "healthcare",
    "benefitValue": 1400,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "₹1,400 institutional delivery assistance",
      "hi": "₹1,400 संस्थागत प्रसव सहायता"
    },
    "summary": {
      "en": "Cash assistance for safe institutional delivery in government or accredited private health facilities.",
      "hi": "सरकारी या मान्यता प्राप्त अस्पतालों में सुरक्षित प्रसव के लिए नकद प्रोत्साहन राशि।"
    },
    "eligibility": {
      "minAge": 19,
      "maxAge": 45,
      "maxIncome": 250000,
      "occupations": ["all"],
      "genders": ["female"],
      "categories": ["all"],
      "specialAny": ["pregnant"],
      "requireSpecial": true
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "bpl-card", "en": "BPL Card / Delivery Certificate", "hi": "बीपीएल कार्ड / प्रसव प्रमाणपत्र" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" }
    ],
    "applyUrl": "https://nhm.gov.in/"
  },
  {
    "id": "pmuy",
    "name": {
      "en": "Pradhan Mantri Ujjwala Yojana (PMUY 2.0)",
      "hi": "प्रधानमंत्री उज्ज्वला योजना (PMUY 2.0)"
    },
    "ministry": {
      "en": "Ministry of Petroleum & Natural Gas",
      "hi": "पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय"
    },
    "category": "energy",
    "benefitValue": 3600,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Free LPG connection + ₹300/cylinder subsidy",
      "hi": "मुफ्त एलपीजी कनेक्शन + ₹300/सिलेंडर सब्सिडी"
    },
    "summary": {
      "en": "Deposit-free LPG gas connection with first refill and stove support plus ₹300 per cylinder subsidy for adult women of BPL households.",
      "hi": "बीपीएल परिवारों की वयस्क महिलाओं को बिना जमानत मुफ्त रसोई गैस कनेक्शन और प्रति सिलेंडर ₹300 सब्सिडी।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "maxIncome": 250000,
      "occupations": ["all"],
      "genders": ["female"],
      "categories": ["all"],
      "specialAny": ["bpl"],
      "requireSpecial": false
    },
    "documents": [
      { "id": "aadhaar", "en": "Woman Applicant's Aadhaar Card", "hi": "महिला आवेदक का आधार कार्ड" },
      { "id": "ration-card", "en": "Ration Card / Migrant Self-Declaration", "hi": "राशन कार्ड / स्व-घोषणा पत्र" },
      { "id": "bank-passbook", "en": "Bank Account Passbook", "hi": "बैंक पासबुक" }
    ],
    "applyUrl": "https://www.pmuy.gov.in/"
  },
  {
    "id": "pmay-g",
    "name": {
      "en": "Pradhan Mantri Awas Yojana - Gramin (PMAY-G)",
      "hi": "प्रधानमंत्री आवास योजना - ग्रामीण (PMAY-G)"
    },
    "ministry": {
      "en": "Ministry of Rural Development",
      "hi": "ग्रामीण विकास मंत्रालय"
    },
    "category": "housing",
    "benefitValue": 120000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "₹1,20,000 – ₹1,30,000 pucca house grant",
      "hi": "₹1,20,000 – ₹1,30,000 पक्का घर अनुदान"
    },
    "summary": {
      "en": "Financial assistance to rural houseless or kutcha-house families to construct a pucca house with basic amenities.",
      "hi": "ग्रामीण बेघर या कच्चे मकान वाले परिवारों को बुनियादी सुविधाओं के साथ पक्का घर बनाने के लिए आर्थिक सहायता।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "maxIncome": 250000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["rural", "bpl", "homebuyer"],
      "requireSpecial": true
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "job-card", "en": "MGNREGA Job Card (if available)", "hi": "मनरेगा जॉब कार्ड (यदि उपलब्ध हो)" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" },
      { "id": "swachh-id", "en": "Swachh Bharat Mission Number", "hi": "स्वच्छ भारत मिशन संख्या" }
    ],
    "applyUrl": "https://pmayg.nic.in/"
  },
  {
    "id": "pmay-u",
    "name": {
      "en": "Pradhan Mantri Awas Yojana - Urban (PMAY-U 2.0)",
      "hi": "प्रधानमंत्री आवास योजना - शहरी (PMAY-U 2.0)"
    },
    "ministry": {
      "en": "Ministry of Housing & Urban Affairs",
      "hi": "आवासन एवं शहरी कार्य मंत्रालय"
    },
    "category": "housing",
    "benefitValue": 180000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "Up to ₹1.80 – ₹2.50 Lakh housing subsidy",
      "hi": "₹1.80 – ₹2.50 लाख तक आवास सब्सिडी"
    },
    "summary": {
      "en": "Interest subsidy and financial aid for EWS/LIG/MIG urban families buying or building their first pucca home.",
      "hi": "अपना पहला पक्का घर खरीदने या बनाने वाले शहरी EWS/LIG/MIG परिवारों को ब्याज सब्सिडी और आर्थिक मदद।"
    },
    "eligibility": {
      "minAge": 21,
      "maxAge": 70,
      "maxIncome": 800000,
      "occupations": ["salaried", "self_employed", "unemployed", "homemaker"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["homebuyer"],
      "requireSpecial": true
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card of Family Members", "hi": "परिवार के सदस्यों का आधार कार्ड" },
      { "id": "income-cert", "en": "Income Certificate", "hi": "आय प्रमाणपत्र" },
      { "id": "property-doc", "en": "Property / Plot Agreement", "hi": "संपत्ति / प्लॉट दस्तावेज़" },
      { "id": "bank-passbook", "en": "Bank Statement (6 months)", "hi": "बैंक स्टेटमेंट (6 माह)" }
    ],
    "applyUrl": "https://pmaymis.gov.in/"
  },
  {
    "id": "sukanya-samriddhi",
    "name": {
      "en": "Sukanya Samriddhi Yojana (SSY)",
      "hi": "सुकन्या समृद्धि योजना (SSY)"
    },
    "ministry": {
      "en": "Ministry of Finance",
      "hi": "वित्त मंत्रालय"
    },
    "category": "women_child",
    "benefitValue": 15000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "8.2% tax-free interest (~₹15,000+/yr wealth gain)",
      "hi": "8.2% कर-मुक्त ब्याज (~₹15,000+/वर्ष लाभ)"
    },
    "summary": {
      "en": "High-interest (8.2% p.a.) government-backed savings scheme for a girl child's higher education and marriage, with EEE tax exemption.",
      "hi": "बेटी की उच्च शिक्षा और विवाह के लिए 8.2% कर-मुक्त ब्याज वाली सरकारी बचत योजना।"
    },
    "eligibility": {
      "minAge": 0,
      "maxAge": 65,
      "maxIncome": 5000000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["girl_child"],
      "requireSpecial": true
    },
    "documents": [
      { "id": "birth-cert", "en": "Girl Child's Birth Certificate (under 10 yrs)", "hi": "बेटी का जन्म प्रमाणपत्र (10 वर्ष से कम)" },
      { "id": "aadhaar", "en": "Parent / Guardian Aadhaar & PAN", "hi": "माता-पिता का आधार और पैन कार्ड" },
      { "id": "photo", "en": "Passport-size Photographs", "hi": "पासपोर्ट साइज फोटो" }
    ],
    "applyUrl": "https://www.nsiindia.gov.in/"
  },
  {
    "id": "beti-bachao",
    "name": {
      "en": "CBSE Udaan / Girl Child Education Support",
      "hi": "बेटी बचाओ बेटी पढ़ाओ / बालिका शिक्षा सहायता"
    },
    "ministry": {
      "en": "Ministry of Women & Child Development",
      "hi": "महिला एवं बाल विकास मंत्रालय"
    },
    "category": "women_child",
    "benefitValue": 5000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Free mentoring, study kits & ₹5,000+ support",
      "hi": "मुफ्त मार्गदर्शन, अध्ययन सामग्री और ₹5,000+ सहायता"
    },
    "summary": {
      "en": "Empowerment and educational support initiatives for girl children to prevent dropouts and promote STEM/higher learning.",
      "hi": "बेटियों की पढ़ाई जारी रखने और उच्च शिक्षा को बढ़ावा देने हेतु शैक्षिक सहायता और छात्रवृत्ति पहल।"
    },
    "eligibility": {
      "minAge": 5,
      "maxAge": 22,
      "maxIncome": 800000,
      "occupations": ["student"],
      "genders": ["female"],
      "categories": ["all"],
      "specialAny": ["girl_child"]
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "school-id", "en": "School / College Enrollment Proof", "hi": "स्कूल / कॉलेज नामांकन प्रमाण" }
    ],
    "applyUrl": "https://wcd.nic.in/"
  },
  {
    "id": "nsp-post-matric",
    "name": {
      "en": "NSP Post-Matric Scholarship (SC/ST/OBC/Minority)",
      "hi": "राष्ट्रीय छात्रवृत्ति पोर्टल - पोस्ट-मैट्रिक छात्रवृत्ति"
    },
    "ministry": {
      "en": "Ministry of Social Justice & Empowerment",
      "hi": "सामाजिक न्याय एवं अधिकारिता मंत्रालय"
    },
    "category": "education",
    "benefitValue": 12000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹6,000 – ₹15,000 / year tuition + maintenance",
      "hi": "₹6,000 – ₹15,000 / वर्ष शुल्क एवं भत्ता"
    },
    "summary": {
      "en": "Tuition fee reimbursement and monthly maintenance allowance for Class 11 to PhD students from SC, ST, OBC, and Minority communities.",
      "hi": "कक्षा 11 से पीएचडी तक के SC, ST, OBC और अल्पसंख्यक छात्रों को ट्यूशन फीस और मासिक निर्वाह भत्ता।"
    },
    "eligibility": {
      "minAge": 15,
      "maxAge": 32,
      "maxIncome": 250000,
      "occupations": ["student"],
      "genders": ["all"],
      "categories": ["sc", "st", "obc", "minority"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "caste-cert", "en": "Caste / Minority Certificate", "hi": "जाति / अल्पसंख्यक प्रमाणपत्र" },
      { "id": "income-cert", "en": "Family Income Certificate", "hi": "पारिवारिक आय प्रमाणपत्र" },
      { "id": "marksheet", "en": "Previous Year Marksheet & Bonafide", "hi": "पिछले वर्ष की अंकतालिका और बोनाफाइड" },
      { "id": "bank-passbook", "en": "Student's Bank Passbook", "hi": "छात्र का बैंक पासबुक" }
    ],
    "applyUrl": "https://scholarships.gov.in/"
  },
  {
    "id": "pm-yasasvi",
    "name": {
      "en": "PM YASASVI Scholarship Scheme",
      "hi": "पीएम यशस्वी छात्रवृत्ति योजना"
    },
    "ministry": {
      "en": "Ministry of Social Justice & Empowerment",
      "hi": "सामाजिक न्याय एवं अधिकारिता मंत्रालय"
    },
    "category": "education",
    "benefitValue": 75000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Up to ₹75,000 / year (Class 9–12)",
      "hi": "₹75,000 / वर्ष तक (कक्षा 9–12)"
    },
    "summary": {
      "en": "Merit-based scholarship up to ₹75,000/yr for Class 9–10 and ₹1,25,000/yr for Class 11–12 for OBC, EBC, and DNT students.",
      "hi": "OBC, EBC और DNT वर्ग के मेधावी छात्रों को कक्षा 9–10 के लिए ₹75,000 और 11–12 के लिए ₹1.25 लाख तक छात्रवृत्ति।"
    },
    "eligibility": {
      "minAge": 13,
      "maxAge": 20,
      "maxIncome": 250000,
      "occupations": ["student"],
      "genders": ["all"],
      "categories": ["obc", "ews"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "income-cert", "en": "Income Certificate (<₹2.5 Lakh)", "hi": "आय प्रमाणपत्र (<₹2.5 लाख)" },
      { "id": "caste-cert", "en": "OBC / EBC Certificate", "hi": "OBC / EBC प्रमाणपत्र" },
      { "id": "marksheet", "en": "Previous Class Marksheet", "hi": "पिछली कक्षा की अंकतालिका" }
    ],
    "applyUrl": "https://yet.nta.ac.in/"
  },
  {
    "id": "csss-scholarship",
    "name": {
      "en": "Central Sector Scholarship for College Students (PM-USP)",
      "hi": "केंद्रीय क्षेत्र कॉलेज छात्रवृत्ति योजना (PM-USP)"
    },
    "ministry": {
      "en": "Ministry of Education",
      "hi": "शिक्षा मंत्रालय"
    },
    "category": "education",
    "benefitValue": 12000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹12,000 – ₹20,000 / year",
      "hi": "₹12,000 – ₹20,000 / वर्ष"
    },
    "summary": {
      "en": "Merit scholarship for college & university students (above 80th percentile in Class 12) from families with income under ₹4.5 lakh.",
      "hi": "12वीं में 80% से अधिक अंक प्राप्त करने वाले और ₹4.5 लाख से कम आय वाले कॉलेज छात्रों के लिए छात्रवृत्ति।"
    },
    "eligibility": {
      "minAge": 17,
      "maxAge": 26,
      "maxIncome": 500000,
      "occupations": ["student"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "marksheet", "en": "Class 12th Marksheet", "hi": "12वीं कक्षा की अंकतालिका" },
      { "id": "income-cert", "en": "Income Certificate", "hi": "आय प्रमाणपत्र" },
      { "id": "bank-passbook", "en": "Bank Passbook", "hi": "बैंक पासबुक" }
    ],
    "applyUrl": "https://scholarships.gov.in/"
  },
  {
    "id": "pragati-scholarship",
    "name": {
      "en": "AICTE Pragati Scholarship for Girls",
      "hi": "एआईसीटीई प्रगति बालिका छात्रवृत्ति"
    },
    "ministry": {
      "en": "Ministry of Education (AICTE)",
      "hi": "शिक्षा मंत्रालय (AICTE)"
    },
    "category": "education",
    "benefitValue": 50000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹50,000 / year for technical degree/diploma",
      "hi": "तकनीकी डिग्री/डिप्लोमा हेतु ₹50,000 / वर्ष"
    },
    "summary": {
      "en": "₹50,000 per annum to meritorious girl students pursuing AICTE-approved technical diploma or degree courses.",
      "hi": "AICTE मान्यता प्राप्त तकनीकी डिग्री या डिप्लोमा करने वाली छात्राओं को ₹50,000 प्रति वर्ष सहायता।"
    },
    "eligibility": {
      "minAge": 16,
      "maxAge": 26,
      "maxIncome": 800000,
      "occupations": ["student"],
      "genders": ["female"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "admission-letter", "en": "AICTE College Admission Letter", "hi": "कॉलेज प्रवेश पत्र" },
      { "id": "income-cert", "en": "Income Certificate (<₹8 Lakh)", "hi": "आय प्रमाणपत्र (<₹8 लाख)" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" }
    ],
    "applyUrl": "https://www.aicte-india.org/"
  },
  {
    "id": "pm-mudra",
    "name": {
      "en": "Pradhan Mantri Mudra Yojana (PMMY)",
      "hi": "प्रधानमंत्री मुद्रा योजना (PMMY)"
    },
    "ministry": {
      "en": "Ministry of Finance",
      "hi": "वित्त मंत्रालय"
    },
    "category": "business",
    "benefitValue": 20000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Collateral-free loan up to ₹20 Lakh (~₹20k/yr interest benefit)",
      "hi": "₹20 लाख तक बिना गारंटी व्यापार ऋण (~₹20k/वर्ष ब्याज लाभ)"
    },
    "summary": {
      "en": "Collateral-free micro-enterprise loans (Shishu, Kishore, Tarun) up to ₹20 lakh for small businesses, shops, and artisans.",
      "hi": "छोटे व्यापारियों, दुकानदारों और उद्यमियों को बिना किसी गारंटी के ₹20 लाख तक का व्यापार ऋण।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "maxIncome": 1500000,
      "occupations": ["self_employed", "unemployed", "homemaker"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["business"]
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar & PAN Card", "hi": "आधार और पैन कार्ड" },
      { "id": "business-plan", "en": "Simple Business Proposal / Quotation", "hi": "व्यापार योजना / कोटेशन" },
      { "id": "address-proof", "en": "Shop / Residence Address Proof", "hi": "दुकान / निवास पता प्रमाण" }
    ],
    "applyUrl": "https://www.mudra.org.in/"
  },
  {
    "id": "pm-svanidhi",
    "name": {
      "en": "PM SVANidhi (Street Vendor Micro-Credit)",
      "hi": "पीएम स्वनिधि (स्ट्रीट वेंडर आत्मनिर्भर निधि)"
    },
    "ministry": {
      "en": "Ministry of Housing & Urban Affairs",
      "hi": "आवासन एवं शहरी कार्य मंत्रालय"
    },
    "category": "business",
    "benefitValue": 5200,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹10k–₹50k working capital + 7% interest subsidy",
      "hi": "₹10k–₹50k कार्यशील पूंजी + 7% ब्याज सब्सिडी"
    },
    "summary": {
      "en": "Collateral-free working capital loan starting at ₹10,000 for street vendors with 7% interest subsidy and ₹1,200/yr digital cashback.",
      "hi": "रेहड़ी-पटरी वालों के लिए ₹10,000 से ₹50,000 तक बिना गारंटी ऋण, 7% ब्याज सब्सिडी और ₹1,200 डिजिटल कैशबैक।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 70,
      "maxIncome": 500000,
      "occupations": ["self_employed"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "vending-id", "en": "Vending Certificate / ULB Letter", "hi": "वेंडिंग प्रमाणपत्र / नगर निकाय पत्र" },
      { "id": "bank-passbook", "en": "Bank Account + UPI QR", "hi": "बैंक खाता और यूपीआई क्यूआर" }
    ],
    "applyUrl": "https://pmsvanidhi.mohua.gov.in/"
  },
  {
    "id": "pm-vishwakarma",
    "name": {
      "en": "PM Vishwakarma Yojana",
      "hi": "पीएम विश्वकर्मा योजना"
    },
    "ministry": {
      "en": "Ministry of MSME",
      "hi": "सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय"
    },
    "category": "business",
    "benefitValue": 18000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "₹15,000 toolkit grant + ₹500/day training stipend",
      "hi": "₹15,000 टूलकिट अनुदान + ₹500/दिन प्रशिक्षण भत्ता"
    },
    "summary": {
      "en": "End-to-end support for 18 traditional artisan trades (carpenter, tailor, potter, blacksmith, etc.) with ₹15,000 toolkit & 5% loans.",
      "hi": "18 पारंपरिक कारीगरों (बढ़ई, दर्जी, कुम्हार, लोहार आदि) को ₹15,000 टूलकिट, मुफ्त प्रशिक्षण और 5% ब्याज पर ऋण।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "maxIncome": 800000,
      "occupations": ["self_employed"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["business"]
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "ration-card", "en": "Ration Card", "hi": "राशन कार्ड" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" }
    ],
    "applyUrl": "https://pmvishwakarma.gov.in/"
  },
  {
    "id": "stand-up-india",
    "name": {
      "en": "Stand-Up India Scheme",
      "hi": "स्टैंड-अप इंडिया योजना"
    },
    "ministry": {
      "en": "Ministry of Finance",
      "hi": "वित्त मंत्रालय"
    },
    "category": "business",
    "benefitValue": 45000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹10 Lakh – ₹1 Crore enterprise loan access",
      "hi": "₹10 लाख – ₹1 करोड़ तक उद्यम ऋण सुविधा"
    },
    "summary": {
      "en": "Facilitates bank loans between ₹10 lakh and ₹1 crore for SC, ST, and Women entrepreneurs setting up greenfield enterprises.",
      "hi": "SC, ST और महिला उद्यमियों को नया व्यवसाय शुरू करने के लिए ₹10 लाख से ₹1 करोड़ तक बैंक ऋण की सुविधा।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "maxIncome": 2000000,
      "occupations": ["self_employed", "unemployed", "homemaker"],
      "genders": ["female"],
      "categories": ["sc", "st"],
      "genderOrCategory": true,
      "specialAny": ["business"]
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar & PAN Card", "hi": "आधार और पैन कार्ड" },
      { "id": "caste-cert", "en": "SC/ST Certificate (if applicable)", "hi": "SC/ST प्रमाणपत्र (यदि लागू हो)" },
      { "id": "project-report", "en": "Detailed Project Report (DPR)", "hi": "परियोजना रिपोर्ट (DPR)" }
    ],
    "applyUrl": "https://www.standupmitra.in/"
  },
  {
    "id": "atal-pension",
    "name": {
      "en": "Atal Pension Yojana (APY)",
      "hi": "अटल पेंशन योजना (APY)"
    },
    "ministry": {
      "en": "Ministry of Finance (PFRDA)",
      "hi": "वित्त मंत्रालय (PFRDA)"
    },
    "category": "pension",
    "benefitValue": 60000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "₹1,000 – ₹5,000 / month guaranteed pension",
      "hi": "₹1,000 – ₹5,000 / माह गारंटीड पेंशन"
    },
    "summary": {
      "en": "Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganized sector workers aged 18–40.",
      "hi": "18–40 वर्ष के असंगठित क्षेत्र के कामगारों को 60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 मासिक गारंटीड पेंशन।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 40,
      "maxIncome": 800000,
      "occupations": ["farmer", "self_employed", "homemaker", "unemployed", "salaried"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "bank-passbook", "en": "Savings Bank Account", "hi": "बचत बैंक खाता" },
      { "id": "mobile", "en": "Mobile Number", "hi": "मोबाइल नंबर" }
    ],
    "applyUrl": "https://npscra.nsdl.co.in/scheme-details.php"
  },
  {
    "id": "pmjjby",
    "name": {
      "en": "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
      "hi": "प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY)"
    },
    "ministry": {
      "en": "Ministry of Finance",
      "hi": "वित्त मंत्रालय"
    },
    "category": "pension",
    "benefitValue": 200000,
    "benefitType": "cover",
    "benefitLabel": {
      "en": "₹2,00,000 life insurance cover (at ₹436/yr)",
      "hi": "₹2,00,000 जीवन बीमा सुरक्षा (मात्र ₹436/वर्ष)"
    },
    "summary": {
      "en": "Affordable ₹2 lakh life insurance cover renewable annually for just ₹436/year for citizens aged 18–50.",
      "hi": "18–50 वर्ष के नागरिकों के लिए मात्र ₹436 प्रति वर्ष के प्रीमियम पर ₹2 लाख का जीवन बीमा कवच।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 50,
      "maxIncome": 2000000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "bank-passbook", "en": "Savings Bank Account with Auto-Debit", "hi": "ऑटो-डेबिट वाला बचत बैंक खाता" }
    ],
    "applyUrl": "https://jansuraksha.gov.in/"
  },
  {
    "id": "pmsby",
    "name": {
      "en": "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
      "hi": "प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY)"
    },
    "ministry": {
      "en": "Ministry of Finance",
      "hi": "वित्त मंत्रालय"
    },
    "category": "pension",
    "benefitValue": 200000,
    "benefitType": "cover",
    "benefitLabel": {
      "en": "₹2,00,000 accident cover (at ₹20/yr)",
      "hi": "₹2,00,000 दुर्घटना बीमा (मात्र ₹20/वर्ष)"
    },
    "summary": {
      "en": "Accidental death and disability insurance cover of ₹2 lakh for just ₹20 per year for citizens aged 18–70.",
      "hi": "18–70 वर्ष के नागरिकों के लिए मात्र ₹20 प्रति वर्ष में ₹2 लाख का दुर्घटना मृत्यु और दिव्यांगता बीमा।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 70,
      "maxIncome": 2000000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" }
    ],
    "applyUrl": "https://jansuraksha.gov.in/"
  },
  {
    "id": "pmjdy",
    "name": {
      "en": "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
      "hi": "प्रधानमंत्री जन धन योजना (PMJDY)"
    },
    "ministry": {
      "en": "Ministry of Finance",
      "hi": "वित्त मंत्रालय"
    },
    "category": "pension",
    "benefitValue": 10000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "Zero-balance account + ₹10,000 overdraft + RuPay",
      "hi": "जीरो-बैलेंस खाता + ₹10,000 ओवरड्राफ्ट + रुपे कार्ड"
    },
    "summary": {
      "en": "Zero-balance savings account with free RuPay debit card, ₹2 lakh accident cover, and ₹10,000 overdraft facility.",
      "hi": "मुफ्त रुपे डेबिट कार्ड, ₹2 लाख दुर्घटना बीमा और ₹10,000 ओवरड्राफ्ट सुविधा के साथ जीरो-बैलेंस बैंक खाता।"
    },
    "eligibility": {
      "minAge": 10,
      "maxAge": 100,
      "maxIncome": 800000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card / Voter ID", "hi": "आधार कार्ड / मतदाता पहचान पत्र" },
      { "id": "photo", "en": "2 Passport Photographs", "hi": "2 पासपोर्ट फोटो" }
    ],
    "applyUrl": "https://pmjdy.gov.in/"
  },
  {
    "id": "pmkvy",
    "name": {
      "en": "Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)",
      "hi": "प्रधानमंत्री कौशल विकास योजना (PMKVY 4.0)"
    },
    "ministry": {
      "en": "Ministry of Skill Development & Entrepreneurship",
      "hi": "कौशल विकास एवं उद्यमशीलता मंत्रालय"
    },
    "category": "education",
    "benefitValue": 8000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "Free industry skill training + placement support",
      "hi": "मुफ्त कौशल प्रशिक्षण + रोजगार सहायता"
    },
    "summary": {
      "en": "Free short-term industry-certified skill training in IT, healthcare, electronics, and trades with placement assistance.",
      "hi": "आईटी, स्वास्थ्य, इलेक्ट्रॉनिक्स और अन्य क्षेत्रों में मुफ्त प्रमाणित कौशल प्रशिक्षण और नौकरी सहायता।"
    },
    "eligibility": {
      "minAge": 15,
      "maxAge": 45,
      "maxIncome": 800000,
      "occupations": ["student", "unemployed", "self_employed"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "bank-passbook", "en": "Bank Account Details", "hi": "बैंक खाता विवरण" },
      { "id": "marksheet", "en": "Highest Education Certificate", "hi": "शैक्षणिक प्रमाणपत्र" }
    ],
    "applyUrl": "https://www.skillindiadigital.gov.in/"
  },
  {
    "id": "ignoaps",
    "name": {
      "en": "Indira Gandhi National Old Age Pension (IGNOAPS)",
      "hi": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना"
    },
    "ministry": {
      "en": "Ministry of Rural Development",
      "hi": "ग्रामीण विकास मंत्रालय"
    },
    "category": "pension",
    "benefitValue": 6000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "Monthly senior pension (Central + State top-up)",
      "hi": "मासिक वृद्धावस्था पेंशन (केंद्र + राज्य सहायता)"
    },
    "summary": {
      "en": "Monthly pension support for BPL senior citizens aged 60 and above, often topped up by state governments to ₹1,000–₹2,500/month.",
      "hi": "60 वर्ष और उससे अधिक आयु के बीपीएल वरिष्ठ नागरिकों को मासिक पेंशन सहायता।"
    },
    "eligibility": {
      "minAge": 60,
      "maxAge": 110,
      "maxIncome": 250000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": ["bpl", "senior"]
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card & Age Proof", "hi": "आधार कार्ड और आयु प्रमाणपत्र" },
      { "id": "bpl-card", "en": "BPL Ration Card", "hi": "बीपीएल राशन कार्ड" },
      { "id": "bank-passbook", "en": "Bank Passbook", "hi": "बैंक पासबुक" }
    ],
    "applyUrl": "https://nsap.nic.in/"
  },
  {
    "id": "lakhpati-didi",
    "name": {
      "en": "DAY-NRLM / Lakhpati Didi SHG Support",
      "hi": "दीनदयाल अंत्योदय योजना / लखपति दीदी (SHG)"
    },
    "ministry": {
      "en": "Ministry of Rural Development",
      "hi": "ग्रामीण विकास मंत्रालय"
    },
    "category": "women_child",
    "benefitValue": 25000,
    "benefitType": "annual",
    "benefitLabel": {
      "en": "SHG revolving fund + interest-free/low-interest credit",
      "hi": "स्वयं सहायता समूह कोष + सस्ता व्यवसाय ऋण"
    },
    "summary": {
      "en": "Empowers rural women through Self-Help Groups (SHGs) with skill training, community funds, and micro-enterprise credit.",
      "hi": "ग्रामीण महिलाओं को स्वयं सहायता समूहों (SHG) के माध्यम से प्रशिक्षण, वित्तीय सहायता और स्वरोजगार अवसर।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "maxIncome": 500000,
      "occupations": ["homemaker", "self_employed", "farmer", "unemployed"],
      "genders": ["female"],
      "categories": ["all"],
      "specialAny": ["rural"]
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "shg-id", "en": "SHG Membership / Bank Account", "hi": "स्वयं सहायता समूह सदस्यता / बैंक खाता" }
    ],
    "applyUrl": "https://aajeevika.gov.in/"
  },
  {
    "id": "pm-surya-ghar",
    "name": {
      "en": "PM Surya Ghar: Muft Bijli Yojana",
      "hi": "पीएम सूर्य घर: मुफ्त बिजली योजना"
    },
    "ministry": {
      "en": "Ministry of New & Renewable Energy",
      "hi": "नवीन एवं नवीकरणीय ऊर्जा मंत्रालय"
    },
    "category": "energy",
    "benefitValue": 78000,
    "benefitType": "one_time",
    "benefitLabel": {
      "en": "Up to ₹78,000 rooftop solar subsidy + 300 free units/mo",
      "hi": "₹78,000 तक सोलर सब्सिडी + 300 यूनिट मुफ्त बिजली"
    },
    "summary": {
      "en": "Central subsidy up to ₹78,000 for installing 1–3 kW rooftop solar panels, providing up to 300 units of free electricity monthly.",
      "hi": "घर की छत पर 1–3 kW सोलर पैनल लगाने पर ₹78,000 तक की सब्सिडी और हर महीने 300 यूनिट तक मुफ्त बिजली।"
    },
    "eligibility": {
      "minAge": 18,
      "maxAge": 90,
      "maxIncome": 2500000,
      "occupations": ["all"],
      "genders": ["all"],
      "categories": ["all"],
      "specialAny": []
    },
    "documents": [
      { "id": "aadhaar", "en": "Aadhaar Card", "hi": "आधार कार्ड" },
      { "id": "electricity-bill", "en": "Latest Electricity Bill", "hi": "नवीनतम बिजली बिल" },
      { "id": "bank-passbook", "en": "Bank Account for DBT Subsidy", "hi": "सब्सिडी हेतु बैंक खाता" }
    ],
    "applyUrl": "https://pmsuryaghar.gov.in/"
  }
]
;
