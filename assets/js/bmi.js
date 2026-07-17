/* ==================================================================
  CONSTANTS & CONFIGURATION
================================================================== */
const CONFIG = {
  MAX_INPUT_LENGTH: 6,
  BMI_THRESHOLDS: { UNDERWEIGHT: 18.5, HEALTHY: 25, OVERWEIGHT: 30 },
  IDEAL_WEIGHT_RANGE: { MIN: 18.5, MAX: 24.9 },
  CONVERSIONS: {
    CM_TO_M: 100,
    INCH_TO_M: 0.0254,
    ST_TO_KG: 6.35029,
    LB_TO_KG: 0.453592,
  },
};

/* ==================================================================
  DOM ELEMENTS
================================================================== */
const DOM = {
  heightCm: document.getElementById("height-cm"),
  weightKg: document.getElementById("weight-kg"),
  heightFt: document.getElementById("height-ft"),
  heightIn: document.getElementById("height-in"),
  weightSt: document.getElementById("weight-st"),
  weightLbs: document.getElementById("weight-lbs"),
  bmiResult: document.getElementById("bmi-result"),
};

/* ==================================================================
  HELPERS & TOOLS
================================================================== */
// Cleans and validates the value of an input field.
function sanitizeInput(value) {
  let cleaned = value.replace(/[^0-9.]/g, "");
  // Keep only the first decimal point.
  const parts = cleaned.split(".");
  if (parts.length > 2) cleaned = parts[0] + "." + parts.slice(1).join("");
  return cleaned.slice(0, CONFIG.MAX_INPUT_LENGTH);
}

// Converts the height into meters based on the selected unit.
function getHeightInMeters(unit, ft, inches, cm) {
  return unit === "metric"
    ? cm / CONFIG.CONVERSIONS.CM_TO_M
    : (ft * 12 + inches) * CONFIG.CONVERSIONS.INCH_TO_M;
}

// Converts the weight into kg based on the selected unit.
function getWeightInKg(unit, st, lbs, kg) {
  return unit === "metric"
    ? kg
    : st * CONFIG.CONVERSIONS.ST_TO_KG + lbs * CONFIG.CONVERSIONS.LB_TO_KG;
}

function formatIdealWeight(kg, unit) {
  if (unit === "metric") {
    return `${Math.round(kg * 10) / 10}kg`;
  }
  const stones = Math.floor(kg / CONFIG.CONVERSIONS.ST_TO_KG);
  const pounds = Math.round(
    (kg - stones * CONFIG.CONVERSIONS.ST_TO_KG) / CONFIG.CONVERSIONS.LB_TO_KG,
  );
  return `${stones}st ${pounds}lbs`;
}

// Determine the BMI category.
function getBMICategory(bmi) {
  if (bmi < CONFIG.BMI_THRESHOLDS.UNDERWEIGHT) return "underweight";
  if (bmi < CONFIG.BMI_THRESHOLDS.HEALTHY) return "healthy weight";
  if (bmi < CONFIG.BMI_THRESHOLDS.OVERWEIGHT) return "overweight";
  return "obese";
}

// Generates Welcome! HTML
function getWelcomeHTML() {
  return `
    <p class="bmi__welcome">Welcome!</p>
    <p class="bmi__welcome-txt">Enter your height and weight and you’ll see your BMI result here</p>
  `;
}

// Generates the result HTML
function getResultHTML(bmi, category, weightMin, weightMax) {
  const messages = {
    underweight: "underweight",
    "healthy weight": "a healthy weight",
    overweight: "overweight",
    obese: "obese",
  };
  return `
    <p id="bmi-value" class="bmi__value">Your BMI is... <span class="bmi__yourbmi">${bmi.toFixed(1)}</span></p>
    <p id="bmi-info" class="bmi__info">Your BMI suggests you're <strong>${messages[category]}</strong>. Your ideal weight is between <strong>${weightMin} - ${weightMax}</strong>.</p>
  `;
}

/* ==================================================================
  MAIN LOGIC
================================================================== */
function displayWelcomeMessage() {
  DOM.bmiResult.classList.add("empty");
  DOM.bmiResult.innerHTML = getWelcomeHTML();
}

/* ==================================================================
  CALCUL BMI
================================================================== */
function calculateBMI() {
  const unit = document.querySelector('input[name="unit"]:checked')?.value;
  if (!unit) return;

  // Retrieving and parsing values
  const heightCm = parseFloat(DOM.heightCm.value);
  const weightKg = parseFloat(DOM.weightKg.value);
  const heightFt = parseFloat(DOM.heightFt.value) || 0;
  const heightIn = parseFloat(DOM.heightIn.value) || 0;
  const weightSt = parseFloat(DOM.weightSt.value) || 0;
  const weightLbs = parseFloat(DOM.weightLbs.value) || 0;

  // Conversion to metric units
  const height = getHeightInMeters(unit, heightFt, heightIn, heightCm);
  const weight = getWeightInKg(unit, weightSt, weightLbs, weightKg);

  // Validation
  if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
    displayWelcomeMessage();
    return;
  }

  // BMI Calculation
  const bmi = weight / (height * height);
  const category = getBMICategory(bmi);

  // Ideal weight calculation
  const idealMin = CONFIG.IDEAL_WEIGHT_RANGE.MIN * (height * height);
  const idealMax = CONFIG.IDEAL_WEIGHT_RANGE.MAX * (height * height);
  const weightMin = formatIdealWeight(idealMin, unit);
  const weightMax = formatIdealWeight(idealMax, unit);

  // Display
  DOM.bmiResult.classList.remove("empty");
  DOM.bmiResult.innerHTML = getResultHTML(bmi, category, weightMin, weightMax);
}

/* ==================================================================
  EVENT LISTENERS
================================================================== */
document.body.addEventListener("input", (e) => {
  if (e.target.matches(".unit")) {
    const cleaned = sanitizeInput(e.target.value);
    if (cleaned !== e.target.value) e.target.value = cleaned;
    calculateBMI();
    return;
  }

  if (e.target.matches(".choice__input")) {
    document
      .querySelectorAll('input[type="text"]')
      .forEach((input) => (input.value = ""));
    displayWelcomeMessage();
  }
});

/* ==================================================================
  INITIALISATION
================================================================== */
function init() {
  // Reset inputs
  Object.values(DOM).forEach((el) => {
    if (el && el.tagName === "input") el.value = "";
  });

  displayWelcomeMessage();
  calculateBMI();
}

// Loaded
init();
