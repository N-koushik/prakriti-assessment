/* ==========================================================================
   PRAKRITI ASSESSMENT — Application Logic
   Developed by Chinmayi.R & Koushik
   Pure Vanilla JavaScript (no external dependencies)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. VERBATIM REFERENCE DESCRIPTIONS (32 per Dosha, paired by number)
     ------------------------------------------------------------------------ */
  const VATA_DESCRIPTIONS = [
    "Scanty / emaciated, tall build.",
    "Underdeveloped / thin body.",
    "Unstable / prominent joints, eyes, brows, jaw, lips, tongue, shoulders, hands and feet.",
    "Prominent tendons, veins and fibrous networks.",
    "Appearing as if open during sleep.",
    "Greyish / dusty eyes.",
    "Rough / coarse teeth.",
    "Gaps / spaces between teeth.",
    "Cracked / fissured body.",
    "Coarse scalp, body and beard/moustache hair.",
    "Sparse scalp, body and beard/moustache hair.",
    "Dry / rough scalp, body and beard/moustache hair.",
    "Rough / coarse nails.",
    "Small / scanty nails.",
    "Joints that constantly crack / pop.",
    "Irregular digestive fire.",
    "Voracious hunger.",
    "Light, quick / restless gait, actions and speech.",
    "Continuous, dry, weak / faint, broken, slow, obstructed or hoarse voice.",
    "Wakeful / light sleeper.",
    "Wandering in the sky / space.",
    "Low / little strength.",
    "Craving sweet, sour and salty tastes.",
    "Craving warmth / hot things.",
    "Skeptical / non-believing.",
    "Uncontrolled senses.",
    "Quick to grasp initially, poor retention.",
    "Quick to start, easily agitated.",
    "Jealous / resentful.",
    "Ungrateful.",
    "Hoarding resources / self-serving.",
    "Rambling / incoherent talk."
  ];

  const PITTA_DESCRIPTIONS = [
    "Copper-colored palate, tongue, lips, palms and soles.",
    "Profuse sweating.",
    "Warm mouth.",
    "Thin, sparse eyelashes.",
    "Copper-tinted eyes.",
    "Fair / light-colored body.",
    "Warm body.",
    "Moles, freckles, nevi and hyperpigmented spots.",
    "Early / quick wrinkling.",
    "Sparse scalp, body and beard/moustache hair.",
    "Soft scalp, body and beard/moustache hair.",
    "Early graying.",
    "Early balding.",
    "Reddish-brown scalp, body and beard/moustache hair.",
    "Copper-tinted nails.",
    "Loose, soft joints.",
    "Abundant food intake.",
    "Sharp digestive fire.",
    "Sharp / intense thirst.",
    "Abundant / loud speech.",
    "Seeing celestial lights / luminaries.",
    "Moderate strength.",
    "Craving sweet, bitter and astringent tastes.",
    "Craving coolness / cold things.",
    "Intelligent / sharp-minded.",
    "Compassionate toward dependents.",
    "Brave / courageous.",
    "Argumentative / inclined to debate.",
    "Intolerant of hardship.",
    "Quick-tempered.",
    "Hard to defeat in debate.",
    "Generous / charitable."
  ];

  const KAPHA_DESCRIPTIONS = [
    "Pleasant / cheerful appearance.",
    "Compact / well-knit build.",
    "Broad, plump chest.",
    "Broad forehead.",
    "Long / hanging arms.",
    "Smooth-limbed.",
    "Well-defined / clear eyes.",
    "White / clear sclera.",
    "Scanty sweating.",
    "Dense hair.",
    "Curly / wavy hair.",
    "Firm / steady hair.",
    "Unctuous, firm, well-covered joints.",
    "Small food intake.",
    "Slow digestive fire.",
    "Low / scanty thirst.",
    "Slow gait and actions.",
    "Steady / unwavering gait and actions.",
    "Pleasant / clear voice.",
    "Sleepy / drowsy.",
    "Seeing bodies of water / lakes.",
    "Strong / robust.",
    "Craving pungent, bitter and astringent tastes.",
    "Craving warmth / hot things.",
    "Craving dry things.",
    "Slow to grasp, retentive.",
    "Patient / composed.",
    "Forbearing / forgiving.",
    "Slow to start, hard to agitate.",
    "Tolerant of hardship.",
    "Grateful.",
    "Long-lasting enmity / grudges."
  ];

  const TOTAL_QUESTIONS = 32;
  const DOSHA_ORDER = ["vata", "pitta", "kapha"];
  const DOSHA_LABELS = {
    vata: "Vata",
    pitta: "Pitta",
    kapha: "Kapha"
  };

  // Build 32 paired questions strictly by numbered index
  const QUESTIONS = Array.from({ length: TOTAL_QUESTIONS }, function (_, idx) {
    return {
      number: idx + 1,
      options: [
        { dosha: "vata", label: "Vata", text: VATA_DESCRIPTIONS[idx] },
        { dosha: "pitta", label: "Pitta", text: PITTA_DESCRIPTIONS[idx] },
        { dosha: "kapha", label: "Kapha", text: KAPHA_DESCRIPTIONS[idx] }
      ]
    };
  });

  // Educational explanations for every Prakriti classification category
  const RESULT_PROFILES = {
    vata: {
      category: "single",
      title: "Vata Prakriti",
      kicker: "Single Prakriti",
      subtitle: "Predominance of Space & Air Elements",
      themeClass: "dominant-banner--vata",
      centerLabel: "Vata",
      centerCaption: "Single",
      explanation:
        "Vata is at least 50% and exceeds the second-highest Dosha by at least 15 percentage points. In classical Ayurvedic education, Vata-dominant tendencies are often associated with lightness, quickness, adaptability, variable appetite, and energetic movement."
    },
    pitta: {
      category: "single",
      title: "Pitta Prakriti",
      kicker: "Single Prakriti",
      subtitle: "Predominance of Fire & Water Elements",
      themeClass: "dominant-banner--pitta",
      centerLabel: "Pitta",
      centerCaption: "Single",
      explanation:
        "Pitta is at least 50% and exceeds the second-highest Dosha by at least 15 percentage points. In classical Ayurvedic education, Pitta-dominant tendencies are often associated with warmth, sharp digestion, clarity of thought, determination, and focused energy."
    },
    kapha: {
      category: "single",
      title: "Kapha Prakriti",
      kicker: "Single Prakriti",
      subtitle: "Predominance of Earth & Water Elements",
      themeClass: "dominant-banner--kapha",
      centerLabel: "Kapha",
      centerCaption: "Single",
      explanation:
        "Kapha is at least 50% and exceeds the second-highest Dosha by at least 15 percentage points. In classical Ayurvedic education, Kapha-dominant tendencies are often associated with steadiness, physical endurance, calm composure, patience, and strong retention."
    },
    "vata-pitta": {
      category: "dual",
      title: "Vata-Pitta Prakriti",
      kicker: "Dual Prakriti",
      subtitle: "Combined Predominance of Vata & Pitta",
      themeClass: "dominant-banner--dual",
      centerLabel: "Vata-Pitta",
      centerCaption: "Dual",
      explanation:
        "Both Vata and Pitta are at least 25% with a difference of 15 percentage points or less, while Kapha is below 25%. This dual pattern blends the quickness, movement, and lightness of Vata with the warmth, sharpness, and focus associated with Pitta."
    },
    "pitta-kapha": {
      category: "dual",
      title: "Pitta-Kapha Prakriti",
      kicker: "Dual Prakriti",
      subtitle: "Combined Predominance of Pitta & Kapha",
      themeClass: "dominant-banner--dual",
      centerLabel: "Pitta-Kapha",
      centerCaption: "Dual",
      explanation:
        "Both Pitta and Kapha are at least 25% with a difference of 15 percentage points or less, while Vata is below 25%. This dual pattern blends the warmth, sharp intellect, and drive of Pitta with the steadiness, strength, and calm endurance associated with Kapha."
    },
    "vata-kapha": {
      category: "dual",
      title: "Vata-Kapha Prakriti",
      kicker: "Dual Prakriti",
      subtitle: "Combined Predominance of Vata & Kapha",
      themeClass: "dominant-banner--dual",
      centerLabel: "Vata-Kapha",
      centerCaption: "Dual",
      explanation:
        "Both Vata and Kapha are at least 25% with a difference of 15 percentage points or less, while Pitta is below 25%. This dual pattern blends the light, quick, adaptable traits of Vata with the grounded stability, patience, and resilience associated with Kapha."
    },
    sama: {
      category: "sama",
      title: "Tridoshic / Sama Pattern",
      kicker: "Tridoshic Pattern",
      subtitle: "Balanced Representation of Vata, Pitta & Kapha",
      themeClass: "dominant-banner--sama",
      centerLabel: "Tridoshic",
      centerCaption: "Balanced",
      explanation:
        "All three Doshas are at least 25%, and the difference between the highest and lowest percentages does not exceed 15 percentage points. This reflects a balanced Tridoshic / Sama pattern under the educational scoring thresholds."
    },
    mixed: {
      category: "mixed",
      title: "Mixed Prakriti \u2013 No clear dominance",
      kicker: "Mixed Pattern",
      subtitle: "Does Not Meet Single, Dual, or Tridoshic Thresholds",
      themeClass: "dominant-banner--mixed",
      centerLabel: "Mixed",
      centerCaption: "Pattern",
      explanation:
        "Your percentage distribution does not satisfy the educational thresholds for a Single, Dual, or Tridoshic / Sama pattern. This indicates a mixed combination of Vata, Pitta, and Kapha characteristics with no single clear dominance."
    }
  };

  function getDualProfile(firstDosha, secondDosha, isTie) {
    const pairKey = DOSHA_ORDER.filter(function (d) {
      return d === firstDosha || d === secondDosha;
    }).join("-");
    const base = RESULT_PROFILES[pairKey];
    if (isTie) {
      return Object.assign({}, base, {
        subtitle:
          "Equal Predominance of " +
          DOSHA_LABELS[firstDosha] +
          " & " +
          DOSHA_LABELS[secondDosha]
      });
    }
    const orderedTitle =
      DOSHA_LABELS[firstDosha] + "-" + DOSHA_LABELS[secondDosha] + " Prakriti";
    const orderedCenter =
      DOSHA_LABELS[firstDosha] + "-" + DOSHA_LABELS[secondDosha];
    const thirdDosha = DOSHA_ORDER.find(function (d) {
      return d !== firstDosha && d !== secondDosha;
    });
    return Object.assign({}, base, {
      title: orderedTitle,
      centerLabel: orderedCenter,
      subtitle:
        "Combined Predominance of " +
        DOSHA_LABELS[firstDosha] +
        " & " +
        DOSHA_LABELS[secondDosha],
      explanation:
        "Both " +
        DOSHA_LABELS[firstDosha] +
        " and " +
        DOSHA_LABELS[secondDosha] +
        " are at least 25% with a difference of 15 percentage points or less, while " +
        DOSHA_LABELS[thirdDosha] +
        " is below 25%. " +
        base.explanation.split(". ").slice(1).join(". ")
    });
  }

  /* ------------------------------------------------------------------------
     2. PURE SCORING & CLASSIFICATION ENGINE (Exact 100.00% + Threshold Rules)
     ------------------------------------------------------------------------ */
  const EPS = 1e-9;

  /**
   * Evaluates mutually exclusive educational Prakriti classification thresholds
   * using exact unrounded percentages (with floating-point tolerance EPS):
   *   1. Single Prakriti:       p1 >= 50 && (p1 - p2) >= 15
   *   2. Dual Prakriti:         !single && p1 >= 25 && p2 >= 25 && (p1 - p2) <= 15 && p3 < 25
   *   3. Tridoshic / Sama:      p1 >= 25 && p2 >= 25 && p3 >= 25 && (p1 - p3) <= 15
   *   4. Mixed Prakriti:        otherwise ("Mixed Prakriti – No clear dominance")
   *
   * Note on exact 15pp boundary (e.g., 55% / 40% / 5%): rule priority 1 -> 2 -> 3 -> 4
   * ensures strict mutual exclusivity so Single takes precedence when p1 >= 50 and p1 - p2 == 15.
   */
  function classifyPrakriti(exactPercentages) {
    const sorted = DOSHA_ORDER.map(function (dosha, index) {
      return {
        dosha: dosha,
        index: index,
        pct: Number(exactPercentages[dosha]) || 0
      };
    }).sort(function (a, b) {
      if (Math.abs(b.pct - a.pct) > EPS) {
        return b.pct - a.pct;
      }
      return a.index - b.index;
    });

    const first = sorted[0];
    const second = sorted[1];
    const third = sorted[2];
    const diff12 = first.pct - second.pct;
    const diff13 = first.pct - third.pct;

    const isSingle = first.pct >= 50 - EPS && diff12 >= 15 - EPS;
    const isDual =
      !isSingle &&
      first.pct >= 25 - EPS &&
      second.pct >= 25 - EPS &&
      diff12 <= 15 + EPS &&
      third.pct < 25 - EPS;
    const isTridoshic =
      !isSingle &&
      !isDual &&
      third.pct >= 25 - EPS &&
      diff13 <= 15 + EPS;

    if (isSingle) {
      return {
        category: "single",
        dominantKey: first.dosha,
        dominantDoshas: [first.dosha],
        profile: RESULT_PROFILES[first.dosha]
      };
    }

    if (isDual) {
      const isTie = Math.abs(first.pct - second.pct) <= EPS;
      const pairKey = DOSHA_ORDER.filter(function (d) {
        return d === first.dosha || d === second.dosha;
      }).join("-");
      return {
        category: "dual",
        dominantKey: pairKey,
        dominantDoshas: [first.dosha, second.dosha],
        profile: getDualProfile(first.dosha, second.dosha, isTie)
      };
    }

    if (isTridoshic) {
      return {
        category: "sama",
        dominantKey: "sama",
        dominantDoshas: ["vata", "pitta", "kapha"],
        profile: RESULT_PROFILES.sama
      };
    }

    return {
      category: "mixed",
      dominantKey: "mixed",
      dominantDoshas: [],
      profile: RESULT_PROFILES.mixed
    };
  }

  /**
   * Computes exact percentages using the Largest Remainder Method in basis points
   * (hundredths of a percent), ensuring rounded values ALWAYS sum to exactly 100%.
   */
  function calculatePrakritiResults(counts) {
    const vataCount = Number(counts.vata) || 0;
    const pittaCount = Number(counts.pitta) || 0;
    const kaphaCount = Number(counts.kapha) || 0;
    const total = vataCount + pittaCount + kaphaCount;

    if (total <= 0) {
      return {
        counts: { vata: 0, pitta: 0, kapha: 0 },
        total: 0,
        exactPercentages: { vata: 0, pitta: 0, kapha: 0 },
        percentages: { vata: 0, pitta: 0, kapha: 0 },
        formatted: { vata: "0%", pitta: "0%", kapha: "0%" },
        totalPercentage: 0,
        roundingAdjusted: false,
        category: "mixed",
        dominantKey: "mixed",
        dominantDoshas: [],
        profile: RESULT_PROFILES.mixed
      };
    }

    const raw = DOSHA_ORDER.map(function (dosha, index) {
      const count = dosha === "vata" ? vataCount : dosha === "pitta" ? pittaCount : kaphaCount;
      const exactPct = (count / total) * 100;
      const exactBasis = (count * 10000) / total; // hundredths of 1%
      const floored = Math.floor(exactBasis + 1e-12);
      const remainder = exactBasis - floored;
      return { dosha, index, count, exactPct, floored, remainder };
    });

    const flooredSum = raw.reduce(function (acc, item) {
      return acc + item.floored;
    }, 0);
    let leftover = 10000 - flooredSum;

    // Distribute remaining basis points to largest fractional remainders
    const ranked = raw.slice().sort(function (a, b) {
      if (Math.abs(b.remainder - a.remainder) > 1e-9) {
        return b.remainder - a.remainder;
      }
      if (b.count !== a.count) {
        return b.count - a.count;
      }
      return a.index - b.index;
    });

    for (let i = 0; i < ranked.length && leftover > 0; i += 1) {
      ranked[i].floored += 1;
      leftover -= 1;
    }

    const exactPercentages = {};
    const percentages = {};
    const formatted = {};
    let totalBasis = 0;
    let roundingAdjusted = false;

    raw.forEach(function (item) {
      exactPercentages[item.dosha] = item.exactPct;
      const roundedPct = item.floored / 100;
      percentages[item.dosha] = roundedPct;
      totalBasis += item.floored;
      formatted[item.dosha] = formatPercent(roundedPct);

      // Detect whether standard 2-decimal rounding differed from basis-point sum
      if (Math.abs(item.exactPct - roundedPct) > 0.0051) {
        roundingAdjusted = true;
      }
    });

    // Also flag if two equal counts received a 0.01% tie-break adjustment
    for (let i = 0; i < raw.length; i += 1) {
      for (let j = i + 1; j < raw.length; j += 1) {
        if (raw[i].count === raw[j].count && raw[i].floored !== raw[j].floored) {
          roundingAdjusted = true;
        }
      }
    }

    // Classify strictly from exact unrounded percentages using threshold rules
    const classification = classifyPrakriti(exactPercentages);

    return {
      counts: { vata: vataCount, pitta: pittaCount, kapha: kaphaCount },
      total,
      exactPercentages,
      percentages,
      formatted,
      totalPercentage: totalBasis / 100,
      roundingAdjusted,
      category: classification.category,
      dominantKey: classification.dominantKey,
      dominantDoshas: classification.dominantDoshas,
      profile: classification.profile
    };
  }

  /**
   * Formats a percentage with up to two decimal places where needed.
   * Examples: 50 -> "50%", 37.5 -> "37.5%", 31.25 -> "31.25%", 34.38 -> "34.38%"
   */
  function formatPercent(value) {
    const fixed = Number(value).toFixed(2);
    return fixed.replace(/\.?0+$/, "") + "%";
  }

  function countSelections(answers) {
    const counts = { vata: 0, pitta: 0, kapha: 0 };
    answers.forEach(function (ans) {
      if (ans === "vata" || ans === "pitta" || ans === "kapha") {
        counts[ans] += 1;
      }
    });
    return counts;
  }

  // Expose pure scoring utilities for automated verification tests if needed
  window.PrakritiScoring = {
    TOTAL_QUESTIONS,
    QUESTIONS,
    classifyPrakriti,
    calculatePrakritiResults,
    countSelections,
    formatPercent
  };

  /* ------------------------------------------------------------------------
     3. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    currentView: "home",
    userName: "",
    userAge: "",
    currentIndex: 0,
    answers: new Array(TOTAL_QUESTIONS).fill(null),
    showMissingHighlight: false
  };

  /* ------------------------------------------------------------------------
     4. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const el = {
    brandLink: document.getElementById("brandLink"),
    headerStepChip: document.getElementById("headerStepChip"),

    // Views
    views: {
      home: document.getElementById("homeView"),
      info: document.getElementById("infoView"),
      quiz: document.getElementById("quizView"),
      result: document.getElementById("resultView")
    },

    // Home
    startBtn: document.getElementById("startBtn"),

    // Personal Info
    infoForm: document.getElementById("infoForm"),
    userNameInput: document.getElementById("userName"),
    userAgeInput: document.getElementById("userAge"),
    nameError: document.getElementById("nameError"),
    ageError: document.getElementById("ageError"),
    backToHomeBtn: document.getElementById("backToHomeBtn"),

    // Quiz
    questionNumberLabel: document.getElementById("questionNumberLabel"),
    quizParticipantLabel: document.getElementById("quizParticipantLabel"),
    completedCountLabel: document.getElementById("completedCountLabel"),
    progressTrack: document.getElementById("progressTrack"),
    progressFill: document.getElementById("progressFill"),
    questionCard: document.getElementById("questionCard"),
    questionKicker: document.getElementById("questionKicker"),
    questionHeading: document.getElementById("questionHeading"),
    questionLegend: document.getElementById("questionLegend"),
    optionsContainer: document.getElementById("optionsContainer"),
    quizAlert: document.getElementById("quizAlert"),
    quizAlertText: document.getElementById("quizAlertText"),
    jumpMissingBtn: document.getElementById("jumpMissingBtn"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    submitBtn: document.getElementById("submitBtn"),
    navCenterHint: document.getElementById("navCenterHint"),
    questionDots: document.getElementById("questionDots"),

    // Results
    resultDate: document.getElementById("resultDate"),
    resultName: document.getElementById("resultName"),
    resultAge: document.getElementById("resultAge"),
    resultTotalQuestions: document.getElementById("resultTotalQuestions"),
    dominantBanner: document.getElementById("dominantBanner"),
    dominantKicker: document.getElementById("dominantKicker"),
    dominantTitle: document.getElementById("dominantTitle"),
    dominantSubtitle: document.getElementById("dominantSubtitle"),
    dominantExplanation: document.getElementById("dominantExplanation"),
    doughnutSvg: document.getElementById("doughnutSvg"),
    segVata: document.getElementById("segVata"),
    segPitta: document.getElementById("segPitta"),
    segKapha: document.getElementById("segKapha"),
    chartCenterLabel: document.getElementById("chartCenterLabel"),
    chartCenterValue: document.getElementById("chartCenterValue"),
    chartCenterSub: document.getElementById("chartCenterSub"),
    legendVataPct: document.getElementById("legendVataPct"),
    legendPittaPct: document.getElementById("legendPittaPct"),
    legendKaphaPct: document.getElementById("legendKaphaPct"),
    vataCountText: document.getElementById("vataCountText"),
    pittaCountText: document.getElementById("pittaCountText"),
    kaphaCountText: document.getElementById("kaphaCountText"),
    vataPercentText: document.getElementById("vataPercentText"),
    pittaPercentText: document.getElementById("pittaPercentText"),
    kaphaPercentText: document.getElementById("kaphaPercentText"),
    vataBarFill: document.getElementById("vataBarFill"),
    pittaBarFill: document.getElementById("pittaBarFill"),
    kaphaBarFill: document.getElementById("kaphaBarFill"),
    totalScoreCheck: document.getElementById("totalScoreCheck"),
    roundingNote: document.getElementById("roundingNote"),
    answersReview: document.getElementById("answersReview"),
    answersReviewList: document.getElementById("answersReviewList"),
    retakeBtn: document.getElementById("retakeBtn"),
    printBtn: document.getElementById("printBtn"),
    pdfBtn: document.getElementById("pdfBtn")
  };

  /* ------------------------------------------------------------------------
     5. VIEW NAVIGATION
     ------------------------------------------------------------------------ */
  function showView(viewKey) {
    state.currentView = viewKey;
    Object.keys(el.views).forEach(function (key) {
      const section = el.views[key];
      const active = key === viewKey;
      section.hidden = !active;
      if (active) {
        section.classList.remove("is-active");
        // Trigger reflow so fade transition replays smoothly
        void section.offsetWidth;
        section.classList.add("is-active");
      } else {
        section.classList.remove("is-active");
      }
    });

    const chipLabels = {
      home: "Welcome",
      info: "Step 1 of 2 · Details",
      quiz: "Step 2 of 2 · Assessment",
      result: "Completed · Report"
    };
    el.headerStepChip.textContent = chipLabels[viewKey] || "Welcome";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     6. PERSONAL INFO VALIDATION
     ------------------------------------------------------------------------ */
  function clearInfoErrors() {
    el.nameError.textContent = "";
    el.nameError.hidden = true;
    el.userNameInput.classList.remove("is-invalid");
    el.userNameInput.removeAttribute("aria-invalid");

    el.ageError.textContent = "";
    el.ageError.hidden = true;
    el.userAgeInput.classList.remove("is-invalid");
    el.userAgeInput.removeAttribute("aria-invalid");
  }

  function showFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
  }

  function validatePersonalInfo() {
    clearInfoErrors();
    let valid = true;
    let firstInvalid = null;

    const nameVal = el.userNameInput.value.trim();
    const ageRaw = el.userAgeInput.value.trim();

    if (!nameVal) {
      showFieldError(el.userNameInput, el.nameError, "Please enter your name to continue.");
      valid = false;
      firstInvalid = firstInvalid || el.userNameInput;
    } else if (nameVal.length < 2) {
      showFieldError(el.userNameInput, el.nameError, "Please enter at least 2 characters for your name.");
      valid = false;
      firstInvalid = firstInvalid || el.userNameInput;
    }

    if (!ageRaw) {
      showFieldError(el.userAgeInput, el.ageError, "Please enter your age to continue.");
      valid = false;
      firstInvalid = firstInvalid || el.userAgeInput;
    } else {
      const ageNum = Number(ageRaw);
      if (!Number.isFinite(ageNum) || !Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
        showFieldError(el.userAgeInput, el.ageError, "Please enter a valid whole-number age between 1 and 120.");
        valid = false;
        firstInvalid = firstInvalid || el.userAgeInput;
      }
    }

    if (!valid && firstInvalid) {
      firstInvalid.focus();
      return false;
    }

    state.userName = nameVal;
    state.userAge = String(Number(ageRaw));
    return true;
  }

  /* ------------------------------------------------------------------------
     7. QUIZ RENDERING & INTERACTION
     ------------------------------------------------------------------------ */
  function getCompletedCount() {
    return state.answers.filter(Boolean).length;
  }

  function getFirstUnansweredIndex() {
    return state.answers.findIndex(function (ans) {
      return ans === null;
    });
  }

  function buildQuestionDots() {
    el.questionDots.innerHTML = "";
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < TOTAL_QUESTIONS; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-dot";
      btn.textContent = String(i + 1);
      btn.dataset.index = String(i);
      btn.setAttribute("aria-label", "Go to question " + (i + 1));
      btn.addEventListener("click", function () {
        state.currentIndex = i;
        renderQuestion(true);
      });
      fragment.appendChild(btn);
    }
    el.questionDots.appendChild(fragment);
  }

  function updateProgressUI() {
    const completed = getCompletedCount();
    const pct = (completed / TOTAL_QUESTIONS) * 100;

    el.questionNumberLabel.textContent =
      "Question " + (state.currentIndex + 1) + " of " + TOTAL_QUESTIONS;
    el.quizParticipantLabel.textContent =
      state.userName + " · " + state.userAge + " yrs";
    el.completedCountLabel.textContent = completed + "/" + TOTAL_QUESTIONS + " completed";
    el.progressTrack.setAttribute("aria-valuenow", String(completed));
    el.progressFill.style.width = pct.toFixed(2) + "%";

    const dots = el.questionDots.querySelectorAll(".q-dot");
    dots.forEach(function (dot, i) {
      const answered = state.answers[i] !== null;
      dot.classList.toggle("is-answered", answered);
      dot.classList.toggle("is-current", i === state.currentIndex);
      dot.classList.toggle("is-missing", state.showMissingHighlight && !answered);
      if (i === state.currentIndex) {
        dot.setAttribute("aria-current", "step");
      } else {
        dot.removeAttribute("aria-current");
      }
      dot.setAttribute(
        "aria-label",
        "Question " + (i + 1) + (answered ? " (answered)" : " (unanswered)")
      );
    });
  }

  function hideQuizAlert() {
    el.quizAlert.hidden = true;
    el.quizAlertText.textContent = "";
    el.jumpMissingBtn.hidden = true;
  }

  function showQuizAlert(message, showJump) {
    el.quizAlertText.textContent = message;
    el.jumpMissingBtn.hidden = !showJump;
    el.quizAlert.hidden = false;
  }

  function renderQuestion(animateCard) {
    const q = QUESTIONS[state.currentIndex];
    const selectedDosha = state.answers[state.currentIndex];

    if (animateCard) {
      el.questionCard.classList.remove("is-transitioning");
      void el.questionCard.offsetWidth;
      el.questionCard.classList.add("is-transitioning");
    }

    el.questionKicker.textContent = "Characteristic Set " + q.number + " of " + TOTAL_QUESTIONS;
    el.questionHeading.textContent =
      "Question " + q.number + ": Choose the description that best fits you";
    el.questionLegend.textContent = "Question " + q.number + " options";

    // Build the 3 clickable radio option cards
    el.optionsContainer.innerHTML = "";
    const fragment = document.createDocumentFragment();

    q.options.forEach(function (opt) {
      const label = document.createElement("label");
      label.className = "option-card option-card--" + opt.dosha;
      if (selectedDosha === opt.dosha) {
        label.classList.add("is-selected");
      }

      const input = document.createElement("input");
      input.type = "radio";
      input.className = "option-radio";
      input.name = "question-" + q.number;
      input.value = opt.dosha;
      input.checked = selectedDosha === opt.dosha;

      input.addEventListener("change", function () {
        handleOptionSelect(state.currentIndex, opt.dosha);
      });

      const indicator = document.createElement("span");
      indicator.className = "option-indicator";
      indicator.setAttribute("aria-hidden", "true");

      const body = document.createElement("span");
      body.className = "option-body";

      const header = document.createElement("span");
      header.className = "option-header";

      const tag = document.createElement("span");
      tag.className = "option-dosha-tag";
      tag.textContent = opt.label;

      const check = document.createElement("span");
      check.className = "option-selected-check";
      check.textContent = "Selected \u2713";
      check.setAttribute("aria-hidden", "true");

      header.appendChild(tag);
      header.appendChild(check);

      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = opt.text;

      body.appendChild(header);
      body.appendChild(text);

      label.appendChild(input);
      label.appendChild(indicator);
      label.appendChild(body);
      fragment.appendChild(label);
    });

    el.optionsContainer.appendChild(fragment);

    // Update navigation buttons
    const isFirst = state.currentIndex === 0;
    const isLast = state.currentIndex === TOTAL_QUESTIONS - 1;
    el.prevBtn.disabled = isFirst;
    el.nextBtn.hidden = isLast;
    el.submitBtn.hidden = !isLast;

    // Update helper hint
    const completed = getCompletedCount();
    if (selectedDosha) {
      if (isLast && completed < TOTAL_QUESTIONS) {
        el.navCenterHint.textContent =
          TOTAL_QUESTIONS - completed + " earlier question(s) remaining";
      } else if (isLast) {
        el.navCenterHint.textContent = "All 32 questions answered — ready to submit!";
      } else {
        el.navCenterHint.textContent =
          "Selected: " + DOSHA_LABELS[selectedDosha];
      }
    } else {
      el.navCenterHint.textContent = "Select one option to continue";
    }

    // Keep missing alert clean once user answers all
    if (completed === TOTAL_QUESTIONS) {
      state.showMissingHighlight = false;
      hideQuizAlert();
    } else if (el.quizAlert.hidden === false && !state.showMissingHighlight) {
      hideQuizAlert();
    } else if (state.showMissingHighlight && selectedDosha) {
      const remaining = TOTAL_QUESTIONS - completed;
      if (remaining > 0) {
        showQuizAlert(
          remaining === 1
            ? "1 question still needs an answer before submitting."
            : remaining + " questions still need an answer before submitting.",
          true
        );
      }
    }

    updateProgressUI();
  }

  function handleOptionSelect(questionIdx, dosha) {
    state.answers[questionIdx] = dosha;

    // Update visual selected class smoothly without rebuilding DOM
    const cards = el.optionsContainer.querySelectorAll(".option-card");
    cards.forEach(function (card) {
      const radio = card.querySelector("input[type='radio']");
      const isMatch = radio && radio.value === dosha;
      card.classList.toggle("is-selected", Boolean(isMatch));
      if (radio) {
        radio.checked = Boolean(isMatch);
      }
    });

    const completed = getCompletedCount();
    const isLast = questionIdx === TOTAL_QUESTIONS - 1;
    const remaining = TOTAL_QUESTIONS - completed;

    if (completed === TOTAL_QUESTIONS) {
      state.showMissingHighlight = false;
      hideQuizAlert();
      el.navCenterHint.textContent = isLast
        ? "All 32 questions answered — ready to submit!"
        : "All 32 questions answered!";
    } else if (state.showMissingHighlight) {
      el.navCenterHint.textContent = isLast
        ? remaining + " earlier question(s) remaining"
        : "Selected: " + DOSHA_LABELS[dosha];
      showQuizAlert(
        remaining === 1
          ? "Please answer the 1 remaining question (highlighted below) before submitting."
          : "Please answer all 32 questions before submitting. " +
              remaining +
              " question(s) are currently unanswered.",
        true
      );
    } else {
      el.navCenterHint.textContent = isLast
        ? remaining + " earlier question(s) remaining"
        : "Selected: " + DOSHA_LABELS[dosha];
      hideQuizAlert();
    }

    updateProgressUI();
  }

  function handleSubmitAssessment() {
    const missingIdx = getFirstUnansweredIndex();
    if (missingIdx !== -1) {
      const missingCount = TOTAL_QUESTIONS - getCompletedCount();
      state.showMissingHighlight = true;
      showQuizAlert(
        missingCount === 1
          ? "Please answer the 1 remaining question (highlighted below) before submitting."
          : "Please answer all 32 questions before submitting. " +
              missingCount +
              " question(s) are currently unanswered.",
        true
      );
      updateProgressUI();
      return;
    }

    const counts = countSelections(state.answers);
    const result = calculatePrakritiResults(counts);
    renderResults(result);
    showView("result");
  }

  /* ------------------------------------------------------------------------
     8. RESULT DASHBOARD & SVG DOUGHNUT CHART
     ------------------------------------------------------------------------ */
  function renderDoughnutChart(percentages) {
    const radius = 82;
    const circumference = 2 * Math.PI * radius;

    const segments = [
      { el: el.segVata, pct: percentages.vata },
      { el: el.segPitta, pct: percentages.pitta },
      { el: el.segKapha, pct: percentages.kapha }
    ];

    // Start from 0 so CSS animates smoothly on reveal
    segments.forEach(function (seg) {
      seg.el.style.strokeDasharray = "0 " + circumference.toFixed(3);
      seg.el.style.strokeDashoffset = "0";
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        let cumulative = 0;
        segments.forEach(function (seg) {
          const arcLength = (seg.pct / 100) * circumference;
          seg.el.style.strokeDasharray =
            arcLength.toFixed(3) + " " + circumference.toFixed(3);
          seg.el.style.strokeDashoffset = (-cumulative).toFixed(3);
          cumulative += arcLength;
        });
      });
    });

    el.doughnutSvg.setAttribute(
      "aria-label",
      "Doughnut chart showing Vata " +
        formatPercent(percentages.vata) +
        ", Pitta " +
        formatPercent(percentages.pitta) +
        ", and Kapha " +
        formatPercent(percentages.kapha)
    );
  }

  function renderAnswersReview() {
    el.answersReviewList.innerHTML = "";
    const fragment = document.createDocumentFragment();

    QUESTIONS.forEach(function (q, idx) {
      const selected = state.answers[idx];
      const chosenOption = q.options.find(function (opt) {
        return opt.dosha === selected;
      });

      const row = document.createElement("div");
      row.className = "review-row";

      const num = document.createElement("span");
      num.className = "review-num";
      num.textContent = q.number + ".";

      const badge = document.createElement("span");
      badge.className = "review-dosha review-dosha--" + selected;
      badge.textContent = chosenOption ? chosenOption.label : "—";

      const text = document.createElement("span");
      text.className = "review-text";
      text.textContent = chosenOption ? chosenOption.text : "Not answered";

      row.appendChild(num);
      row.appendChild(badge);
      row.appendChild(text);
      fragment.appendChild(row);
    });

    el.answersReviewList.appendChild(fragment);
  }

  function renderResults(result) {
    const today = new Date();
    const formattedDate = today.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    el.resultDate.textContent = formattedDate;
    el.resultName.textContent = state.userName || "—";
    el.resultAge.textContent = state.userAge ? state.userAge + " years" : "—";
    el.resultTotalQuestions.textContent = result.total + " / " + TOTAL_QUESTIONS;

    // Dominant Banner
    el.dominantBanner.className = "dominant-banner " + result.profile.themeClass;
    el.dominantKicker.textContent = result.profile.kicker;
    el.dominantTitle.textContent = result.profile.title;
    el.dominantSubtitle.textContent = result.profile.subtitle;
    el.dominantExplanation.textContent = result.profile.explanation;

    // Doughnut Center
    el.chartCenterLabel.textContent = result.profile.centerCaption;
    el.chartCenterValue.textContent = result.profile.centerLabel;
    el.chartCenterSub.textContent = result.total + " Total Items";

    // Legend & Text Counts
    el.legendVataPct.textContent = result.formatted.vata;
    el.legendPittaPct.textContent = result.formatted.pitta;
    el.legendKaphaPct.textContent = result.formatted.kapha;

    el.vataCountText.textContent =
      result.counts.vata + " / " + result.total + " selections";
    el.pittaCountText.textContent =
      result.counts.pitta + " / " + result.total + " selections";
    el.kaphaCountText.textContent =
      result.counts.kapha + " / " + result.total + " selections";

    el.vataPercentText.textContent = result.formatted.vata;
    el.pittaPercentText.textContent = result.formatted.pitta;
    el.kaphaPercentText.textContent = result.formatted.kapha;

    el.totalScoreCheck.textContent =
      result.total + " / " + TOTAL_QUESTIONS + " · " + formatPercent(result.totalPercentage);

    if (result.roundingAdjusted) {
      el.roundingNote.textContent =
        "Note: Percentages are rounded to two decimal places using the largest-remainder method so the displayed total equals exactly 100%. Classification uses exact unrounded percentages from raw counts (" +
        "Vata " + result.counts.vata + ", Pitta " + result.counts.pitta + ", Kapha " + result.counts.kapha + ").";
      el.roundingNote.hidden = false;
    } else {
      el.roundingNote.textContent = "";
      el.roundingNote.hidden = true;
    }

    // Reset bar widths to 0 then animate smoothly to target
    el.vataBarFill.style.width = "0%";
    el.pittaBarFill.style.width = "0%";
    el.kaphaBarFill.style.width = "0%";

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.vataBarFill.style.width = result.percentages.vata.toFixed(2) + "%";
        el.pittaBarFill.style.width = result.percentages.pitta.toFixed(2) + "%";
        el.kaphaBarFill.style.width = result.percentages.kapha.toFixed(2) + "%";
      });
    });

    renderDoughnutChart(result.percentages);
    renderAnswersReview();
    el.answersReview.open = false;
  }

  /* ------------------------------------------------------------------------
     9. RETAKE / RESET LOGIC
     ------------------------------------------------------------------------ */
  function resetAssessment() {
    state.userName = "";
    state.userAge = "";
    state.currentIndex = 0;
    state.answers = new Array(TOTAL_QUESTIONS).fill(null);
    state.showMissingHighlight = false;

    el.infoForm.reset();
    clearInfoErrors();
    hideQuizAlert();
    el.progressFill.style.width = "0%";
    el.answersReview.open = false;

    showView("info");
    setTimeout(function () {
      el.userNameInput.focus();
    }, 350);
  }

  /* ------------------------------------------------------------------------
     10. EVENT BINDINGS
     ------------------------------------------------------------------------ */
  el.brandLink.addEventListener("click", function (event) {
    event.preventDefault();
    showView("home");
  });

  el.startBtn.addEventListener("click", function () {
    showView("info");
    setTimeout(function () {
      el.userNameInput.focus();
    }, 350);
  });

  el.backToHomeBtn.addEventListener("click", function () {
    showView("home");
  });

  el.userNameInput.addEventListener("input", function () {
    if (el.userNameInput.classList.contains("is-invalid")) {
      el.nameError.hidden = true;
      el.userNameInput.classList.remove("is-invalid");
      el.userNameInput.removeAttribute("aria-invalid");
    }
  });

  el.userAgeInput.addEventListener("input", function () {
    if (el.userAgeInput.classList.contains("is-invalid")) {
      el.ageError.hidden = true;
      el.userAgeInput.classList.remove("is-invalid");
      el.userAgeInput.removeAttribute("aria-invalid");
    }
  });

  el.infoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validatePersonalInfo()) {
      return;
    }
    state.currentIndex = 0;
    hideQuizAlert();
    renderQuestion(false);
    showView("quiz");
  });

  el.prevBtn.addEventListener("click", function () {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion(true);
    }
  });

  el.nextBtn.addEventListener("click", function () {
    if (state.currentIndex < TOTAL_QUESTIONS - 1) {
      state.currentIndex += 1;
      renderQuestion(true);
    }
  });

  el.submitBtn.addEventListener("click", function () {
    handleSubmitAssessment();
  });

  el.jumpMissingBtn.addEventListener("click", function () {
    const missingIdx = getFirstUnansweredIndex();
    if (missingIdx !== -1) {
      state.currentIndex = missingIdx;
      renderQuestion(true);
    }
  });

  el.retakeBtn.addEventListener("click", function () {
    resetAssessment();
  });

  el.printBtn.addEventListener("click", function () {
    window.print();
  });

  el.pdfBtn.addEventListener("click", function () {
    window.print();
  });

  /* ------------------------------------------------------------------------
     11. INITIALIZE
     ------------------------------------------------------------------------ */
  buildQuestionDots();
  showView("home");
})();
