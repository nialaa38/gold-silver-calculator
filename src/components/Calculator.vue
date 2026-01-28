<template>
  <div class="calculator" :class="purityConfig?.colorTheme" :data-purity="`${((props.purityConfig?.purity || 1.0) * 100).toFixed(1)}%`">
    <h2>{{ title || 'Gold / Silver Calculator' }}</h2>

    <label>
      Metal Type
      <select v-model="metal">
        <option value="gold">Gold</option>
        <option value="silver">Silver</option>
      </select>
    </label>

    <label>
      Rate per Gram (₱)
      <input 
        type="number" 
        v-model.number="ratePerGram" 
        :class="{ 'error': validationErrors.ratePerGram }"
      />
      <span v-if="validationErrors.ratePerGram" class="error-message">
        {{ validationErrors.ratePerGram }}
      </span>
    </label>

    <label>
      Weight (grams)
      <input 
        type="number" 
        v-model.number="weight" 
        :class="{ 'error': validationErrors.weight }"
      />
      <span v-if="validationErrors.weight" class="error-message">
        {{ validationErrors.weight }}
      </span>
    </label>

    <label>
      Design Charge (₱)
      <input 
        type="number" 
        v-model.number="designCharge" 
        :class="{ 'error': validationErrors.designCharge }"
      />
      <span v-if="validationErrors.designCharge" class="error-message">
        {{ validationErrors.designCharge }}
      </span>
    </label>

    <hr />

    <!-- Component Error Handling -->
    <div v-if="componentError" class="component-error">
      <p class="error-message">🚨 {{ componentError }}</p>
    </div>

    <!-- Configuration Error Handling -->
    <div v-else-if="!props.purityConfig || !props.purityConfig.type || !props.purityConfig.purity" class="config-error">
      <p class="error-message">⚠️ Invalid calculator configuration. Please check the purity settings.</p>
    </div>

    <!-- Calculation Error Handling -->
    <div v-else-if="calculationError" class="calculation-error">
      <p class="error-message">⚠️ {{ calculationError }}</p>
    </div>

    <!-- Results Section - Only show when form is valid and no errors -->
    <div v-else-if="isFormValid" class="results-section">
      <p>Total Weight Value: ₱{{ (ratePerGram * weight).toFixed(2) }}</p>
      <p>Pure Metal Content: {{ pureMetalContent.toFixed(3) }}g ({{ ((props.purityConfig?.purity || 1.0) * 100).toFixed(1) }}%)</p>
      <p>Pure Metal Value: ₱{{ pureMetalValue.toFixed(2) }}</p>
      <p>Base Price (Pure Metal): ₱{{ basePrice.toFixed(2) }}</p>
      <p>Subtotal: ₱{{ subtotal.toFixed(2) }}</p>
      <p>12% PH Tax: ₱{{ tax.toFixed(2) }}</p>

      <h3>Total: ₱{{ total.toFixed(2) }}</h3>
    </div>

    <!-- Validation Message -->
    <div v-else class="validation-message">
      <p>Please enter valid values to see calculation results.</p>
    </div>

    <button v-if="showLogout" class="logout-btn" @click="$emit('logout')">
      Logout
    </button>
  </div>

</template>

<script setup>
import { ref, computed, watch } from "vue";

// Define PurityConfig interface (TypeScript-style JSDoc for Vue 3)
/**
 * @typedef {Object} PurityConfig
 * @property {'gold' | 'silver'} type - The metal type
 * @property {number} purity - Purity percentage (e.g., 0.999 for 24k gold)
 * @property {string} displayName - Display name for the calculator
 * @property {string} colorTheme - CSS class for color theming
 * @property {number} [defaultRate] - Optional default rate per gram
 */

// Define props
const props = defineProps({
  purityConfig: {
    type: Object,
    default: () => ({
      type: 'gold',
      purity: 1.0,
      displayName: 'Standard Calculator',
      colorTheme: 'default-theme'
    })
  },
  title: {
    type: String,
    default: ''
  },
  showLogout: {
    type: Boolean,
    default: false
  }
});

// Define emits
defineEmits(['logout']);

const metal = ref(props.purityConfig?.type || "gold");
const ratePerGram = ref(props.purityConfig?.defaultRate || 0);
const weight = ref(0);
const designCharge = ref(0);

// Validation state
const validationErrors = ref({
  ratePerGram: '',
  weight: '',
  designCharge: ''
});

// Define purity-specific rate validation ranges
const getRateValidationRange = (metalType, purity) => {
  if (metalType === 'gold') {
    if (purity >= 0.999) return { min: 2000, max: 5000 }; // 24k gold
    if (purity >= 0.916) return { min: 1800, max: 4500 }; // 22k gold
    if (purity >= 0.750) return { min: 1500, max: 4000 }; // 18k gold
    return { min: 1000, max: 3500 }; // Lower purity gold
  } else if (metalType === 'silver') {
    if (purity >= 0.999) return { min: 20, max: 80 }; // Fine silver
    if (purity >= 0.925) return { min: 18, max: 75 }; // Sterling silver
    return { min: 15, max: 70 }; // Lower purity silver
  }
  return { min: 0, max: 10000 }; // Default fallback
};

// Validation functions
const validateRate = (value) => {
  if (value === '' || value === null || value === undefined) {
    return 'Rate per gram is required';
  }
  
  const numValue = Number(value);
  if (isNaN(numValue) || numValue < 0) {
    return 'Rate must be a positive number';
  }
  
  const range = getRateValidationRange(metal.value, props.purityConfig?.purity || 1.0);
  if (numValue < range.min || numValue > range.max) {
    return `Rate should be between ₱${range.min} and ₱${range.max} for ${props.purityConfig?.displayName || 'this purity type'}`;
  }
  
  return '';
};

const validateWeight = (value) => {
  if (value === '' || value === null || value === undefined) {
    return 'Weight is required';
  }
  
  const numValue = Number(value);
  if (isNaN(numValue) || numValue < 0) {
    return 'Weight must be a positive number';
  }
  
  if (numValue > 10000) {
    return 'Weight seems unusually high (max 10,000g)';
  }
  
  return '';
};

const validateDesignCharge = (value) => {
  if (value === '' || value === null || value === undefined) {
    return ''; // Design charge is optional
  }
  
  const numValue = Number(value);
  if (isNaN(numValue) || numValue < 0) {
    return 'Design charge must be a positive number';
  }
  
  return '';
};

// Watchers for real-time validation
watch(ratePerGram, (newValue) => {
  validationErrors.value.ratePerGram = validateRate(newValue);
});

watch(weight, (newValue) => {
  validationErrors.value.weight = validateWeight(newValue);
});

watch(designCharge, (newValue) => {
  validationErrors.value.designCharge = validateDesignCharge(newValue);
});

// Computed property to check if form is valid
const isFormValid = computed(() => {
  return !validationErrors.value.ratePerGram && 
         !validationErrors.value.weight && 
         !validationErrors.value.designCharge &&
         ratePerGram.value > 0 &&
         weight.value > 0;
});

// Error handling for calculations
const calculationError = ref('');

// Safe calculation functions with error handling
const pureMetalContent = computed(() => {
  try {
    const result = weight.value * (props.purityConfig?.purity || 1.0);
    if (!isFinite(result) || isNaN(result)) {
      throw new Error('Invalid pure metal content calculation');
    }
    calculationError.value = '';
    return result;
  } catch (error) {
    calculationError.value = 'Error calculating pure metal content';
    return 0;
  }
});

const pureMetalValue = computed(() => {
  try {
    const result = ratePerGram.value * pureMetalContent.value;
    if (!isFinite(result) || isNaN(result)) {
      throw new Error('Invalid pure metal value calculation');
    }
    calculationError.value = '';
    return result;
  } catch (error) {
    calculationError.value = 'Error calculating pure metal value';
    return 0;
  }
});

const basePrice = computed(() => {
  try {
    // For purity-specific calculations, use pure metal value as base
    // This ensures accurate pricing based on actual pure metal content
    const result = pureMetalValue.value;
    if (!isFinite(result) || isNaN(result)) {
      throw new Error('Invalid base price calculation');
    }
    calculationError.value = '';
    return result;
  } catch (error) {
    calculationError.value = 'Error calculating base price';
    return 0;
  }
});

const subtotal = computed(() => {
  try {
    const result = basePrice.value + designCharge.value;
    if (!isFinite(result) || isNaN(result)) {
      throw new Error('Invalid subtotal calculation');
    }
    calculationError.value = '';
    return result;
  } catch (error) {
    calculationError.value = 'Error calculating subtotal';
    return 0;
  }
});

const tax = computed(() => {
  try {
    const result = subtotal.value * 0.12;
    if (!isFinite(result) || isNaN(result)) {
      throw new Error('Invalid tax calculation');
    }
    calculationError.value = '';
    return result;
  } catch (error) {
    calculationError.value = 'Error calculating tax';
    return 0;
  }
});

const total = computed(() => {
  try {
    const result = subtotal.value + tax.value;
    if (!isFinite(result) || isNaN(result)) {
      throw new Error('Invalid total calculation');
    }
    calculationError.value = '';
    return result;
  } catch (error) {
    calculationError.value = 'Error calculating total';
    return 0;
  }
});

// State persistence - each calculator maintains independent state
// This is already handled by Vue's reactivity system and component isolation
// Each Calculator instance has its own reactive state that doesn't interfere with others

// Component error boundary simulation (Vue 3 doesn't have built-in error boundaries like React)
const componentError = ref('');

// Handle component-level errors
const handleComponentError = (error) => {
  console.error('Calculator component error:', error);
  componentError.value = 'An unexpected error occurred in the calculator. Please refresh and try again.';
};

// Watch for purityConfig changes to update metal type
watch(() => props.purityConfig?.type, (newType) => {
  if (newType) {
    metal.value = newType;
  }
});

// Watch for purityConfig defaultRate changes
watch(() => props.purityConfig?.defaultRate, (newRate) => {
  if (newRate && ratePerGram.value === 0) {
    ratePerGram.value = newRate;
  }
});

// Global error handler for the component
window.addEventListener('error', (event) => {
  if (event.target && event.target.closest && event.target.closest('.calculator')) {
    handleComponentError(event.error);
  }
});
</script>

<style scoped>
.calculator {
  max-width: 420px;
  margin: 40px auto;
  padding: 20px;
  border-radius: 12px;
  background: #f9f9f9;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  font-family: Arial, sans-serif;
  position: relative;
  transition: all 0.3s ease;
  width: 100%;
  box-sizing: border-box;
}

.calculator:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(0,0,0,0.15);
}

/* Responsive calculator adjustments */
@media (max-width: 768px) {
  .calculator {
    margin: 20px auto;
    padding: 18px;
    border-radius: 10px;
  }
}

@media (max-width: 480px) {
  .calculator {
    margin: 15px auto;
    padding: 15px;
    border-radius: 8px;
    max-width: 100%;
  }
  
  .calculator h2 {
    font-size: 1.2rem;
    margin-bottom: 15px;
  }
  
  .calculator h3 {
    font-size: 1.4rem;
  }
}

@media (max-width: 360px) {
  .calculator {
    margin: 10px auto;
    padding: 12px;
  }
  
  .calculator h2 {
    font-size: 1.1rem;
    margin-bottom: 12px;
  }
  
  .calculator h3 {
    font-size: 1.3rem;
  }
}

/* Gold theme variations */
.calculator.gold-theme {
  border-left: 6px solid #ffd700;
  background: linear-gradient(135deg, #fffef7 0%, #fff9e6 100%);
}

.calculator.gold-theme h2 {
  color: #b8860b;
  text-shadow: 1px 1px 2px rgba(184, 134, 11, 0.1);
}

.calculator.gold-theme h3 {
  color: #b8860b;
  background: linear-gradient(45deg, #ffd700, #b8860b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.calculator.gold-theme input:focus,
.calculator.gold-theme select:focus {
  border-color: #ffd700;
  box-shadow: 0 0 5px rgba(255, 215, 0, 0.3);
}

/* Silver theme variations */
.calculator.silver-theme {
  border-left: 6px solid #c0c0c0;
  background: linear-gradient(135deg, #fafafa 0%, #f0f0f0 100%);
}

.calculator.silver-theme h2 {
  color: #708090;
  text-shadow: 1px 1px 2px rgba(112, 128, 144, 0.1);
}

.calculator.silver-theme h3 {
  color: #708090;
  background: linear-gradient(45deg, #c0c0c0, #708090);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.calculator.silver-theme input:focus,
.calculator.silver-theme select:focus {
  border-color: #c0c0c0;
  box-shadow: 0 0 5px rgba(192, 192, 192, 0.3);
}

/* Default theme */
.calculator.default-theme h2 {
  color: #333;
}

.calculator.default-theme h3 {
  color: #333;
}

/* Purity indicator badge */
.calculator::before {
  content: attr(data-purity);
  position: absolute;
  top: -8px;
  right: 15px;
  background: #333;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: bold;
  /* Enhanced accessibility */
  z-index: 10;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.calculator.gold-theme::before {
  background: linear-gradient(45deg, #ffd700, #b8860b);
  color: #333;
}

.calculator.silver-theme::before {
  background: linear-gradient(45deg, #c0c0c0, #708090);
  color: #333;
}

/* Enhanced focus states for accessibility */
.calculator:focus-within {
  outline: 2px solid #007bff;
  outline-offset: 2px;
}

.calculator.gold-theme:focus-within {
  outline-color: #ffd700;
}

.calculator.silver-theme:focus-within {
  outline-color: #c0c0c0;
}

label {
  display: block;
  margin-bottom: 12px;
  font-weight: 500;
  color: #555;
}

input, select {
  width: 100%;
  padding: 12px;
  margin-top: 4px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 16px; /* Prevents zoom on iOS */
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  box-sizing: border-box;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}

input:focus, select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
}

/* Enhanced mobile input styling */
@media (max-width: 768px) {
  input, select {
    padding: 14px;
    font-size: 16px;
    border-radius: 8px;
  }
  
  label {
    margin-bottom: 10px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  input, select {
    padding: 16px;
    font-size: 16px;
    margin-top: 6px;
  }
  
  label {
    margin-bottom: 8px;
    font-size: 13px;
  }
}

/* Touch-friendly button styling */
.logout-btn {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  margin-top: 20px;
  transition: all 0.3s ease;
  min-height: 44px; /* iOS recommended touch target */
  min-width: 44px;
}

.logout-btn:hover {
  background-color: #c82333;
  transform: translateY(-1px);
}

.logout-btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .logout-btn {
    padding: 14px 28px;
    font-size: 16px;
    width: 100%;
    margin-top: 15px;
  }
}

hr {
  margin: 20px 0;
  border: none;
  height: 2px;
  background: linear-gradient(90deg, transparent, #ddd, transparent);
}

h2 {
  margin-bottom: 20px;
  font-size: 1.4rem;
  font-weight: 600;
  text-align: center;
}

h3 {
  font-size: 1.6rem;
  font-weight: bold;
  text-align: center;
  margin: 15px 0;
}

p {
  margin: 8px 0;
  font-size: 14px;
  color: #666;
}

/* Results section styling */
.results-section {
  margin-top: 15px;
}

.results-section p {
  background: rgba(0,0,0,0.02);
  padding: 10px 12px;
  border-radius: 6px;
  margin: 6px 0;
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.results-section p:nth-child(1),
.results-section p:nth-child(2) {
  background: rgba(0,123,255,0.05);
  border-left: 3px solid #007bff;
}

.results-section p:nth-child(3),
.results-section p:nth-child(4) {
  background: rgba(40,167,69,0.05);
  border-left: 3px solid #28a745;
}

.results-section p:nth-child(5),
.results-section p:nth-child(6) {
  background: rgba(255,193,7,0.05);
  border-left: 3px solid #ffc107;
}

@media (max-width: 480px) {
  .results-section p {
    padding: 12px 10px;
    font-size: 13px;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .results-section h3 {
    font-size: 1.3rem;
    padding: 12px;
    background: rgba(40,167,69,0.1);
    border-radius: 8px;
    border: 2px solid #28a745;
    margin: 10px 0;
  }
}

/* Error styling */
.error {
  border-color: #dc3545 !important;
  box-shadow: 0 0 5px rgba(220, 53, 69, 0.3) !important;
}

.error-message {
  color: #dc3545;
  font-size: 0.85rem;
  margin-top: 4px;
  display: block;
  font-weight: 500;
}

.config-error {
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 6px;
  padding: 12px;
  margin: 10px 0;
}

.config-error .error-message {
  margin: 0;
  color: #721c24;
}

.component-error {
  background: #f8d7da;
  border: 2px solid #dc3545;
  border-radius: 6px;
  padding: 15px;
  margin: 10px 0;
  text-align: center;
}

.component-error .error-message {
  margin: 0;
  color: #721c24;
  font-weight: bold;
}

.calculation-error {
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 6px;
  padding: 12px;
  margin: 10px 0;
}

.calculation-error .error-message {
  margin: 0;
  color: #856404;
}

.validation-message {
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 6px;
  padding: 12px;
  margin: 10px 0;
  text-align: center;
}

.validation-message p {
  color: #856404;
  margin: 0;
  font-style: italic;
}
</style>
