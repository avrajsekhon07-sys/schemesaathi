/* SchemeSaathi — screens, question flow and results. No server: answers stay in this browser. */
(function () {
  const { SCHEMES, DOCS, CATEGORIES } = window.SchemeData;
  const { match } = window.SchemeMatch;
  const app = document.getElementById("app");

  // ------------------------------------------------------------------ text
  const T = {
    en: {
      footer: "SchemeSaathi is an independent student project, not a government website. Eligibility shown here is a guide only; the department running each scheme makes the final decision. Rules last checked December 2026.",
      eyebrow: "Free · Made for every Indian family",
      trust1: "Always free", trust2: "Works in Hindi", trust3: "Official links only",
      previewHead: "Your results could look like this",
      pillYear: "/yr", pillOnce: "one-time", pillCover: "cover",
      heroTitle: "Find the government schemes you're entitled to.",
      heroSub: "Scholarships, pensions, free health cover, farm support, business loans and more. Answer 8 quick questions and see what you may qualify for.",
      start: "Find my schemes",
      resume: "Continue where I left off",
      stat1: "schemes checked", stat2: "minutes", stat3: "sign-up needed", stat3v: "No",
      stat4: "data leaves your phone", stat4v: "No",
      howTitle: "How it works",
      how1t: "Answer 8 questions", how1: "About your age, income, work and family. No name, phone number or Aadhaar.",
      how2t: "See your schemes", how2: "With what you get, who it's for and the documents you need.",
      how3t: "Apply on the official site", how3: "Every scheme links to the government portal where you apply.",
      coverTitle: "What we cover",
      coverNote: "All central schemes, plus state schemes for Punjab. More states coming soon.",
      privacyTitle: "Your answers stay with you",
      privacy: "Everything runs inside your browser. We don't store, send or sell your answers.",
      qOf: (a, b) => `Question ${a} of ${b}`,
      back: "Back", next: "Next", seeResults: "See my schemes",
      yes: "Yes", no: "No",
      q1: "Where do you live?", q1h: "State schemes depend on where you live.",
      state: "State / union territory", area: "Area", rural: "Village / rural", urban: "Town / city",
      q2: "How old are you?", q2h: "Many schemes have age limits.", years: "years",
      q3: "What is your gender?", q3h: "Some schemes are only for women and girls.",
      female: "Female", male: "Male", other: "Other",
      q4: "What is your family's total income?", q4h: "Add up the income of everyone in your household, from all sources.",
      perYear: "per year", perMonth: "per month", incomeIs: "Yearly family income",
      q5: "Which social category do you belong to?", q5h: "Some scholarships and loans are for specific categories.",
      gen: "General", obc: "OBC / BC", sc: "SC", st: "ST",
      minority: "I belong to a minority community (Muslim, Sikh, Christian, Buddhist, Jain or Parsi)",
      q6: "What do you do?", q6h: "Pick all that apply.",
      occ: {
        student: "Student", farmer: "Farmer", worker: "Daily wage / domestic / construction / gig worker",
        vendor: "Street vendor", artisan: "Artisan or craftsperson (tailor, carpenter, potter…)",
        business: "Run or want to start a small business", private: "Salaried job (private)", govt: "Government job",
        homemaker: "Homemaker", unemployed: "Looking for work", retired: "Retired",
      },
      studentLevel: "What are you studying?",
      levels: { school1to8: "Class 1–8", school9to10: "Class 9–10", school11to12: "Class 11–12", diploma: "Diploma / ITI", ug: "Graduation", pg: "Post-graduation" },
      technical: "Is it a technical course (engineering, pharmacy, architecture, management) approved by AICTE?",
      marks80: "Did you score in the top 20% of your board in Class 12 (roughly 80%+)?",
      ownsLand: "Does your family own farm land?",
      smallFarm: "Is it 2 hectares (about 5 acres) or less?",
      q7: "Do any of these apply to you or your family?", q7h: "Pick all that apply, or skip.",
      sits: {
        ration: "We have a ration card (NFSA / BPL / Antyodaya)",
        disability: "Someone has a disability",
        widow: "I am a widow",
        pregnant: "I am pregnant or had a baby recently",
        daughter10: "We have a daughter under 10",
        daughterMarriage: "A daughter is getting married soon",
        noPucca: "We don't own a pucca house",
        noLPG: "We don't have an LPG gas connection",
        roof: "We own a house with a roof (for solar panels)",
      },
      q8: "A few last checks", q8h: "These rule some schemes in or out.",
      taxpayer: "Do you pay income tax?",
      pf: "Do you get PF (EPF) or ESIC from your job?",
      govtFamily: "Is anyone in your family a government employee?",
      resultsTitle: (n) => n === 1 ? "You may be eligible for 1 scheme" : `You may be eligible for ${n} schemes`,
      resultsNone: "We couldn't find a match yet",
      resultsNoneSub: "Try changing an answer, or check myscheme.gov.in for the full list of schemes.",
      perYearCash: "a year in cash benefits", oneTime: "in one-time help", cover: "of health & insurance cover",
      likely: "Likely eligible", likelySub: "You meet every rule we can check.",
      maybe: "Worth checking", maybeSub: "You meet the basic rules, but the final decision depends on government lists or details we can't check.",
      all: "All",
      whoFor: "Who it's for", howApply: "How to apply", docsNeeded: "Documents you'll need",
      applyBtn: "Apply on official site", sourceBtn: "Source", central: "Central", PB: "Punjab",
      docsTitle: "Your document checklist", docsSub: "Keep these ready. They cover every scheme marked \"Likely eligible\".",
      share: "Share on WhatsApp", print: "Save / print", edit: "Change answers", restart: "Start over",
      shareText: (n) => `I just found ${n} government schemes I may be eligible for on SchemeSaathi. Check yours in 2 minutes:`,
      required: "Please answer this question to continue.",
      ageInvalid: "Please enter an age between 1 and 110.",
      incomeInvalid: "Please enter your family income (0 if none).",
      details: "Details", hide: "Hide",
    },
    hi: {
      footer: "स्कीमसाथी एक स्वतंत्र छात्र परियोजना है, सरकारी वेबसाइट नहीं। यहाँ दिखाई गई पात्रता केवल मार्गदर्शन है; अंतिम निर्णय योजना चलाने वाला विभाग करता है। नियम दिसंबर 2026 में जाँचे गए।",
      eyebrow: "मुफ़्त · हर भारतीय परिवार के लिए",
      trust1: "हमेशा मुफ़्त", trust2: "हिंदी में भी", trust3: "केवल आधिकारिक लिंक",
      previewHead: "आपके नतीजे कुछ ऐसे दिख सकते हैं",
      pillYear: "/वर्ष", pillOnce: "एकमुश्त", pillCover: "कवर",
      heroTitle: "जिन सरकारी योजनाओं पर आपका हक़ है, उन्हें खोजें।",
      heroSub: "छात्रवृत्ति, पेंशन, मुफ़्त इलाज, किसान सहायता, व्यवसाय ऋण और बहुत कुछ। 8 आसान सवालों के जवाब दें और देखें कि आप किन योजनाओं के पात्र हो सकते हैं।",
      start: "मेरी योजनाएँ खोजें",
      resume: "जहाँ छोड़ा था, वहीं से शुरू करें",
      stat1: "योजनाएँ जाँची जाती हैं", stat2: "मिनट", stat3: "साइन-अप ज़रूरी", stat3v: "नहीं",
      stat4: "डेटा फ़ोन से बाहर जाता है", stat4v: "नहीं",
      howTitle: "यह कैसे काम करता है",
      how1t: "8 सवालों के जवाब दें", how1: "आपकी उम्र, आय, काम और परिवार के बारे में। नाम, फ़ोन नंबर या आधार नहीं।",
      how2t: "अपनी योजनाएँ देखें", how2: "क्या मिलेगा, किसके लिए है, और कौन से कागज़ चाहिए।",
      how3t: "आधिकारिक साइट पर आवेदन करें", how3: "हर योजना सरकारी पोर्टल से जुड़ी है जहाँ आप आवेदन करते हैं।",
      coverTitle: "हम क्या शामिल करते हैं",
      coverNote: "सभी केंद्रीय योजनाएँ, साथ में पंजाब की राज्य योजनाएँ। जल्द ही और राज्य।",
      privacyTitle: "आपके जवाब आपके पास ही रहते हैं",
      privacy: "सब कुछ आपके ब्राउज़र में चलता है। हम आपके जवाब न सहेजते हैं, न भेजते हैं, न बेचते हैं।",
      qOf: (a, b) => `सवाल ${a} / ${b}`,
      back: "पीछे", next: "आगे", seeResults: "मेरी योजनाएँ देखें",
      yes: "हाँ", no: "नहीं",
      q1: "आप कहाँ रहते हैं?", q1h: "राज्य की योजनाएँ आपके निवास पर निर्भर करती हैं।",
      state: "राज्य / केंद्र शासित प्रदेश", area: "क्षेत्र", rural: "गाँव / ग्रामीण", urban: "कस्बा / शहर",
      q2: "आपकी उम्र क्या है?", q2h: "कई योजनाओं में आयु सीमा होती है।", years: "वर्ष",
      q3: "आपका लिंग क्या है?", q3h: "कुछ योजनाएँ केवल महिलाओं और बेटियों के लिए हैं।",
      female: "महिला", male: "पुरुष", other: "अन्य",
      q4: "आपके परिवार की कुल आय कितनी है?", q4h: "घर के सभी सदस्यों की सभी स्रोतों से आय जोड़ें।",
      perYear: "प्रति वर्ष", perMonth: "प्रति माह", incomeIs: "परिवार की वार्षिक आय",
      q5: "आप किस सामाजिक वर्ग से हैं?", q5h: "कुछ छात्रवृत्तियाँ और ऋण विशेष वर्गों के लिए हैं।",
      gen: "सामान्य", obc: "ओबीसी / बीसी", sc: "अनुसूचित जाति", st: "अनुसूचित जनजाति",
      minority: "मैं अल्पसंख्यक समुदाय से हूँ (मुस्लिम, सिख, ईसाई, बौद्ध, जैन या पारसी)",
      q6: "आप क्या करते हैं?", q6h: "जो भी लागू हों, सब चुनें।",
      occ: {
        student: "छात्र / छात्रा", farmer: "किसान", worker: "दिहाड़ी / घरेलू / निर्माण / गिग कामगार",
        vendor: "रेहड़ी-पटरी विक्रेता", artisan: "कारीगर (दर्ज़ी, बढ़ई, कुम्हार…)",
        business: "छोटा व्यवसाय चलाते हैं या शुरू करना चाहते हैं", private: "नौकरी (प्राइवेट)", govt: "सरकारी नौकरी",
        homemaker: "गृहिणी", unemployed: "काम की तलाश में", retired: "सेवानिवृत्त",
      },
      studentLevel: "आप क्या पढ़ रहे हैं?",
      levels: { school1to8: "कक्षा 1–8", school9to10: "कक्षा 9–10", school11to12: "कक्षा 11–12", diploma: "डिप्लोमा / आईटीआई", ug: "स्नातक", pg: "स्नातकोत्तर" },
      technical: "क्या यह एआईसीटीई-मान्य तकनीकी कोर्स (इंजीनियरिंग, फ़ार्मेसी, आर्किटेक्चर, मैनेजमेंट) है?",
      marks80: "क्या कक्षा 12 में आप अपने बोर्ड के शीर्ष 20% में थे (लगभग 80%+)?",
      ownsLand: "क्या आपके परिवार के पास खेती की ज़मीन है?",
      smallFarm: "क्या यह 2 हेक्टेयर (लगभग 5 एकड़) या उससे कम है?",
      q7: "क्या इनमें से कुछ आप या आपके परिवार पर लागू होता है?", q7h: "जो भी लागू हों, सब चुनें, या छोड़ दें।",
      sits: {
        ration: "हमारे पास राशन कार्ड है (NFSA / बीपीएल / अंत्योदय)",
        disability: "परिवार में कोई दिव्यांग है",
        widow: "मैं विधवा हूँ",
        pregnant: "मैं गर्भवती हूँ या हाल ही में बच्चा हुआ है",
        daughter10: "हमारी 10 साल से कम उम्र की बेटी है",
        daughterMarriage: "बेटी की शादी जल्द होने वाली है",
        noPucca: "हमारे पास अपना पक्का मकान नहीं है",
        noLPG: "हमारे पास एलपीजी गैस कनेक्शन नहीं है",
        roof: "हमारा अपना मकान है जिसकी छत है (सोलर के लिए)",
      },
      q8: "आख़िरी कुछ सवाल", q8h: "इनसे कुछ योजनाओं की पात्रता तय होती है।",
      taxpayer: "क्या आप आयकर देते हैं?",
      pf: "क्या आपकी नौकरी में PF (EPF) या ESIC कटता है?",
      govtFamily: "क्या आपके परिवार में कोई सरकारी कर्मचारी है?",
      resultsTitle: (n) => `आप ${n} योजनाओं के पात्र हो सकते हैं`,
      resultsNone: "अभी कोई योजना नहीं मिली",
      resultsNoneSub: "कोई जवाब बदलकर देखें, या सभी योजनाओं के लिए myscheme.gov.in देखें।",
      perYearCash: "प्रति वर्ष नकद लाभ", oneTime: "एकमुश्त सहायता", cover: "स्वास्थ्य और बीमा कवर",
      likely: "संभवतः पात्र", likelySub: "आप उन सभी नियमों पर खरे उतरते हैं जिन्हें हम जाँच सकते हैं।",
      maybe: "जाँचने लायक", maybeSub: "आप बुनियादी नियमों पर खरे हैं, पर अंतिम निर्णय सरकारी सूचियों या ऐसी जानकारी पर निर्भर है जिसे हम नहीं जाँच सकते।",
      all: "सभी",
      whoFor: "किसके लिए", howApply: "आवेदन कैसे करें", docsNeeded: "ज़रूरी कागज़",
      applyBtn: "आधिकारिक साइट पर आवेदन करें", sourceBtn: "स्रोत", central: "केंद्र", PB: "पंजाब",
      docsTitle: "आपकी कागज़ों की सूची", docsSub: "इन्हें तैयार रखें। ये \"संभवतः पात्र\" वाली सभी योजनाओं के लिए हैं।",
      share: "व्हाट्सऐप पर भेजें", print: "सहेजें / प्रिंट करें", edit: "जवाब बदलें", restart: "फिर से शुरू करें",
      shareText: (n) => `मैंने स्कीमसाथी पर ${n} सरकारी योजनाएँ खोजीं जिनका मैं पात्र हो सकता/सकती हूँ। आप भी 2 मिनट में देखें:`,
      required: "आगे बढ़ने के लिए कृपया इस सवाल का जवाब दें।",
      ageInvalid: "कृपया 1 से 110 के बीच उम्र लिखें।",
      incomeInvalid: "कृपया परिवार की आय लिखें (कोई आय न हो तो 0)।",
      details: "विवरण", hide: "छिपाएँ",
    },
  };

  const STATES = [
    ["PB", "Punjab", "पंजाब"], ["AN", "Andaman & Nicobar", "अंडमान और निकोबार"], ["AP", "Andhra Pradesh", "आंध्र प्रदेश"],
    ["AR", "Arunachal Pradesh", "अरुणाचल प्रदेश"], ["AS", "Assam", "असम"], ["BR", "Bihar", "बिहार"], ["CH", "Chandigarh", "चंडीगढ़"],
    ["CG", "Chhattisgarh", "छत्तीसगढ़"], ["DN", "Dadra & Nagar Haveli and Daman & Diu", "दादरा और नगर हवेली और दमन और दीव"],
    ["DL", "Delhi", "दिल्ली"], ["GA", "Goa", "गोवा"], ["GJ", "Gujarat", "गुजरात"], ["HR", "Haryana", "हरियाणा"],
    ["HP", "Himachal Pradesh", "हिमाचल प्रदेश"], ["JK", "Jammu & Kashmir", "जम्मू और कश्मीर"], ["JH", "Jharkhand", "झारखंड"],
    ["KA", "Karnataka", "कर्नाटक"], ["KL", "Kerala", "केरल"], ["LA", "Ladakh", "लद्दाख"], ["LD", "Lakshadweep", "लक्षद्वीप"],
    ["MP", "Madhya Pradesh", "मध्य प्रदेश"], ["MH", "Maharashtra", "महाराष्ट्र"], ["MN", "Manipur", "मणिपुर"],
    ["ML", "Meghalaya", "मेघालय"], ["MZ", "Mizoram", "मिज़ोरम"], ["NL", "Nagaland", "नागालैंड"], ["OD", "Odisha", "ओडिशा"],
    ["PY", "Puducherry", "पुडुचेरी"], ["RJ", "Rajasthan", "राजस्थान"], ["SK", "Sikkim", "सिक्किम"], ["TN", "Tamil Nadu", "तमिलनाडु"],
    ["TS", "Telangana", "तेलंगाना"], ["TR", "Tripura", "त्रिपुरा"], ["UP", "Uttar Pradesh", "उत्तर प्रदेश"],
    ["UK", "Uttarakhand", "उत्तराखंड"], ["WB", "West Bengal", "पश्चिम बंगाल"],
  ];

  // ------------------------------------------------------------------ state
  const STORE_KEY = "schemesaathi:v1";
  const load = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: fine */ } };

  const saved = load(STORE_KEY, {});
  let lang = saved.lang || "en";
  let answers = saved.answers || {};
  let step = 0;          // 0 = home, 1..8 = questions, 9 = results
  let filter = "all";
  let incomeMode = "year";
  const persist = () => save(STORE_KEY, { lang, answers });

  const t = (k) => T[lang][k];
  const L = (obj) => obj[lang] || obj.en;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const short = (n) => n >= 100000 ? `₹${(n / 100000).toLocaleString("en-IN", { maximumFractionDigits: 1 })} ${lang === "hi" ? "लाख" : "lakh"}` : rupees(n);

  // ------------------------------------------------------------------ building blocks
  // Pictures next to answers make the questions quicker to scan, and easier for people who don't read easily.
  const ICONS = {
    area: { rural: "🏡", urban: "🏙️" },
    gender: { f: "👩", m: "👨", o: "🧑" },
    occ: { student: "🎓", farmer: "🌾", worker: "👷", vendor: "🛒", artisan: "🧵", business: "🏪", private: "💼",
      govt: "🏛️", homemaker: "🏠", unemployed: "🔍", retired: "🧓" },
    sit: { ration: "🍚", disability: "♿", widow: "🕊️", pregnant: "🤰", daughter10: "👧", daughterMarriage: "💍",
      noPucca: "🛖", noLPG: "🔥", roof: "☀️" },
  };
  const choice = (name, value, label, selected, multi = false) => {
    const icon = ICONS[name] && ICONS[name][value];
    return `<button type="button" class="choice${multi ? " multi" : ""}${icon ? " has-icon" : ""}" data-field="${name}" data-value="${value}" aria-pressed="${selected ? "true" : "false"}">
       ${icon ? `<span class="c-icon" aria-hidden="true">${icon}</span>` : ""}<span class="c-label">${esc(label)}</span><span class="tick" aria-hidden="true"></span></button>`;
  };

  const yesNo = (name) => `
    <div class="yn" role="group" aria-label="${esc(t(name))}">
      <p class="yn-q">${esc(t(name))}</p>
      <div class="yn-row">
        ${choice(name, "true", t("yes"), answers[name] === true)}
        ${choice(name, "false", t("no"), answers[name] === false)}
      </div>
    </div>`;

  const QUESTIONS = [
    { // 1 location
      title: "q1", help: "q1h",
      body: () => `
        <label class="field"><span>${t("state")}</span>
          <select data-input="state">
            <option value="">—</option>
            ${STATES.map(([c, en, hi]) => `<option value="${c}" ${answers.state === c ? "selected" : ""}>${lang === "hi" ? hi : en}</option>`).join("")}
          </select></label>
        <p class="field-label">${t("area")}</p>
        <div class="grid2 big-choices">${choice("area", "rural", t("rural"), answers.area === "rural")}${choice("area", "urban", t("urban"), answers.area === "urban")}</div>`,
      valid: () => answers.state && answers.area,
    },
    { // 2 age
      title: "q2", help: "q2h",
      body: () => `
        <div class="age">
          <button type="button" class="step-btn" data-age="-1" aria-label="−1">−</button>
          <input data-input="age" type="number" inputmode="numeric" min="1" max="110" value="${answers.age ?? ""}" placeholder="25" aria-label="${t("q2")}">
          <button type="button" class="step-btn" data-age="1" aria-label="+1">+</button>
          <span class="unit">${t("years")}</span>
        </div>`,
      valid: () => answers.age >= 1 && answers.age <= 110, error: "ageInvalid",
    },
    { // 3 gender
      title: "q3", help: "q3h",
      body: () => `<div class="grid3">${["f", "m", "o"].map((g) => choice("gender", g, t({ f: "female", m: "male", o: "other" }[g]), answers.gender === g)).join("")}</div>`,
      valid: () => !!answers.gender, auto: true,
    },
    { // 4 income
      title: "q4", help: "q4h",
      body: () => {
        const shown = answers.income == null ? "" : (incomeMode === "month" ? Math.round(answers.income / 12) : answers.income);
        const chips = [50000, 100000, 200000, 300000, 500000, 800000, 1200000];
        return `
        <div class="seg" role="group">
          <button type="button" data-mode="year" aria-pressed="${incomeMode === "year"}">${t("perYear")}</button>
          <button type="button" data-mode="month" aria-pressed="${incomeMode === "month"}">${t("perMonth")}</button>
        </div>
        <div class="money-input"><span>₹</span>
          <input data-input="income" type="number" inputmode="numeric" min="0" step="1000" value="${shown}" placeholder="0" aria-label="${t("q4")}">
        </div>
        <div class="chips">${chips.map((c) => `<button type="button" class="chip" data-income="${c}" aria-pressed="${answers.income === c}">${short(c)}</button>`).join("")}</div>
        <p class="income-readout" aria-live="polite">${answers.income != null ? `${t("incomeIs")}: <b>${rupees(answers.income)}</b>` : "&nbsp;"}</p>`;
      },
      valid: () => typeof answers.income === "number" && answers.income >= 0, error: "incomeInvalid",
    },
    { // 5 category
      title: "q5", help: "q5h",
      body: () => `
        <div class="grid2">${["gen", "obc", "sc", "st"].map((c) => choice("category", c, t(c), answers.category === c)).join("")}</div>
        <div class="stack mt">${choice("minority", "toggle", t("minority"), !!answers.minority, true)}</div>`,
      valid: () => !!answers.category,
    },
    { // 6 occupation + follow-ups
      title: "q6", help: "q6h",
      body: () => {
        const occ = answers.occ || [];
        // Follow-up questions appear right under the option that triggers them.
        const follow = (k) => {
          if (k === "student" && occ.includes("student")) {
            const lv = answers.studentLevel;
            return `<div class="follow"><p class="field-label">${t("studentLevel")}</p>
              <div class="grid2">${Object.keys(T.en.levels).map((l) => choice("studentLevel", l, t("levels")[l], lv === l)).join("")}</div>
              ${lv === "diploma" || lv === "ug" ? yesNo("technical") : ""}
              ${lv === "ug" || lv === "pg" ? yesNo("marks80") : ""}</div>`;
          }
          if (k === "farmer" && occ.includes("farmer")) {
            return `<div class="follow">${yesNo("ownsLand")}${answers.ownsLand ? yesNo("smallFarm") : ""}</div>`;
          }
          return "";
        };
        return `<div class="stack two">${Object.keys(T.en.occ).map((k) => choice("occ", k, t("occ")[k], occ.includes(k), true) + follow(k)).join("")}</div>`;
      },
      valid: () => (answers.occ || []).length > 0 && (!(answers.occ || []).includes("student") || !!answers.studentLevel),
    },
    { // 7 situations
      title: "q7", help: "q7h",
      body: () => `<div class="stack two">${Object.keys(T.en.sits).map((k) => choice("sit", k, t("sits")[k], (answers.sit || []).includes(k), true)).join("")}</div>`,
      valid: () => true,
    },
    { // 8 last checks
      title: "q8", help: "q8h",
      body: () => `${yesNo("taxpayer")}${yesNo("pf")}${yesNo("govtFamily")}`,
      valid: () => [answers.taxpayer, answers.pf, answers.govtFamily].every((v) => typeof v === "boolean"),
    },
  ];
  const N = QUESTIONS.length;

  // ------------------------------------------------------------------ screens
  // Short "what you get" label shown as a pill on cards and in the hero preview.
  function pill(s, p) {
    const v = (x) => (typeof x === "function" ? x(p || {}) : x || 0);
    if (v(s.money.yearly)) return `${short(v(s.money.yearly))}${t("pillYear")}`;
    if (v(s.money.once)) return `${short(v(s.money.once))} ${t("pillOnce")}`;
    if (v(s.money.cover)) return `${short(v(s.money.cover))} ${t("pillCover")}`;
    return "";
  }

  function renderHome() {
    const counts = {};
    SCHEMES.forEach((s) => { counts[s.cat] = (counts[s.cat] || 0) + 1; });
    const cats = Object.entries(CATEGORIES).map(([k, c]) =>
      `<li class="tile" data-cat="${k}"><span class="tile-icon" aria-hidden="true">${c.icon}</span>
         <span class="tile-name">${esc(L(c))}</span><span class="tile-count">${counts[k] || 0}</span></li>`).join("");
    const canResume = Object.keys(answers).length > 0;
    const preview = ["pragati", "pm-kisan", "pb-mmsy"].map((id, i) => {
      const s = SCHEMES.find((x) => x.id === id);
      return `<div class="mini mini-${i + 1}" data-cat="${s.cat}">
        <span class="mini-icon">${CATEGORIES[s.cat].icon}</span>
        <div><b>${esc(L(s.name))}</b><span class="mini-pill">${esc(pill(s, { category: "gen" }))}</span></div>
        <span class="mini-check" aria-hidden="true">✓</span></div>`;
    }).join("");
    app.innerHTML = `
      <section class="hero">
        <div class="hero-text">
          <p class="eyebrow"><span aria-hidden="true">🇮🇳</span> ${esc(t("eyebrow"))}</p>
          <h1>${esc(t("heroTitle"))}</h1>
          <p class="tagline">“Aapka haq, aap tak.”</p>
          <p class="lead">${esc(t("heroSub"))}</p>
          <div class="cta-row">
            <button type="button" class="btn primary big" data-action="start">${esc(t("start"))} <span aria-hidden="true">→</span></button>
            ${canResume ? `<button type="button" class="btn ghost" data-action="resume">${esc(t("resume"))}</button>` : ""}
          </div>
          <ul class="trust">
            <li>✓ ${esc(t("trust1"))}</li><li>✓ ${esc(t("trust2"))}</li><li>✓ ${esc(t("trust3"))}</li>
          </ul>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="preview">
            <p class="preview-head">${esc(t("previewHead"))}</p>
            <p class="preview-total"><b>₹56,000</b> ${esc(t("perYearCash"))}</p>
            ${preview}
          </div>
        </div>
      </section>
      <dl class="stats">
        <div><span aria-hidden="true">📋</span><dt>${SCHEMES.length}</dt><dd>${esc(t("stat1"))}</dd></div>
        <div><span aria-hidden="true">⏱️</span><dt>2</dt><dd>${esc(t("stat2"))}</dd></div>
        <div><span aria-hidden="true">🙅</span><dt>${esc(t("stat3v"))}</dt><dd>${esc(t("stat3"))}</dd></div>
        <div><span aria-hidden="true">🔒</span><dt>${esc(t("stat4v"))}</dt><dd>${esc(t("stat4"))}</dd></div>
      </dl>
      <section class="section">
        <h2>${esc(t("howTitle"))}</h2>
        <ol class="how">
          <li><b>1</b><span class="how-icon" aria-hidden="true">📝</span><h3>${esc(t("how1t"))}</h3><p>${esc(t("how1"))}</p></li>
          <li><b>2</b><span class="how-icon" aria-hidden="true">🎯</span><h3>${esc(t("how2t"))}</h3><p>${esc(t("how2"))}</p></li>
          <li><b>3</b><span class="how-icon" aria-hidden="true">🏛️</span><h3>${esc(t("how3t"))}</h3><p>${esc(t("how3"))}</p></li>
        </ol>
      </section>
      <section class="section">
        <h2>${esc(t("coverTitle"))}</h2>
        <p class="muted">${esc(t("coverNote"))}</p>
        <ul class="tiles">${cats}</ul>
      </section>
      <section class="privacy">
        <span class="privacy-icon" aria-hidden="true">🔒</span>
        <div><h2>${esc(t("privacyTitle"))}</h2><p>${esc(t("privacy"))}</p></div>
        <button type="button" class="btn light" data-action="start">${esc(t("start"))} →</button>
      </section>`;
  }

  function renderQuestion() {
    const q = QUESTIONS[step - 1];
    const last = step === N;
    app.innerHTML = `
      <section class="quiz">
        <div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${step}">
          <div style="width:${(step / N) * 100}%"></div>
        </div>
        <p class="qcount">${esc(t("qOf")(step, N))}</p>
        <h1 class="qtitle" tabindex="-1">${esc(t(q.title))}</h1>
        <p class="qhelp">${esc(t(q.help))}</p>
        <div class="qbody">${q.body()}</div>
        <p class="error" role="alert" hidden></p>
        <div class="nav">
          <button type="button" class="btn ghost" data-action="back">← ${esc(t("back"))}</button>
          <button type="button" class="btn primary" data-action="next">${esc(last ? t("seeResults") : t("next"))} →</button>
        </div>
      </section>`;
  }

  function profile() {
    return {
      state: answers.state, area: answers.area, age: Number(answers.age), gender: answers.gender, income: answers.income,
      category: answers.category, minority: !!answers.minority, occ: answers.occ || [], sit: answers.sit || [],
      studentLevel: answers.studentLevel, technical: !!answers.technical, marks80: !!answers.marks80,
      ownsLand: !!answers.ownsLand, smallFarm: !!answers.smallFarm,
      taxpayer: !!answers.taxpayer, pf: !!answers.pf, govtFamily: !!answers.govtFamily,
    };
  }

  function card(s, kind, p) {
    const c = CATEGORIES[s.cat];
    const amount = pill(s, p);
    return `
      <article class="card ${kind}" data-cat="${s.cat}">
        <div class="card-head">
          <span class="card-icon" aria-hidden="true">${c.icon}</span>
          <div class="card-title">
            <h3>${esc(L(s.name))}</h3>
            <p class="badges"><span class="badge ${s.level === "central" ? "central" : "state"}">${esc(t(s.level === "central" ? "central" : s.level))}</span>
              <span class="badge cat">${esc(L(c))}</span></p>
          </div>
          ${amount ? `<span class="amount">${esc(amount)}</span>` : ""}
        </div>
        <p class="benefit">${esc(L(s.benefit))}</p>
        <details>
          <summary><span class="open">${esc(t("details"))}</span><span class="close">${esc(t("hide"))}</span></summary>
          <h4>${esc(t("whoFor"))}</h4><p>${esc(L(s.who))}</p>
          <h4>${esc(t("howApply"))}</h4><p>${esc(L(s.apply))}</p>
          <h4>${esc(t("docsNeeded"))}</h4>
          <ul class="docs">${s.docs.map((d) => `<li>${esc(L(DOCS[d]))}</li>`).join("")}</ul>
        </details>
        <div class="card-actions">
          <a class="btn primary small" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(t("applyBtn"))} ↗</a>
          <a class="link" href="${esc(s.source)}" target="_blank" rel="noopener">${esc(t("sourceBtn"))}</a>
        </div>
      </article>`;
  }

  function renderResults() {
    const prof = profile();
    const r = match(prof);
    const total = r.likely.length + r.maybe.length;
    const usedCats = [...new Set([...r.likely, ...r.maybe].map((s) => s.cat))];
    if (filter !== "all" && !usedCats.includes(filter)) filter = "all";
    const show = (list) => list.filter((s) => filter === "all" || s.cat === filter);
    const docKeys = [...new Set(r.likely.flatMap((s) => s.docs))];

    const money = [
      r.totals.yearly ? `<div class="money"><span class="m-icon" aria-hidden="true">💰</span><b data-n="${r.totals.yearly}" data-fmt="full">${rupees(r.totals.yearly)}</b><span>${esc(t("perYearCash"))}</span></div>` : "",
      r.totals.once ? `<div class="money"><span class="m-icon" aria-hidden="true">🎁</span><b data-n="${r.totals.once}" data-fmt="short">${short(r.totals.once)}</b><span>${esc(t("oneTime"))}</span></div>` : "",
      r.totals.cover ? `<div class="money"><span class="m-icon" aria-hidden="true">🛡️</span><b data-n="${r.totals.cover}" data-fmt="short">${short(r.totals.cover)}</b><span>${esc(t("cover"))}</span></div>` : "",
    ].join("");

    const likelyList = show(r.likely), maybeList = show(r.maybe);
    app.innerHTML = `
      <section class="summary">
        <h1 tabindex="-1">${esc(total ? t("resultsTitle")(total) : t("resultsNone"))}</h1>
        ${total ? (money ? `<div class="moneys">${money}</div>` : "") : `<p>${esc(t("resultsNoneSub"))}</p>`}
        <div class="actions no-print">
          ${total ? `<a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(t("shareText")(total) + " " + location.href.split("#")[0])}" target="_blank" rel="noopener">${esc(t("share"))}</a>
          <button type="button" class="btn ghost" data-action="print">${esc(t("print"))}</button>` : ""}
          <button type="button" class="btn ghost" data-action="edit">${esc(t("edit"))}</button>
          <button type="button" class="btn ghost" data-action="restart">${esc(t("restart"))}</button>
        </div>
      </section>
      ${usedCats.length > 1 ? `<div class="filters no-print" role="group">
        <button type="button" class="chip" data-filter="all" aria-pressed="${filter === "all"}">${esc(t("all"))} (${total})</button>
        ${usedCats.map((c) => `<button type="button" class="chip" data-filter="${c}" aria-pressed="${filter === c}">${CATEGORIES[c].icon} ${esc(L(CATEGORIES[c]))}</button>`).join("")}
      </div>` : ""}
      ${likelyList.length ? `<section class="group"><h2><span class="dot likely"></span>${esc(t("likely"))} <small>${likelyList.length}</small></h2>
        <p class="muted">${esc(t("likelySub"))}</p><div class="cards">${likelyList.map((s) => card(s, "likely", prof)).join("")}</div></section>` : ""}
      ${maybeList.length ? `<section class="group"><h2><span class="dot maybe"></span>${esc(t("maybe"))} <small>${maybeList.length}</small></h2>
        <p class="muted">${esc(t("maybeSub"))}</p><div class="cards">${maybeList.map((s) => card(s, "maybe", prof)).join("")}</div></section>` : ""}
      ${docKeys.length ? `<section class="panel docs-panel"><h2>${esc(t("docsTitle"))}</h2><p class="muted">${esc(t("docsSub"))}</p>
        <ul class="checklist">${docKeys.map((d) => `<li><label><input type="checkbox"> ${esc(L(DOCS[d]))}</label></li>`).join("")}</ul></section>` : ""}`;
  }

  function render(focus = true) {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    if (!focus) app.classList.remove("enter"); // re-renders after a tap must not replay the entrance animation
    if (step === 0) renderHome();
    else if (step <= N) renderQuestion();
    else renderResults();
    if (focus) {
      const h = app.querySelector("h1");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
      // Gentle entrance animation, only when moving to a new screen (not on every tap).
      app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
      if (step > N) countUp();
    }
  }

  // Results totals count up from zero: a small moment of delight when people see what they may get.
  function countUp() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    app.querySelectorAll("[data-n]").forEach((el) => {
      const target = Number(el.dataset.n), fmt = el.dataset.fmt === "short" ? short : rupees, t0 = performance.now(), dur = 900;
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(k < 1 ? Math.round((target * eased) / 1000) * 1000 : target);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  const go = (s) => { step = s; render(); };
  const showError = (key) => { const e = app.querySelector(".error"); if (e) { e.textContent = t(key); e.hidden = false; } };

  // ------------------------------------------------------------------ events
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("button, a");
    if (!el) return;

    if (el.dataset.lang) { lang = el.dataset.lang; persist(); render(false); return; }

    const action = el.dataset.action;
    if (action) {
      ev.preventDefault();
      if (action === "home") return go(0);
      if (action === "start") { answers = {}; persist(); return go(1); }
      if (action === "resume") return go(QUESTIONS.every((q) => q.valid()) ? N + 1 : 1);
      if (action === "back") return go(step - 1);
      if (action === "next") {
        const q = QUESTIONS[step - 1];
        if (!q.valid()) return showError(q.error || "required");
        return go(step + 1);
      }
      if (action === "edit") return go(1);
      if (action === "restart") { answers = {}; filter = "all"; persist(); return go(0); }
      if (action === "print") return window.print();
    }

    if (el.dataset.field) {
      const f = el.dataset.field, v = el.dataset.value;
      if (f === "occ" || f === "sit") {
        const set = new Set(answers[f] || []);
        set.has(v) ? set.delete(v) : set.add(v);
        answers[f] = [...set];
      } else if (f === "minority") {
        answers.minority = !answers.minority;
      } else if (v === "true" || v === "false") {
        answers[f] = v === "true";
      } else {
        answers[f] = v;
      }
      persist();
      const q = QUESTIONS[step - 1];
      if (q && q.auto && q.valid()) return go(step + 1);
      const y = window.scrollY; render(false); window.scrollTo(0, y);
      return;
    }

    if (el.dataset.age) {
      const cur = Number(answers.age) || 25;
      answers.age = Math.min(110, Math.max(1, cur + Number(el.dataset.age)));
      persist(); render(false); return;
    }
    if (el.dataset.income) { answers.income = Number(el.dataset.income); persist(); render(false); return; }
    if (el.dataset.mode) { incomeMode = el.dataset.mode; render(false); app.querySelector('[data-input="income"]')?.focus(); return; }
    if (el.dataset.filter) { filter = el.dataset.filter; render(false); return; }
  });

  document.addEventListener("input", (ev) => {
    const el = ev.target;
    if (!el.dataset || !el.dataset.input) return;
    const f = el.dataset.input;
    if (f === "state") { answers.state = el.value || undefined; }
    if (f === "age") { answers.age = el.value === "" ? undefined : Number(el.value); }
    if (f === "income") {
      if (el.value === "") answers.income = undefined;
      else answers.income = Math.max(0, Number(el.value)) * (incomeMode === "month" ? 12 : 1);
      const out = app.querySelector(".income-readout");
      if (out) out.innerHTML = answers.income != null ? `${t("incomeIs")}: <b>${rupees(answers.income)}</b>` : "&nbsp;";
      app.querySelectorAll("[data-income]").forEach((c) => c.setAttribute("aria-pressed", String(Number(c.dataset.income) === answers.income)));
    }
    persist();
    const e = app.querySelector(".error"); if (e) e.hidden = true;
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && ev.target.matches && ev.target.matches("input[data-input]")) {
      ev.preventDefault();
      app.querySelector('[data-action="next"]')?.click();
    }
  });

  // Open every card's details when printing, so the saved PDF has the full information.
  window.addEventListener("beforeprint", () => app.querySelectorAll("details").forEach((d) => d.setAttribute("open", "")));

  render(false);
})();
