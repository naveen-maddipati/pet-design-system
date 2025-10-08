/**
 * Design Tokens - Main Export
 * 
 * This file exports all design tokens for easy consumption.
 * Import from here to get access to all design system primitives.
 */

// Export all token categories
export * from './colors';
export * from './typography';
export * from './spacing';

// Re-export commonly used tokens for convenience
export {
  semanticColors as colors,
  cssVariables as colorVariables,
} from './colors';

export {
  typography,
  fontFamilies,
  fontWeights,
  fontSizes,
  typographyVariables,
} from './typography';

export {
  spacing,
  semanticSpacing,
  borderRadius,
  shadows,
  spacingVariables,
  breakpoints,
} from './spacing';

// Export all CSS variables combined for easy injection
import { cssVariables } from './colors';
import { typographyVariables } from './typography';
import { spacingVariables } from './spacing';

export const allCssVariables = {
  ...cssVariables,
  ...typographyVariables,
  ...spacingVariables,
} as const;

/**
 * Utility function to inject all CSS variables into the document
 * This can be called in your app's initialization to set up the design tokens
 */
export function injectDesignTokens(element: HTMLElement = document.documentElement): void {
  Object.entries(allCssVariables).forEach(([property, value]) => {
    element.style.setProperty(property, value);
  });
}

// ========================================
// DESIGN TOKEN DOCUMENTATION
// ========================================
/*
USAGE GUIDE:

1. IMPORT TOKENS:
   import { colors, typography, spacing } from '@design-system/tokens';

2. USE IN COMPONENTS:
   - TypeScript: color: colors.primary.main
   - Template: [style.color]="colors.primary.main"
   - CSS: color: var(--color-primary);

3. INJECT CSS VARIABLES:
   import { injectDesignTokens } from '@design-system/tokens';
   injectDesignTokens(); // Call this in your app initialization

4. STORYBOOK INTEGRATION:
   These tokens can be used in Storybook stories to maintain consistency.

BENEFITS:
- Single source of truth for all design decisions
- Easy to maintain and update
- Type-safe usage in TypeScript
- Consistent naming and organization
- Runtime theming support with CSS variables

EXTENDING:
To add new tokens:
1. Create new token files in this directory
2. Export them from this index file
3. Add CSS variables if needed
4. Update documentation
*/