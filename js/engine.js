/**
 * SchemeSathi - Rule-Based Eligibility Matching Engine
 * Evaluates user profile against central government schemes and computes match scores + benefit totals.
 */
window.SchemeEngine = (function () {
  const INCOME_CEILINGS = {
    lt1: 100000,
    "1_25": 250000,
    "25_5": 500000,
    "5_8": 800000,
    gt8: 1500000
  };

  /**
   * Match a user profile against the schemes dataset.
   * @param {Object} profile - { age, state, income, occupation, category, gender, special[] }
   * @param {Array} schemes - Array of scheme objects
   * @returns {Array} Matched schemes sorted by relevance & benefit value
   */
  function matchSchemes(profile, schemes) {
    const userAge = Number(profile.age) || 25;
    const userIncome = INCOME_CEILINGS[profile.income] || 250000;
    const userSpecial = Array.isArray(profile.special) ? profile.special : [];
    const results = [];

    for (const scheme of schemes) {
      const rules = scheme.eligibility || {};
      let eligible = true;
      let score = 75;

      // 1. Age check
      if (userAge < (rules.minAge ?? 0) || userAge > (rules.maxAge ?? 120)) {
        eligible = false;
      }

      // 2. Income ceiling check
      if (eligible && rules.maxIncome && userIncome > rules.maxIncome) {
        eligible = false;
      }

      // 3. Occupation check
      if (eligible && rules.occupations && !rules.occupations.includes("all")) {
        if (!rules.occupations.includes(profile.occupation)) {
          eligible = false;
        } else {
          score += 10;
        }
      }

      // 4. Gender & Category check (supports genderOrCategory OR logic for Stand-Up India)
      if (eligible) {
        const genderOk = !rules.genders || rules.genders.includes("all") || rules.genders.includes(profile.gender);
        const catOk = !rules.categories || rules.categories.includes("all") || rules.categories.includes(profile.category);

        if (rules.genderOrCategory) {
          if (!genderOk && !catOk) eligible = false;
          else score += 8;
        } else {
          if (!genderOk || !catOk) eligible = false;
          if (rules.genders && !rules.genders.includes("all")) score += 6;
          if (rules.categories && !rules.categories.includes("all")) score += 6;
        }
      }

      // 5. Special conditions check
      if (eligible && Array.isArray(rules.specialAny) && rules.specialAny.length > 0) {
        const hasMatch = rules.specialAny.some((s) => userSpecial.includes(s));
        if (rules.requireSpecial && !hasMatch) {
          eligible = false;
        } else if (hasMatch) {
          score += 9;
        }
      }

      if (eligible) {
        results.push({
          ...scheme,
          matchScore: Math.min(99, score)
        });
      }
    }

    // Sort by matchScore descending, then benefitValue descending
    return results.sort((a, b) => b.matchScore - a.matchScore || b.benefitValue - a.benefitValue);
  }

  /**
   * Compute total annual/cover benefit value and 5-year impact.
   */
  function computeImpact(matchedSchemes) {
    let annualOrCover = 0;
    let fiveYear = 0;
    const byCategory = {};

    for (const s of matchedSchemes) {
      const val = Number(s.benefitValue) || 0;
      annualOrCover += val;
      fiveYear += s.benefitType === "annual" ? val * 5 : val;
      byCategory[s.category] = (byCategory[s.category] || 0) + val;
    }

    return { annualOrCover, fiveYear, byCategory };
  }

  function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  return { matchSchemes, computeImpact, formatINR };
})();
