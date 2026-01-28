# Implementation Plan

- [x] 1. Set up testing framework and project structure
  - Install @fast-check/vitest for property-based testing
  - Create test directory structure for unit and property tests
  - Configure Vitest testing environment for Vue components
  - _Requirements: All testing requirements_

- [x] 2. Refactor existing Calculator component for reusability
  - [x] 2.1 Add props interface for purity configuration
    - Define PurityConfig interface with type, purity, displayName, colorTheme
    - Add props to Calculator component for purityConfig and title
    - Update component to accept external configuration
    - _Requirements: 1.2, 2.1, 3.1_

  - [ ]* 2.2 Write property test for calculator state independence
    - **Property 1: Calculator state independence**
    - **Validates: Requirements 1.2, 1.3**

  - [x] 2.3 Implement purity-specific calculation logic
    - Add pure metal content calculation based on purity percentage
    - Update calculation formulas to include purity-specific rates
    - Ensure calculations maintain accuracy for different purity levels
    - _Requirements: 3.1, 3.2, 3.3_

  - [ ]* 2.4 Write property test for purity-specific calculations
    - **Property 3: Purity-specific calculation accuracy**
    - **Validates: Requirements 3.1, 3.2**

  - [ ]* 2.5 Write property test for complete calculation output
    - **Property 4: Complete calculation output**
    - **Validates: Requirements 2.4, 3.3**

- [x] 3. Create PurityCalculatorGrid container component
  - [x] 3.1 Implement grid layout component
    - Create PurityCalculatorGrid.vue component
    - Define purity configurations for different calculator types
    - Implement responsive grid layout for multiple calculators
    - _Requirements: 1.1, 1.4, 2.5_

  - [x] 3.2 Add visual differentiation for calculator types
    - Implement distinct color themes for each purity type
    - Add clear labeling and visual identifiers
    - Ensure proper spacing and alignment between calculators
    - _Requirements: 1.4, 2.1, 2.2_

  - [ ]* 3.3 Write property test for visual differentiation
    - **Property 2: Calculator visual differentiation**
    - **Validates: Requirements 1.4, 2.1, 2.2**

- [x] 4. Implement input validation and error handling
  - [x] 4.1 Add rate validation by purity type
    - Implement purity-specific rate validation ranges
    - Add input validation for negative values and empty inputs
    - Create error handling for invalid configurations
    - _Requirements: 3.4_

  - [ ]* 4.2 Write property test for rate validation
    - **Property 5: Rate validation by purity type**
    - **Validates: Requirements 3.4**

  - [x] 4.3 Implement state persistence and independence
    - Ensure each calculator maintains independent state
    - Add proper error boundaries for component isolation
    - Implement graceful error handling for calculation errors
    - _Requirements: 3.5_

  - [ ]* 4.4 Write property test for independent state persistence
    - **Property 6: Independent state persistence**
    - **Validates: Requirements 3.5**

- [x] 5. Update main application integration
  - [x] 5.1 Replace single Calculator with PurityCalculatorGrid
    - Update App.vue to use PurityCalculatorGrid instead of Calculator
    - Ensure logout functionality works with multiple calculators
    - Test application integration and navigation
    - _Requirements: 1.1_

  - [ ]* 5.2 Write integration tests for multi-calculator scenarios
    - Create integration tests for multiple calculator interactions
    - Test complete user workflows from input to results
    - Verify proper event handling and component communication
    - _Requirements: 1.1, 1.2, 1.3_

- [x] 6. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [-] 7. Polish and finalize implementation
  - [x] 7.1 Optimize responsive design and layout
    - Fine-tune grid layout for different screen sizes
    - Ensure proper mobile responsiveness
    - Add any necessary CSS improvements
    - _Requirements: 1.5, 2.5_

  - [ ] 7.2 Implement single logout button interface
    - Remove logout buttons from individual Calculator components
    - Add single logout button to PurityCalculatorGrid component
    - Update Calculator component to accept showLogout prop (default: false)
    - Ensure logout functionality works from grid level
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [ ]* 7.3 Write property test for single logout button
    - **Property 7: Single logout button interface**
    - **Validates: Requirements 4.1, 4.3**

  - [ ]* 7.4 Write property test for unified logout functionality
    - **Property 8: Unified logout functionality**
    - **Validates: Requirements 4.2, 4.4**

  - [ ]* 7.5 Write unit tests for component functionality
    - Create unit tests for Calculator component props and events
    - Write unit tests for PurityCalculatorGrid layout and configuration
    - Add unit tests for calculation logic and validation
    - _Requirements: All requirements_

- [ ] 8. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.