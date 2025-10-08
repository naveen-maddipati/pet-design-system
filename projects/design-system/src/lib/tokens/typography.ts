/**
 * Design Tokens - Typography System
 * 
 * Typography tokens define our text styles and hierarchy.
 * These provide consistent text rendering across all components.
 * 
 * LEARNING: Typography systems create visual hierarchy and improve readability.
 * They ensure consistent text treatment throughout the application.
 */

// ========================================
// FONT FAMILIES
// ========================================

export const fontFamilies = {
  // Primary font for body text and UI
  primary: [
    'Inter',           // Modern, highly readable
    'system-ui',       // System font fallback
    '-apple-system',   // iOS/macOS
    'BlinkMacSystemFont', // macOS
    'Segoe UI',        // Windows
    'Roboto',          // Android/Material Design
    'sans-serif'       // Generic fallback
  ].join(', '),
  
  // Secondary font for headings (optional)
  heading: [
    'Inter',
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'sans-serif'
  ].join(', '),
  
  // Monospace font for code
  mono: [
    'JetBrains Mono',
    'Fira Code',
    'Consolas',
    'Monaco',
    'monospace'
  ].join(', '),
} as const;

// ========================================
// FONT WEIGHTS
// ========================================

export const fontWeights = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

// ========================================
// FONT SIZES
// ========================================
// Using a modular scale for harmonious sizing

export const fontSizes = {
  // Small text
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  
  // Body text
  base: '1rem',     // 16px (browser default)
  lg: '1.125rem',   // 18px
  
  // Headings
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem', // 36px
  '5xl': '3rem',    // 48px
  '6xl': '3.75rem', // 60px
} as const;

// ========================================
// LINE HEIGHTS
// ========================================
// Relative line heights for better vertical rhythm

export const lineHeights = {
  none: 1,
  tight: 1.25,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
} as const;

// ========================================
// LETTER SPACING
// ========================================

export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;

// ========================================
// TYPOGRAPHY SCALE
// ========================================
// Predefined text styles for common use cases

export const typography = {
  // Display text (large headlines)
  display: {
    fontSize: fontSizes['6xl'],
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.tight,
    fontFamily: fontFamilies.heading,
  },
  
  // Page titles
  h1: {
    fontSize: fontSizes['5xl'],
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.tight,
    fontFamily: fontFamilies.heading,
  },
  
  // Section titles
  h2: {
    fontSize: fontSizes['4xl'],
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.heading,
  },
  
  // Subsection titles
  h3: {
    fontSize: fontSizes['3xl'],
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.heading,
  },
  
  // Component titles
  h4: {
    fontSize: fontSizes['2xl'],
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.heading,
  },
  
  // Small headings
  h5: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.heading,
  },
  
  // Smallest headings
  h6: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.heading,
  },
  
  // Body text variants
  bodyLarge: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.relaxed,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.primary,
  },
  
  body: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.primary,
  },
  
  bodySmall: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.primary,
  },
  
  // Special text styles
  caption: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontFamily: fontFamilies.primary,
  },
  
  overline: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.widest,
    fontFamily: fontFamilies.primary,
    textTransform: 'uppercase' as const,
  },
  
  // Code text
  code: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.mono,
  },
  
  // Button text
  button: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontFamily: fontFamilies.primary,
    textTransform: 'uppercase' as const,
  },
  
  // Link text
  link: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamilies.primary,
    textDecoration: 'underline' as const,
  },
} as const;

// ========================================
// CSS CUSTOM PROPERTIES
// ========================================

export const typographyVariables = {
  // Font families
  '--font-family-primary': fontFamilies.primary,
  '--font-family-heading': fontFamilies.heading,
  '--font-family-mono': fontFamilies.mono,
  
  // Font weights
  '--font-weight-light': fontWeights.light.toString(),
  '--font-weight-regular': fontWeights.regular.toString(),
  '--font-weight-medium': fontWeights.medium.toString(),
  '--font-weight-semibold': fontWeights.semibold.toString(),
  '--font-weight-bold': fontWeights.bold.toString(),
  
  // Font sizes
  '--font-size-xs': fontSizes.xs,
  '--font-size-sm': fontSizes.sm,
  '--font-size-base': fontSizes.base,
  '--font-size-lg': fontSizes.lg,
  '--font-size-xl': fontSizes.xl,
  '--font-size-2xl': fontSizes['2xl'],
  '--font-size-3xl': fontSizes['3xl'],
  '--font-size-4xl': fontSizes['4xl'],
  '--font-size-5xl': fontSizes['5xl'],
  '--font-size-6xl': fontSizes['6xl'],
  
  // Line heights
  '--line-height-none': lineHeights.none.toString(),
  '--line-height-tight': lineHeights.tight.toString(),
  '--line-height-normal': lineHeights.normal.toString(),
  '--line-height-relaxed': lineHeights.relaxed.toString(),
  '--line-height-loose': lineHeights.loose.toString(),
} as const;

// ========================================
// LEARNING NOTES
// ========================================
/*
TYPOGRAPHY SYSTEM PRINCIPLES:

1. MODULAR SCALE: Font sizes follow a mathematical ratio for visual harmony.

2. SEMANTIC NAMING: 'h1', 'body', 'caption' are more meaningful than 'large', 'medium'.

3. RELATIVE UNITS: Using rem for scalability and accessibility.

4. LINE HEIGHT: Proper spacing between lines improves readability.

5. FONT STACKS: Fallback fonts ensure text displays on all systems.

ACCESSIBILITY CONSIDERATIONS:
- Minimum 16px base font size for readability
- Sufficient contrast ratios for text colors
- Relative line heights that work at different zoom levels
- System font fallbacks for performance

DESIGN SYSTEM BENEFITS:
- Consistent text hierarchy
- Easy to maintain and update
- Better performance with font loading
- Responsive typography support
- Accessible by default

USAGE EXAMPLES:
- Angular: [ngStyle]="typography.h1"
- CSS: font-size: var(--font-size-xl);
- SCSS: @include typography('body');
*/