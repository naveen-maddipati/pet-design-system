/**
 * Design Tokens - Color Palette
 * 
 * These tokens define our color system and serve as the single source of truth
 * for all color decisions in the design system.
 * 
 * LEARNING: Design tokens provide consistency and make it easy to maintain
 * themes. They abstract design decisions from implementation details.
 */

// ========================================
// PRIMITIVE COLORS (Base palette)
// ========================================
// These are the raw color values that don't change based on context

export const primitiveColors = {
  // Primary brand colors
  blue: {
    50: '#e3f2fd',
    100: '#bbdefb',
    200: '#90caf9',
    300: '#64b5f6',
    400: '#42a5f5',
    500: '#2196f3', // Main brand color
    600: '#1e88e5',
    700: '#1976d2',
    800: '#1565c0',
    900: '#0d47a1',
  },
  
  // Secondary colors
  purple: {
    50: '#f3e5f5',
    100: '#e1bee7',
    200: '#ce93d8',
    300: '#ba68c8',
    400: '#ab47bc',
    500: '#9c27b0', // Secondary brand color
    600: '#8e24aa',
    700: '#7b1fa2',
    800: '#6a1b9a',
    900: '#4a148c',
  },
  
  // Neutral colors (for text, backgrounds, borders)
  gray: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  
  // Semantic colors (for feedback and status)
  green: {
    50: '#e8f5e8',
    100: '#c8e6c8',
    200: '#a5d6a5',
    300: '#81c784',
    400: '#66bb6a',
    500: '#4caf50', // Success color
    600: '#43a047',
    700: '#388e3c',
    800: '#2e7d32',
    900: '#1b5e20',
  },
  
  red: {
    50: '#ffebee',
    100: '#ffcdd2',
    200: '#ef9a9a',
    300: '#e57373',
    400: '#ef5350',
    500: '#f44336', // Error color
    600: '#e53935',
    700: '#d32f2f',
    800: '#c62828',
    900: '#b71c1c',
  },
  
  orange: {
    50: '#fff3e0',
    100: '#ffe0b2',
    200: '#ffcc80',
    300: '#ffb74d',
    400: '#ffa726',
    500: '#ff9800', // Warning color
    600: '#fb8c00',
    700: '#f57c00',
    800: '#ef6c00',
    900: '#e65100',
  },
  
  // Pure colors for high contrast
  white: '#ffffff',
  black: '#000000',
} as const;

// ========================================
// SEMANTIC COLORS (Context-aware)
// ========================================
// These colors have meaning and change based on theme (light/dark)

export const semanticColors = {
  // Primary brand colors
  primary: {
    main: primitiveColors.blue[500],
    light: primitiveColors.blue[300],
    dark: primitiveColors.blue[700],
    contrast: primitiveColors.white,
  },
  
  // Secondary brand colors
  secondary: {
    main: primitiveColors.purple[500],
    light: primitiveColors.purple[300],
    dark: primitiveColors.purple[700],
    contrast: primitiveColors.white,
  },
  
  // Status colors for feedback
  success: {
    main: primitiveColors.green[500],
    light: primitiveColors.green[300],
    dark: primitiveColors.green[700],
    contrast: primitiveColors.white,
  },
  
  error: {
    main: primitiveColors.red[500],
    light: primitiveColors.red[300],
    dark: primitiveColors.red[700],
    contrast: primitiveColors.white,
  },
  
  warning: {
    main: primitiveColors.orange[500],
    light: primitiveColors.orange[300],
    dark: primitiveColors.orange[700],
    contrast: primitiveColors.black,
  },
  
  info: {
    main: primitiveColors.blue[400],
    light: primitiveColors.blue[200],
    dark: primitiveColors.blue[600],
    contrast: primitiveColors.white,
  },
  
  // Surface colors (backgrounds, cards, etc.)
  surface: {
    background: primitiveColors.gray[50],
    paper: primitiveColors.white,
    elevated: primitiveColors.white,
    disabled: primitiveColors.gray[100],
  },
  
  // Text colors
  text: {
    primary: primitiveColors.gray[900],
    secondary: primitiveColors.gray[700],
    disabled: primitiveColors.gray[400],
    hint: primitiveColors.gray[500],
  },
  
  // Divider and border colors
  divider: primitiveColors.gray[200],
  border: primitiveColors.gray[300],
  
} as const;

// ========================================
// CSS CUSTOM PROPERTIES (CSS Variables)
// ========================================
// These can be used in SCSS/CSS and easily overridden for theming

export const cssVariables = {
  // Generate CSS custom properties for easy theming
  '--color-primary': semanticColors.primary.main,
  '--color-primary-light': semanticColors.primary.light,
  '--color-primary-dark': semanticColors.primary.dark,
  '--color-primary-contrast': semanticColors.primary.contrast,
  
  '--color-secondary': semanticColors.secondary.main,
  '--color-secondary-light': semanticColors.secondary.light,
  '--color-secondary-dark': semanticColors.secondary.dark,
  '--color-secondary-contrast': semanticColors.secondary.contrast,
  
  '--color-success': semanticColors.success.main,
  '--color-error': semanticColors.error.main,
  '--color-warning': semanticColors.warning.main,
  '--color-info': semanticColors.info.main,
  
  '--color-background': semanticColors.surface.background,
  '--color-surface': semanticColors.surface.paper,
  '--color-text-primary': semanticColors.text.primary,
  '--color-text-secondary': semanticColors.text.secondary,
  '--color-border': semanticColors.border,
  '--color-divider': semanticColors.divider,
} as const;

// ========================================
// LEARNING NOTES
// ========================================
/*
WHY THIS STRUCTURE?

1. PRIMITIVE COLORS: Raw values that don't change. These are our palette.

2. SEMANTIC COLORS: Colors with meaning. "Primary" is more meaningful than "blue-500".
   This allows us to change the actual color without changing code everywhere.

3. CSS VARIABLES: Allow runtime theming and easy integration with CSS/SCSS.

DESIGN SYSTEM BENEFITS:
- Single source of truth for colors
- Easy to maintain and update
- Consistent color usage across components
- Support for theming (light/dark modes)
- Better developer experience with meaningful names

USAGE EXAMPLES:
- TypeScript: semanticColors.primary.main
- SCSS: var(--color-primary)
- Angular Material: Will integrate with their theming system
*/