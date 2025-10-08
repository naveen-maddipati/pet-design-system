/**
 * Page Layout Components Export
 * 
 * Pre-built page layout patterns that combine layout primitives
 * to create common page structures.
 * 
 * DESIGN SYSTEM CONCEPT: Page layouts are composition patterns
 * that demonstrate how to combine layout components effectively
 * for specific use cases.
 */

// Article Layout
export { ArticleLayoutComponent } from './article-layout.component';

// Dashboard Layout  
export { DashboardLayoutComponent } from './dashboard-layout.component';

/**
 * Page Layout Component Names
 * 
 * Array of page layout component names for reference
 */
export const PAGE_LAYOUT_COMPONENT_NAMES = [
  'ArticleLayoutComponent',
  'DashboardLayoutComponent',
] as const;

/**
 * Page Layout Types
 * 
 * Common page layout patterns available in the design system
 */
export const PAGE_LAYOUT_TYPES = {
  ARTICLE: 'article',
  DASHBOARD: 'dashboard',
  LANDING: 'landing',
  AUTH: 'auth',
  ERROR: 'error',
} as const;

export type PageLayoutType = typeof PAGE_LAYOUT_TYPES[keyof typeof PAGE_LAYOUT_TYPES];