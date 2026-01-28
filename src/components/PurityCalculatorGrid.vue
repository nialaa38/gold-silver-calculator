<template>
  <div class="purity-calculator-grid">
    <h1 class="grid-title">Precious Metals Calculator</h1>
    <div class="metal-sections">
      <!-- Gold Calculators Section -->
      <div class="metal-section">
        <h2 class="section-title gold-section">
          <span class="metal-icon">🥇</span>
          Gold Calculators
        </h2>
        <div class="calculators-row">
          <div v-for="config in goldConfigurations" :key="config.displayName" class="calculator-wrapper">
            <!-- Error Fallback for individual calculators -->
            <div v-if="hasCalculatorError(config.displayName)" class="calculator-error-fallback">
              <h3>{{ config.displayName }}</h3>
              <div class="error-content">
                <p class="error-message">⚠️ This calculator encountered an error and has been temporarily disabled.</p>
                <p class="error-details">Error: {{ getCalculatorError(config.displayName)?.error }}</p>
                <button @click="clearCalculatorError(config.displayName)" class="retry-btn">
                  Try Again
                </button>
              </div>
            </div>
            
            <!-- Normal Calculator Component -->
            <Calculator
              v-else
              :purity-config="config"
              :title="config.displayName"
            />
          </div>
        </div>
      </div>

      <!-- Silver Calculators Section -->
      <div class="metal-section">
        <h2 class="section-title silver-section">
          <span class="metal-icon">🥈</span>
          Silver Calculators
        </h2>
        <div class="calculators-row">
          <div v-for="config in silverConfigurations" :key="config.displayName" class="calculator-wrapper">
            <!-- Error Fallback for individual calculators -->
            <div v-if="hasCalculatorError(config.displayName)" class="calculator-error-fallback">
              <h3>{{ config.displayName }}</h3>
              <div class="error-content">
                <p class="error-message">⚠️ This calculator encountered an error and has been temporarily disabled.</p>
                <p class="error-details">Error: {{ getCalculatorError(config.displayName)?.error }}</p>
                <button @click="clearCalculatorError(config.displayName)" class="retry-btn">
                  Try Again
                </button>
              </div>
            </div>
            
            <!-- Normal Calculator Component -->
            <Calculator
              v-else
              :purity-config="config"
              :title="config.displayName"
            />
          </div>
        </div>
      </div>
    </div>
    
    <!-- Single logout button for the entire application -->
    <div class="logout-section">
      <button class="global-logout-btn" @click="handleLogout">
        Logout
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onErrorCaptured } from 'vue';
import Calculator from './Calculator.vue';

// Define emits
const emit = defineEmits(['logout']);

// Error handling for component isolation
const componentErrors = ref(new Map());

// Capture errors from child Calculator components
onErrorCaptured((error, instance, errorInfo) => {
  console.error('Error captured in PurityCalculatorGrid:', error, errorInfo);
  
  // Store error for the specific calculator instance
  if (instance && instance.props && instance.props.purityConfig) {
    const calculatorKey = instance.props.purityConfig.displayName;
    componentErrors.value.set(calculatorKey, {
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
  
  // Prevent error from propagating up
  return false;
});

// Define purity configurations for different calculator types
const purityConfigurations = [
  {
    type: 'gold',
    purity: 0.999, // 24k gold (99.9% pure)
    displayName: '24K Gold Calculator',
    colorTheme: 'gold-theme',
    defaultRate: 3500
  },
  {
    type: 'gold',
    purity: 0.916, // 22k gold (91.6% pure)
    displayName: '22K Gold Calculator',
    colorTheme: 'gold-theme',
    defaultRate: 3200
  },
  {
    type: 'gold',
    purity: 0.750, // 18k gold (75% pure)
    displayName: '18K Gold Calculator',
    colorTheme: 'gold-theme',
    defaultRate: 2800
  },
  {
    type: 'silver',
    purity: 0.999, // Fine silver (99.9% pure)
    displayName: 'Fine Silver Calculator',
    colorTheme: 'silver-theme',
    defaultRate: 45
  },
  {
    type: 'silver',
    purity: 0.925, // Sterling silver (92.5% pure)
    displayName: 'Sterling Silver Calculator',
    colorTheme: 'silver-theme',
    defaultRate: 42
  }
];

// Separate configurations by metal type for better organization
const goldConfigurations = computed(() => 
  purityConfigurations.filter(config => config.type === 'gold')
);

const silverConfigurations = computed(() => 
  purityConfigurations.filter(config => config.type === 'silver')
);

// Handle logout event from any calculator
const handleLogout = () => {
  // Emit logout event to parent component
  emit('logout');
};

// Check if a calculator has an error
const hasCalculatorError = (displayName) => {
  return componentErrors.value.has(displayName);
};

// Get error for a specific calculator
const getCalculatorError = (displayName) => {
  return componentErrors.value.get(displayName);
};

// Clear error for a specific calculator
const clearCalculatorError = (displayName) => {
  componentErrors.value.delete(displayName);
};
</script>

<style scoped>
.purity-calculator-grid {
  padding: 20px;
  max-width: 1600px;
  margin: 0 auto;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
  /* Enhanced accessibility */
  scroll-behavior: smooth;
}

.grid-title {
  text-align: center;
  color: #333;
  margin-bottom: 40px;
  font-size: 2.8rem;
  font-weight: 300;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
  /* Better contrast for accessibility */
  text-rendering: optimizeLegibility;
}

.metal-sections {
  display: flex;
  flex-direction: column;
  gap: 50px;
}

.metal-section {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  backdrop-filter: blur(10px);
  /* Enhanced accessibility */
  border: 1px solid rgba(0,0,0,0.05);
}

.section-title {
  text-align: center;
  font-size: 2rem;
  font-weight: 500;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  /* Better accessibility */
  text-rendering: optimizeLegibility;
}

.section-title.gold-section {
  color: #b8860b;
  border-bottom: 3px solid #ffd700;
  padding-bottom: 15px;
}

.section-title.silver-section {
  color: #708090;
  border-bottom: 3px solid #c0c0c0;
  padding-bottom: 15px;
}

.metal-icon {
  font-size: 2.5rem;
  /* Accessibility improvement */
  user-select: none;
}

.calculators-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 30px;
  justify-items: center;
  /* Enhanced grid behavior */
  align-items: start;
}

.calculator-wrapper {
  width: 100%;
  max-width: 420px;
  /* Smooth transitions */
  transition: transform 0.2s ease;
}

.calculator-wrapper:hover {
  transform: translateY(-2px);
}

.calculator-error-fallback {
  max-width: 420px;
  margin: 40px auto;
  padding: 20px;
  border-radius: 12px;
  background: #f8d7da;
  border: 2px solid #dc3545;
  box-shadow: 0 4px 10px rgba(220, 53, 69, 0.2);
  font-family: Arial, sans-serif;
  text-align: center;
}

.calculator-error-fallback h3 {
  color: #721c24;
  margin-bottom: 15px;
  font-size: 1.4rem;
}

.error-content {
  padding: 10px 0;
}

.error-content .error-message {
  color: #721c24;
  font-weight: bold;
  margin-bottom: 10px;
}

.error-content .error-details {
  color: #856404;
  font-size: 0.9rem;
  margin-bottom: 15px;
  font-style: italic;
}

.retry-btn {
  background: #dc3545;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;
}

.retry-btn:hover {
  background: #c82333;
}

.logout-section {
  text-align: center;
  margin-top: 40px;
  padding: 20px;
}

.global-logout-btn {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);
  transition: all 0.3s ease;
  min-height: 48px;
  min-width: 120px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.global-logout-btn:hover {
  background: linear-gradient(135deg, #c82333 0%, #a71e2a 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(220, 53, 69, 0.4);
}

.global-logout-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 10px rgba(220, 53, 69, 0.3);
}

/* Enhanced responsive design for different screen sizes */

/* Large desktop screens */
@media (min-width: 1600px) {
  .purity-calculator-grid {
    max-width: 1800px;
  }
  
  .calculators-row {
    grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
    gap: 35px;
  }
  
  .calculator-wrapper {
    max-width: 450px;
  }
}

/* Standard desktop */
@media (max-width: 1400px) {
  .calculators-row {
    grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
    gap: 25px;
  }
}

/* Laptop screens */
@media (max-width: 1200px) {
  .purity-calculator-grid {
    max-width: 100%;
    padding: 20px 15px;
  }
  
  .metal-sections {
    gap: 35px;
  }
  
  .calculators-row {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 20px;
  }
  
  .grid-title {
    font-size: 2.4rem;
    margin-bottom: 35px;
  }
  
  .section-title {
    font-size: 1.8rem;
    margin-bottom: 25px;
  }
}

/* Small laptop / large tablet */
@media (max-width: 1024px) {
  .purity-calculator-grid {
    padding: 18px 12px;
  }
  
  .metal-section {
    padding: 25px 20px;
  }
  
  .calculators-row {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 18px;
  }
  
  .grid-title {
    font-size: 2.2rem;
    margin-bottom: 32px;
  }
  
  .section-title {
    font-size: 1.7rem;
    margin-bottom: 22px;
  }
  
  .metal-sections {
    gap: 32px;
  }
}

/* Tablet portrait */
@media (max-width: 768px) {
  .purity-calculator-grid {
    padding: 15px 10px;
  }
  
  .metal-section {
    padding: 20px 15px;
    border-radius: 12px;
  }
  
  .calculators-row {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 15px;
  }
  
  .grid-title {
    font-size: 2rem;
    margin-bottom: 28px;
    line-height: 1.2;
  }
  
  .section-title {
    font-size: 1.6rem;
    margin-bottom: 20px;
    gap: 12px;
  }
  
  .metal-sections {
    gap: 28px;
  }
  
  .metal-icon {
    font-size: 2.2rem;
  }
  
  .logout-section {
    margin-top: 35px;
    padding: 18px;
  }
  
  .global-logout-btn {
    padding: 14px 28px;
    font-size: 16px;
    min-width: 100px;
  }
}

/* Large mobile / small tablet */
@media (max-width: 640px) {
  .purity-calculator-grid {
    padding: 12px 8px;
  }
  
  .calculators-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .calculator-wrapper {
    max-width: 100%;
  }
  
  .grid-title {
    font-size: 1.8rem;
    margin-bottom: 25px;
  }
  
  .section-title {
    font-size: 1.5rem;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
  }
  
  .metal-icon {
    font-size: 2rem;
  }
  
  .metal-sections {
    gap: 25px;
  }
}

/* Standard mobile */
@media (max-width: 480px) {
  .purity-calculator-grid {
    padding: 10px 6px;
    min-height: auto;
  }
  
  .metal-section {
    padding: 15px 12px;
    border-radius: 10px;
  }
  
  .grid-title {
    font-size: 1.6rem;
    margin-bottom: 22px;
    line-height: 1.1;
  }
  
  .section-title {
    font-size: 1.3rem;
    margin-bottom: 15px;
    padding-bottom: 10px;
  }
  
  .metal-icon {
    font-size: 1.8rem;
  }
  
  .metal-sections {
    gap: 22px;
  }
  
  .calculators-row {
    gap: 10px;
  }
  
  .logout-section {
    margin-top: 30px;
    padding: 15px;
  }
  
  .global-logout-btn {
    padding: 16px 24px;
    font-size: 16px;
    width: 100%;
    max-width: 200px;
    letter-spacing: 0.5px;
  }
}

/* Small mobile */
@media (max-width: 360px) {
  .purity-calculator-grid {
    padding: 8px 4px;
  }
  
  .metal-section {
    padding: 12px 8px;
  }
  
  .grid-title {
    font-size: 1.4rem;
    margin-bottom: 20px;
  }
  
  .section-title {
    font-size: 1.2rem;
    margin-bottom: 12px;
    padding-bottom: 8px;
  }
  
  .metal-icon {
    font-size: 1.6rem;
  }
  
  .metal-sections {
    gap: 20px;
  }
  
  .logout-section {
    margin-top: 25px;
    padding: 12px;
  }
  
  .global-logout-btn {
    padding: 14px 20px;
    font-size: 14px;
    width: 100%;
    max-width: 180px;
  }
}

/* Landscape orientation adjustments for mobile */
@media (max-height: 500px) and (orientation: landscape) {
  .purity-calculator-grid {
    padding: 8px;
  }
  
  .grid-title {
    font-size: 1.4rem;
    margin-bottom: 15px;
  }
  
  .section-title {
    font-size: 1.2rem;
    margin-bottom: 10px;
  }
  
  .metal-sections {
    gap: 15px;
  }
  
  .metal-section {
    padding: 12px;
  }
}
</style>