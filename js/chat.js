/**
 * SchemeSathi - Bilingual AI Sahayak Chat Module
 * Works 100% offline with smart contextual scheme explanations,
 * plus optional user-supplied OpenAI or Gemini API key for live LLM answers.
 */
window.ChatModule = (function () {
  const API_STORAGE_KEY = "schemesathi_api_key";

  function getSavedApiKey() {
    return localStorage.getItem(API_STORAGE_KEY) || "";
  }

  function saveApiKey(key) {
    if (key && key.trim()) {
      localStorage.setItem(API_STORAGE_KEY, key.trim());
    } else {
      localStorage.removeItem(API_STORAGE_KEY);
    }
  }

  /**
   * Smart offline response generator that matches scheme names or keywords in EN/HI.
   */
  function generateOfflineReply(query, lang, schemes, activeScheme = null) {
    const q = query.toLowerCase();
    const target =
      activeScheme ||
      schemes.find(
        (s) =>
          q.includes(s.id.replace(/-/g, " ")) ||
          q.includes(s.name.en.toLowerCase().split(" ")[0]) ||
          q.includes(s.name.hi.split(" ")[0])
      );

    if (target) {
      const docsList = target.documents.map((d) => d[lang]).join(", ");
      if (lang === "hi") {
        return `**${target.name.hi}**\n• लाभ: ${target.benefitLabel.hi}\n• सरल विवरण: ${target.summary.hi}\n• आवश्यक दस्तावेज़: ${docsList}\n• आवेदन पोर्टल: ${target.applyUrl}`;
      }
      return `**${target.name.en}**\n• Benefit: ${target.benefitLabel.en}\n• Simple Explanation: ${target.summary.en}\n• Documents Needed: ${docsList}\n• Apply Online: ${target.applyUrl}`;
    }

    if (q.includes("document") || q.includes("दस्तावेज़") || q.includes("कागज")) {
      return lang === "hi"
        ? "अधिकांश योजनाओं के लिए आधार कार्ड, बैंक पासबुक (आधार से लिंक), आय/जाति प्रमाणपत्र और राशन कार्ड की आवश्यकता होती है। किसी भी योजना कार्ड पर 'दस्तावेज़ सूची' बटन दबाएं!"
        : "Most central schemes require Aadhaar Card, Aadhaar-seeded Bank Passbook, Income/Caste Certificate, and Ration Card. Click 'Document Checklist' on any scheme card to track yours!";
    }

    if (q.includes("apply") || q.includes("आवेदन") || q.includes("कैसे")) {
      return lang === "hi"
        ? "आप किसी भी योजना कार्ड पर 'आधिकारिक पोर्टल' बटन दबाकर सीधे सरकारी वेबसाइट (जैसे myscheme.gov.in या pmkisan.gov.in) पर जा सकते हैं, या नजदीकी CSC (जन सेवा केंद्र) से आवेदन कर सकते हैं।"
        : "Click 'Official Portal' on any matched scheme card to apply directly on the official .gov.in website, or visit your nearest Common Service Centre (CSC) with your document checklist.";
    }

    return lang === "hi"
      ? "नमस्ते! मैं स्कीमसाथी AI सहायक हूँ। आप किसी भी योजना (जैसे पीएम-किसान, आयुष्मान भारत, उज्ज्वला, मुद्रा लोन) के नाम लिखकर या किसी योजना कार्ड पर 'सरल भाषा में समझें' दबाकर जानकारी पा सकते हैं।"
      : "Namaste! I am SchemeSathi AI Sahayak. Ask me about any scheme (e.g., PM-KISAN, Ayushman Bharat, Mudra, Scholarships) or click 'Explain Simply' on any matched scheme card!";
  }

  /**
   * Optional Live LLM call (supports OpenAI 'sk-...' or Gemini 'AIza...' keys).
   */
  async function askLiveLLM(query, apiKey, lang, activeScheme) {
    const context = activeScheme
      ? `Focus on scheme: ${activeScheme.name.en} (${activeScheme.benefitLabel.en}). Summary: ${activeScheme.summary.en}.`
      : "Help an Indian citizen understand government schemes in very simple language.";
    const prompt = `${context}\nRespond in ${lang === "hi" ? "simple Hindi (Devanagari)" : "simple English"} in 3-5 short bullet points.\nUser question: ${query}`;

    // Gemini API Key format
    if (apiKey.startsWith("AIza")) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );
      if (!res.ok) throw new Error("Gemini API error");
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    // OpenAI-compatible API Key format
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 280
      })
    });
    if (!res.ok) throw new Error("OpenAI API error");
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || "";
  }

  async function getReply(query, lang, schemes, activeScheme = null) {
    const apiKey = getSavedApiKey();
    if (apiKey) {
      try {
        const live = await askLiveLLM(query, apiKey, lang, activeScheme);
        if (live) return live;
      } catch (err) {
        // Fallback cleanly to offline mode on network/key error
        console.warn("Live LLM fallback to offline:", err.message);
      }
    }
    return generateOfflineReply(query, lang, schemes, activeScheme);
  }

  return { getSavedApiKey, saveApiKey, getReply };
})();
