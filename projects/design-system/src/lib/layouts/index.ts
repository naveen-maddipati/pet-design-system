/**
 * Layout Components Export
 * 
 * This module exports all layout components that form the foundation
 * of the design system's layout plugin architecture.
 * 
 * DESIGN SYSTEM CONCEPT: Layout components provide consistent structure
 * and spacing patterns that can be composed together to create complex
 * page layouts while maintaining design consistency.
 */

// Container Layout
export { ContainerComponent } from './container/container.component';
export type { ContainerSize, ContainerPadding } from './container/container.component';

// Grid Layout
export { GridComponent } from './grid/grid.component';
export type { 
  GridColumns, 
  GridGap, 
  GridAlign 
} from './grid/grid.component';

// Stack Layout
export { StackComponent } from './stack/stack.component';
export type { 
  StackDirection, 
  StackGap, 
  StackAlign, 
  StackJustify, 
  StackWrap 
} from './stack/stack.component';

// Page Layouts
export * from './page-layouts';

/**
 * Layout Component Names
 * 
 * Array of layout component names for reference
 */
export const LAYOUT_COMPONENT_NAMES = [
  'ContainerComponent',
  'GridComponent',
  'StackComponent',
] as const;

/**
 * Layout Plugin Utilities
 * 
 * Helper functions and constants for working with layouts
 */

// Common breakpoints used across layout components
export const LAYOUT_BREAKPOINTS = {
  xs: '480px',
  sm: '768px', 
  md: '1024px',
  lg: '1440px',
  xl: '1441px'
} as const;

// Standard gap sizes
export const LAYOUT_GAPS = [
  'none', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'
] as const;

// Standard alignment options
export const LAYOUT_ALIGNMENTS = [
  'start', 'center', 'end', 'stretch', 'baseline'
] as const;