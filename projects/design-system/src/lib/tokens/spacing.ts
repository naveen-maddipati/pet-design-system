/**
 * Design Tokens - Spacing System
 * 
 * Spacing tokens define consistent spacing throughout the design system.
 * They create visual rhythm and help maintain consistent layouts.
 * 
 * LEARNING: A consistent spacing system makes layouts feel harmonious
 * and helps developers build consistent interfaces without guessing.
 */

// ========================================
// BASE SPACING UNIT
// ========================================
// Everything is based on a 4px or 8px grid system
// This creates mathematical harmony and aligns with CSS box model

const baseUnit = 4; // 4px base unit

// ========================================
// SPACING SCALE
// ========================================
// Using a consistent scale based on our base unit

export const spacing = {
  // No space
  none: '0',
  
  // Micro spacing (for fine adjustments)
  px: '1px',
  '0.5': `${baseUnit * 0.5}px`, // 2px
  
  // Small spacing
  1: `${baseUnit * 1}px`,  // 4px
  2: `${baseUnit * 2}px`,  // 8px
  3: `${baseUnit * 3}px`,  // 12px
  4: `${baseUnit * 4}px`,  // 16px
  5: `${baseUnit * 5}px`,  // 20px
  6: `${baseUnit * 6}px`,  // 24px
  
  // Medium spacing
  7: `${baseUnit * 7}px`,  // 28px
  8: `${baseUnit * 8}px`,  // 32px
  9: `${baseUnit * 9}px`,  // 36px
  10: `${baseUnit * 10}px`, // 40px
  11: `${baseUnit * 11}px`, // 44px
  12: `${baseUnit * 12}px`, // 48px
  
  // Large spacing
  14: `${baseUnit * 14}px`, // 56px
  16: `${baseUnit * 16}px`, // 64px
  20: `${baseUnit * 20}px`, // 80px
  24: `${baseUnit * 24}px`, // 96px
  28: `${baseUnit * 28}px`, // 112px
  32: `${baseUnit * 32}px`, // 128px
  
  // Extra large spacing
  36: `${baseUnit * 36}px`, // 144px
  40: `${baseUnit * 40}px`, // 160px
  44: `${baseUnit * 44}px`, // 176px
  48: `${baseUnit * 48}px`, // 192px
  52: `${baseUnit * 52}px`, // 208px
  56: `${baseUnit * 56}px`, // 224px
  60: `${baseUnit * 60}px`, // 240px
  64: `${baseUnit * 64}px`, // 256px
  72: `${baseUnit * 72}px`, // 288px
  80: `${baseUnit * 80}px`, // 320px
  96: `${baseUnit * 96}px`, // 384px
} as const;

// ========================================
// SEMANTIC SPACING
// ========================================
// Spacing with semantic meaning for common use cases

export const semanticSpacing = {
  // Component internal spacing
  component: {
    xs: spacing[1],      // 4px - very tight
    sm: spacing[2],      // 8px - tight
    md: spacing[4],      // 16px - default
    lg: spacing[6],      // 24px - comfortable
    xl: spacing[8],      // 32px - spacious
  },
  
  // Layout spacing
  layout: {
    xs: spacing[4],      // 16px - minimal section spacing
    sm: spacing[8],      // 32px - small section spacing
    md: spacing[12],     // 48px - default section spacing
    lg: spacing[16],     // 64px - large section spacing
    xl: spacing[24],     // 96px - extra large section spacing
  },
  
  // Container padding
  container: {
    xs: spacing[4],      // 16px - mobile padding
    sm: spacing[6],      // 24px - tablet padding
    md: spacing[8],      // 32px - desktop padding
    lg: spacing[12],     // 48px - large screen padding
    xl: spacing[16],     // 64px - extra large padding
  },
  
  // Form spacing
  form: {
    fieldGap: spacing[4],    // 16px - gap between form fields
    groupGap: spacing[6],    // 24px - gap between form groups
    sectionGap: spacing[8],  // 32px - gap between form sections
  },
  
  // Card spacing
  card: {
    padding: spacing[6],     // 24px - default card padding
    gap: spacing[4],         // 16px - gap between card elements
  },
  
  // Button spacing
  button: {
    paddingX: spacing[4],    // 16px - horizontal button padding
    paddingY: spacing[2],    // 8px - vertical button padding
    gap: spacing[2],         // 8px - gap between button elements
  },
  
  // List spacing
  list: {
    itemGap: spacing[2],     // 8px - gap between list items
    groupGap: spacing[4],    // 16px - gap between list groups
  },
} as const;

// ========================================
// BORDER RADIUS
// ========================================
// Consistent border radius values for rounded corners

export const borderRadius = {
  none: '0',
  sm: '2px',
  base: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  full: '9999px', // For circular elements
} as const;

// ========================================
// SHADOWS (ELEVATION)
// ========================================
// Consistent shadows for depth and elevation

export const shadows = {
  none: 'none',
  
  // Subtle shadows
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  
  // Default shadows
  base: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  md: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  lg: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  
  // Prominent shadows
  xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  '2xl': '0 50px 100px -20px rgba(0, 0, 0, 0.25)',
  
  // Special shadows
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  outline: '0 0 0 3px rgba(66, 153, 225, 0.5)', // Focus outline
} as const;

// ========================================
// CSS CUSTOM PROPERTIES
// ========================================

export const spacingVariables = {
  // Spacing scale
  '--spacing-none': spacing.none,
  '--spacing-px': spacing.px,
  '--spacing-0-5': spacing['0.5'],
  '--spacing-1': spacing[1],
  '--spacing-2': spacing[2],
  '--spacing-3': spacing[3],
  '--spacing-4': spacing[4],
  '--spacing-5': spacing[5],
  '--spacing-6': spacing[6],
  '--spacing-8': spacing[8],
  '--spacing-10': spacing[10],
  '--spacing-12': spacing[12],
  '--spacing-16': spacing[16],
  '--spacing-20': spacing[20],
  '--spacing-24': spacing[24],
  '--spacing-32': spacing[32],
  '--spacing-40': spacing[40],
  '--spacing-48': spacing[48],
  '--spacing-56': spacing[56],
  '--spacing-64': spacing[64],
  
  // Border radius
  '--border-radius-none': borderRadius.none,
  '--border-radius-sm': borderRadius.sm,
  '--border-radius-base': borderRadius.base,
  '--border-radius-md': borderRadius.md,
  '--border-radius-lg': borderRadius.lg,
  '--border-radius-xl': borderRadius.xl,
  '--border-radius-2xl': borderRadius['2xl'],
  '--border-radius-3xl': borderRadius['3xl'],
  '--border-radius-full': borderRadius.full,
  
  // Shadows
  '--shadow-none': shadows.none,
  '--shadow-xs': shadows.xs,
  '--shadow-sm': shadows.sm,
  '--shadow-base': shadows.base,
  '--shadow-md': shadows.md,
  '--shadow-lg': shadows.lg,
  '--shadow-xl': shadows.xl,
  '--shadow-2xl': shadows['2xl'],
  '--shadow-inner': shadows.inner,
  '--shadow-outline': shadows.outline,
} as const;

// ========================================
// BREAKPOINTS
// ========================================
// Responsive design breakpoints

export const breakpoints = {
  xs: '0px',        // Extra small devices
  sm: '576px',      // Small devices (landscape phones)
  md: '768px',      // Medium devices (tablets)
  lg: '992px',      // Large devices (desktops)
  xl: '1200px',     // Extra large devices (large desktops)
  '2xl': '1400px',  // Extra extra large devices
} as const;

// ========================================
// LEARNING NOTES
// ========================================
/*
SPACING SYSTEM PRINCIPLES:

1. BASE UNIT: Everything is a multiple of 4px for mathematical harmony.

2. CONSISTENT SCALE: Predictable spacing makes layouts feel intentional.

3. SEMANTIC NAMING: 'component.md' is more meaningful than '16px'.

4. RESPONSIVE: Spacing can adapt to different screen sizes.

5. ELEVATION: Shadows create depth and visual hierarchy.

DESIGN BENEFITS:
- Consistent visual rhythm
- Faster development (no guessing)
- Easy to maintain and update
- Scalable across different screen sizes
- Professional, polished appearance

ACCESSIBILITY CONSIDERATIONS:
- Adequate touch targets (minimum 44px)
- Sufficient spacing for readability
- Focus states with proper outline spacing
- Consistent spacing aids navigation

USAGE EXAMPLES:
- CSS: margin: var(--spacing-4);
- Angular: [style.padding]="spacing[6]"
- SCSS: padding: map-get($spacing, 4);

COMMON PATTERNS:
- Use spacing[4] (16px) as default for most elements
- Use semantic spacing for consistent component patterns
- Use layout spacing for page-level spacing
- Use shadows to create visual hierarchy
*/