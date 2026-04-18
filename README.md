## Approach & Assumptions

### 1. Desktop-First Design

The implementation was built with a desktop-first approach to closely match the Figma design with pixel-perfect accuracy. Layout, spacing, typography, and component structure were aligned as closely as possible to the provided design.

### 2. Dynamic Content Handling

All content (hero section, feature section, products, and text content) is loaded dynamically from a local JSON file using a simulated API with artificial delay. No static text is hardcoded in components.

### 3. Responsive Behavior

The layout adapts across screen sizes:

- Desktop: 3 cards visible in carousel
- Tablet: 2 cards visible
- Mobile: 1 card visible with proper swipe/slide behavior

Responsive logic is handled using a combination of CSS media queries and dynamic JavaScript calculations.

### 4. Carousel Implementation

A custom carousel was built using React hooks:

- Maintains current index state
- Adjusts translation based on items per view
- Handles edge boundaries
- Supports responsive sliding behavior

### 5. Loading & Error States

Skeleton loaders are displayed while data is being fetched. Error handling is implemented with a retry mechanism.

### 6. Styling Strategy

- CSS Modules used for component-level styling
- Global styles and variables defined separately
- Design tokens (colors, spacing, gradients) reused consistently

### 7. Assumptions Made

- Images were exported from Figma and stored in the public directory
- Font (Raleway) was used based on design similarity
- Exact pixel values were approximated where Figma values were not explicitly defined
- Carousel behavior was implemented to slide one item at a time

### 8. Enhancements & Polish

- Smooth hover and transition effects
- Styled arrow navigation buttons
- Gradient text and button styling
- Clean spacing and alignment for better visual hierarchy
