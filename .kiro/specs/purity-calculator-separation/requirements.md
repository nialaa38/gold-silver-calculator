# Requirements Document

## Introduction

This feature involves separating the current combined gold/silver calculator into distinct purity-based calculators. Each calculator will handle specific purity levels and calculations for precious metals, allowing users to work with different purity standards simultaneously and providing more specialized functionality for each purity type.

## Glossary

- **Purity Calculator**: A specialized calculator component designed for specific metal purity levels
- **Metal Purity**: The percentage of pure metal content in an alloy (e.g., 24k gold = 99.9% pure)
- **Base Calculator**: The existing gold/silver calculator component
- **Purity Separation**: The process of creating distinct calculator instances for different purity levels

## Requirements

### Requirement 1

**User Story:** As a precious metals dealer, I want separate calculators for different purity levels, so that I can perform calculations for multiple purity standards simultaneously without switching between options.

#### Acceptance Criteria

1. WHEN the application loads THEN the system SHALL display multiple purity calculator components side by side
2. WHEN a user interacts with one purity calculator THEN the system SHALL maintain independent state for each calculator instance
3. WHEN calculations are performed THEN each calculator SHALL operate independently without affecting other calculators
4. WHEN the user views the interface THEN the system SHALL clearly distinguish between different purity calculator types
5. WHEN multiple calculators are displayed THEN the system SHALL maintain responsive layout across different screen sizes

### Requirement 2

**User Story:** As a user, I want each purity calculator to have distinct visual identity, so that I can easily identify which calculator I'm working with.

#### Acceptance Criteria

1. WHEN viewing multiple calculators THEN each calculator SHALL display its specific purity type prominently
2. WHEN calculators are rendered THEN each calculator SHALL use distinct visual styling to differentiate purity types
3. WHEN users interact with calculators THEN the system SHALL provide clear visual feedback for the active calculator
4. WHEN displaying results THEN each calculator SHALL format outputs according to its purity type specifications
5. WHEN calculators are positioned THEN the system SHALL maintain consistent spacing and alignment between components

### Requirement 3

**User Story:** As a precious metals professional, I want each calculator to handle purity-specific calculations, so that I can get accurate results based on different metal standards.

#### Acceptance Criteria

1. WHEN performing calculations THEN each purity calculator SHALL apply purity-specific formulas and rates
2. WHEN entering metal weight THEN the system SHALL calculate pure metal content based on the calculator's purity level
3. WHEN displaying results THEN each calculator SHALL show both total value and pure metal value calculations
4. WHEN rates are entered THEN the system SHALL validate rates against appropriate ranges for each purity type
5. WHEN calculations complete THEN each calculator SHALL persist its state independently of other calculators

### Requirement 4

**User Story:** As a user, I want a single logout option for the entire calculator interface, so that I can exit the application without confusion from multiple logout buttons.

#### Acceptance Criteria

1. WHEN viewing the calculator grid THEN the system SHALL display only one logout button for the entire interface
2. WHEN the logout button is clicked THEN the system SHALL log out the user from all calculator instances simultaneously
3. WHEN individual calculators are displayed THEN each calculator SHALL not display its own logout button
4. WHEN the logout action is triggered THEN the system SHALL return the user to the login screen