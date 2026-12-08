/**
 * SchemeSathi - Web Speech API Voice Module
 * Supports bilingual voice input (SpeechRecognition) & voice output (SpeechSynthesis) in en-IN and hi-IN.
 */
window.VoiceModule = (function () {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;

  function isSupported() {
    return Boolean(SpeechRecognition);
  }

  function speak(text, lang = "en") {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "hi" ? "hi-IN" : "en-IN";
    utter.rate = 0.96;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  }

  function startListening(lang = "en", { onStart, onResult, onError, onEnd } = {}) {
    if (!SpeechRecognition) {
      if (onError) onError("unsupported");
      return;
    }
    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = lang === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      if (onStart) onStart();
    };

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (onResult) onResult(transcript);
    };

    recognition.onerror = (event) => {
      if (onError) onError(event.error || "unknown");
    };

    recognition.onend = () => {
      isListening = false;
      if (onEnd) onEnd();
    };

    recognition.start();
  }

  function stopListening() {
    if (recognition && isListening) {
      recognition.stop();
    }
  }

  /**
   * Parse spoken English or Hindi transcript into structured wizard updates.
   * Example: "I am a 32 year old farmer" -> { age: 32, occupation: "farmer" }
   */
  function parseVoiceAnswer(transcript, currentStepId) {
    const text = transcript.toLowerCase();
    const updates = {};

    // Extract age if numeric
    const ageMatch = text.match(/\b(\d{1,2})\b/);
    if (ageMatch && (currentStepId === "age" || text.includes("year") || text.includes("साल") || text.includes("उम्र"))) {
      const parsedAge = parseInt(ageMatch[1], 10);
      if (parsedAge >= 0 && parsedAge <= 100) updates.age = parsedAge;
    }

    // Occupation keywords (EN + HI)
    if (text.includes("farmer") || text.includes("kisan") || text.includes("किसान") || text.includes("खेती")) {
      updates.occupation = "farmer";
    } else if (text.includes("student") || text.includes("study") || text.includes("छात्र") || text.includes("पढ़ाई")) {
      updates.occupation = "student";
    } else if (text.includes("vendor") || text.includes("business") || text.includes("artisan") || text.includes("self") || text.includes("व्यापार") || text.includes("दुकान") || text.includes("कारीगर")) {
      updates.occupation = "self_employed";
    } else if (text.includes("salaried") || text.includes("job") || text.includes("नौकरी")) {
      updates.occupation = "salaried";
    } else if (text.includes("unemployed") || text.includes("बेरोजगार")) {
      updates.occupation = "unemployed";
    } else if (text.includes("homemaker") || text.includes("housewife") || text.includes("गृहिणी")) {
      updates.occupation = "homemaker";
    }

    // Gender keywords
    if (text.includes("female") || text.includes("woman") || text.includes("girl") || text.includes("महिला") || text.includes("औरत") || text.includes("लड़की")) {
      updates.gender = "female";
    } else if (text.includes("male") || text.includes("man") || text.includes("पुरुष") || text.includes("आदमी")) {
      updates.gender = "male";
    }

    // Category keywords
    if (text.includes("obc") || text.includes("ओबीसी")) updates.category = "obc";
    else if (text.includes("sc") || text.includes("scheduled caste") || text.includes("अनुसूचित जाति")) updates.category = "sc";
    else if (text.includes("st") || text.includes("scheduled tribe") || text.includes("अनुसूचित जनजाति")) updates.category = "st";
    else if (text.includes("ews") || text.includes("ईडब्ल्यूएस")) updates.category = "ews";
    else if (text.includes("minority") || text.includes("अल्पसंख्यक")) updates.category = "minority";
    else if (text.includes("general") || text.includes("सामान्य")) updates.category = "general";

    // Income keywords
    if (text.includes("below 1") || text.includes("under 1") || text.includes("एक लाख से कम")) updates.income = "lt1";
    else if (text.includes("2 lakh") || text.includes("two lakh") || text.includes("दो लाख")) updates.income = "1_25";
    else if (text.includes("5 lakh") || text.includes("five lakh") || text.includes("पांच लाख")) updates.income = "25_5";
    else if (text.includes("8 lakh") || text.includes("eight lakh") || text.includes("आठ लाख")) updates.income = "5_8";

    return updates;
  }

  return { isSupported, speak, startListening, stopListening, parseVoiceAnswer };
})();
