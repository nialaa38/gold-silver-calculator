# Design Document

## Overview

This design transforms the existing single gold/silver calculator into a multi-calculator interface where different purity levels are represented by separate, independent calculator components. The solution maintains the current Vue.js 3 Composition API architecture while introducing component reusability and state isolation.

## Architecture

The architecture follows a component-based approach using Vue.js 3:

- **Container Component**: A new `PurityCalculatorGrid` component that manages layout and houses multiple calculator instances
- **Base Calculator Component**: Refactored `Calculator.vue` to accept purity configuration as props
- **Calculator Instances**: Multiple instances of the base calculator, each configured for specific purity levels
- **State Management**: Each calculator maintains independent reactive state using Vue's Composition API

## Components and Interfaces

### PurityCalculatorGrid Component
- **Purpose**: Container component that renders multiple calculator instances
- **Props**: None (configuration is handled internally)
- **Emits**: `logout` event to parent component
- **Responsibilities**:
  - Layout management for multiple calculators
  - Responsive design handling
  - Purity configuration definition
  - Single logout button management

### Enhanced Calculator Component
- **Purpose**: Reusable calculator component for specific purity types
- **Props**:
  - `purityConfig`: Object containing purity type, percentage, and styling
  - `title`: String for calculator display name
  - `showLogout`: Boolean to control logout button visibility (default: false)
- **Emits**: None (logout is handled at grid level)
- **Responsibilities**:
  - Independent state management
  - Purity-specific calculations
  - Visual differentiation based on purity type

### Purity Configuration Interface
```typescript
interface PurityConfig {
  type: 'gold' | 'silver';
  purity: number; // percentage (e.g., 0.999 for 24k gold)
  displayName: string;
  colorTheme: string;
  defaultRate?: number;
}
```

## Data Models

### Calculator State Model
```typescript
interface CalculatorState {
  metal: 'gold' | 'silver';
  ratePerGram: number;
  weight: number;
  designCharge: number;
  purityPercentage: number;
}
```

### Calculation Results Model
```typescript
interface CalculationResults {
  basePrice: number;
  pureMetalValue: number;
  subtotal: number;
  tax: number;
  total: number;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Property 1: Calculator state independence
*For any* calculator instance and any input changes, modifying one calculator's state should not affect the state of other calculator instances
**Validates: Requirements 1.2, 1.3**

Property 2: Calculator visual differentiation
*For any* set of calculator instances, each calculator should display distinct visual identifiers including purity type and styling
**Validates: Requirements 1.4, 2.1, 2.2**

Property 3: Purity-specific calculation accuracy
*For any* calculator instance with a specific purity level and any valid inputs, calculations should apply the correct purity-specific formulas and produce accurate results
**Validates: Requirements 3.1, 3.2**

Property 4: Complete calculation output
*For any* calculator instance and any valid inputs, the results should include both total value and pure metal value calculations
**Validates: Requirements 2.4, 3.3**

Property 5: Rate validation by purity type
*For any* calculator instance and any rate input, the system should validate rates according to the appropriate ranges for that calculator's purity type
**Validates: Requirements 3.4**

Property 6: Independent state persistence
*For any* calculator instance, completing calculations should persist that calculator's state without affecting other calculator instances
**Validates: Requirements 3.5**

Property 7: Single logout button interface
*For any* calculator grid display, there should be exactly one logout button visible to the user
**Validates: Requirements 4.1, 4.3**

Property 8: Unified logout functionality
*For any* logout action triggered, all calculator instances should be logged out simultaneously and the user should return to the login screen
**Validates: Requirements 4.2, 4.4**

## Error Handling

### Input Validation
- **Invalid Rates**: Each calculator validates rate inputs against purity-specific acceptable ranges
- **Negative Values**: All numeric inputs are validated to prevent negative weights, rates, or charges
- **Empty Inputs**: Default values are provided for empty or invalid numeric inputs

### State Management Errors
- **Component Isolation**: Each calculator instance handles its own errors without affecting others
- **Calculation Errors**: Division by zero and overflow conditions are handled gracefully
- **Configuration Errors**: Invalid purity configurations are caught during component initialization

### UI Error Handling
- **Responsive Layout**: Graceful degradation for smaller screen sizes
- **Component Rendering**: Fallback display if calculator components fail to render
- **Event Handling**: Proper error boundaries for user interactions

## Testing Strategy

### Unit Testing Approach
- **Component Isolation**: Test each calculator component independently
- **State Management**: Verify reactive state updates and independence
- **Calculation Logic**: Test purity-specific calculation formulas
- **Props and Events**: Validate component communication and event emission

### Property-Based Testing Approach
- **Testing Framework**: Use `@fast-check/vitest` for property-based testing in the Vue.js environment
- **Test Configuration**: Each property-based test runs a minimum of 100 iterations
- **Generator Strategy**: Create smart generators for valid calculator inputs (positive numbers, valid purity ranges)
- **Property Validation**: Each correctness property is implemented as a single property-based test

### Integration Testing
- **Multi-Calculator Scenarios**: Test interactions between multiple calculator instances
- **Layout and Responsive Design**: Verify proper rendering across different viewport sizes
- **User Workflow Testing**: Test complete user interactions from input to calculation results

### Test Organization
- Unit tests: `Calculator.test.js`, `PurityCalculatorGrid.test.js`
- Property-based tests: `calculator-properties.test.js`
- Integration tests: `multi-calculator.test.js`