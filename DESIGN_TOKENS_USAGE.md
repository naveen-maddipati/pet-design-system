# Design Tokens Usage Guide

This guide explains how to use `injectDesignTokens()` and design tokens in your Pet Design System showcase and other applications.

## Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Component Setup](#component-setup)
- [Template Usage](#template-usage)
- [Available Token Categories](#available-token-categories)
- [CSS Variables](#css-variables)
- [Advanced Usage](#advanced-usage)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Overview

Design tokens are the single source of truth for all design decisions in your design system. The `injectDesignTokens()` function makes these tokens available both as TypeScript objects and CSS custom properties.

### What `injectDesignTokens()` does:

1. **Injects CSS Variables**: Makes all design tokens available as CSS custom properties (e.g., `--color-primary`, `--spacing-4`)
2. **Type-Safe Access**: Provides strongly-typed TypeScript objects for all tokens
3. **Runtime Theming**: Enables dynamic theme changes without rebuilding
4. **Global Availability**: Makes tokens accessible throughout your application

## Quick Start

### 1. Import Required Tokens

```typescript
import { 
  injectDesignTokens,
  colors,
  typography,
  fontSizes,
  fontWeights,
  spacing,
  semanticSpacing,
  borderRadius,
  breakpoints,
  allCssVariables
} from '../../dist/design-system';
```

### 2. Basic Component Setup

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-showcase',
  imports: [CommonModule],
  templateUrl: './showcase.html',
  styleUrl: './showcase.scss'
})
export class ShowcaseComponent implements OnInit {
  // Make tokens available in template
  readonly tokens = {
    colors,
    fontSizes,
    fontWeights,
    spacing,
    semanticSpacing,
    borderRadius,
    breakpoints
  };

  ngOnInit() {
    // Inject design tokens as CSS variables
    injectDesignTokens();
  }
}
```

## Component Setup

### Complete Implementation Example

```typescript
import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  injectDesignTokens,
  colors,
  typography,
  fontSizes,
  fontWeights,
  spacing,
  semanticSpacing,
  borderRadius,
  breakpoints,
  allCssVariables
} from '../../dist/design-system';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  // Design tokens available in the component
  readonly tokens = {
    colors,
    typography,
    fontSizes,
    fontWeights,
    spacing,
    semanticSpacing,
    borderRadius,
    breakpoints,
    cssVariables: allCssVariables
  };

  ngOnInit() {
    // Inject design tokens as CSS variables into the document
    injectDesignTokens();
    
    // Optional: Log tokens for debugging
    console.log('🎨 Design Tokens Loaded:', this.tokens);
  }

  // Utility method to access nested token values
  getTokenValue(path: string): string {
    const keys = path.split('.');
    let current: any = this.tokens;
    
    for (const key of keys) {
      current = current?.[key];
    }
    
    return current || '';
  }

  // Example: Get dynamic styles using tokens
  getHeroStyles() {
    return {
      'background-color': this.tokens.colors.surface.background,
      'border-radius': this.tokens.borderRadius.lg,
      'padding': this.tokens.semanticSpacing.layout.lg,
      'border': `1px solid ${this.tokens.colors.border}`
    };
  }

  // Example: Responsive styles based on breakpoints
  getResponsiveClasses() {
    return {
      'mobile': window.innerWidth < parseInt(this.tokens.breakpoints.md),
      'tablet': window.innerWidth >= parseInt(this.tokens.breakpoints.md),
      'desktop': window.innerWidth >= parseInt(this.tokens.breakpoints.lg)
    };
  }
}
```

## Template Usage

### 1. Dynamic Styles with ngStyle

```html
<!-- Apply multiple token-based styles -->
<div class="hero-content" [ngStyle]="getHeroStyles()">
  <h2>Hero Title</h2>
  <p>Hero description text</p>
</div>

<!-- Single style binding -->
<div [style.background-color]="tokens.colors.primary.main">
  Primary background
</div>
```

### 2. Direct Token Binding

```html
<!-- Color tokens -->
<p [style.color]="tokens.colors.primary.main">
  Primary color text
</p>

<p [style.color]="tokens.colors.error.main">
  Error color text
</p>

<!-- Typography tokens -->
<h1 [style.font-size]="tokens.fontSizes['3xl']" 
    [style.font-weight]="tokens.fontWeights.bold">
  Large Bold Heading
</h1>

<p [style.font-size]="tokens.fontSizes.lg" 
   [style.font-weight]="tokens.fontWeights.medium">
  Medium body text
</p>

<!-- Spacing tokens -->
<div [style.padding]="tokens.semanticSpacing.component.lg">
  Large component padding
</div>

<div [style.margin]="tokens.spacing[8]">
  32px margin (spacing[8])
</div>

<!-- Border radius tokens -->
<div [style.border-radius]="tokens.borderRadius.xl">
  Extra large border radius
</div>
```

### 3. Displaying Token Values

```html
<!-- Show actual token values for documentation -->
<div class="token-showcase">
  <h4>Color Tokens</h4>
  <p>Primary: {{ tokens.colors.primary.main }}</p>
  <p>Secondary: {{ tokens.colors.secondary.main }}</p>
  
  <h4>Spacing Tokens</h4>
  <p>Small: {{ tokens.spacing[2] }}</p>
  <p>Medium: {{ tokens.spacing[4] }}</p>
  <p>Large: {{ tokens.spacing[8] }}</p>
  
  <h4>Typography Tokens</h4>
  <p>Base size: {{ tokens.fontSizes.base }}</p>
  <p>Large size: {{ tokens.fontSizes.lg }}</p>
</div>
```

### 4. Conditional Token Usage

```html
<!-- Use different tokens based on conditions -->
<div [style.color]="isError ? tokens.colors.error.main : tokens.colors.success.main">
  Conditional color based on state
</div>

<!-- Responsive spacing -->
<div [style.padding]="isMobile ? tokens.semanticSpacing.component.sm : tokens.semanticSpacing.component.lg">
  Responsive padding
</div>
```

## Available Token Categories

### Colors
```typescript
// Semantic colors (recommended)
tokens.colors.primary.main       // '#2196f3'
tokens.colors.primary.light      // '#64b5f6'
tokens.colors.primary.dark       // '#1976d2'
tokens.colors.primary.contrast   // '#ffffff'

tokens.colors.secondary.main     // '#9c27b0'
tokens.colors.success.main       // '#4caf50'
tokens.colors.error.main         // '#f44336'
tokens.colors.warning.main       // '#ff9800'
tokens.colors.info.main          // '#2196f3'

// Surface colors
tokens.colors.surface.background // '#f5f5f5'
tokens.colors.surface.paper      // '#ffffff'
tokens.colors.text.primary       // '#212121'
tokens.colors.text.secondary     // '#757575'
```

### Spacing
```typescript
// Base spacing scale (4px increments)
tokens.spacing[1]    // '4px'
tokens.spacing[2]    // '8px'
tokens.spacing[4]    // '16px'
tokens.spacing[8]    // '32px'
tokens.spacing[16]   // '64px'

// Semantic spacing (contextual)
tokens.semanticSpacing.component.xs   // '4px'
tokens.semanticSpacing.component.sm   // '8px'
tokens.semanticSpacing.component.md   // '16px'
tokens.semanticSpacing.component.lg   // '24px'

tokens.semanticSpacing.layout.xs      // '16px'
tokens.semanticSpacing.layout.sm      // '32px'
tokens.semanticSpacing.layout.md      // '48px'
tokens.semanticSpacing.layout.lg      // '64px'
```

### Typography
```typescript
// Font sizes
tokens.fontSizes.xs      // '0.75rem'   (12px)
tokens.fontSizes.sm      // '0.875rem'  (14px)
tokens.fontSizes.base    // '1rem'      (16px)
tokens.fontSizes.lg      // '1.125rem'  (18px)
tokens.fontSizes.xl      // '1.25rem'   (20px)
tokens.fontSizes['2xl']  // '1.5rem'    (24px)

// Font weights
tokens.fontWeights.light      // 300
tokens.fontWeights.regular    // 400
tokens.fontWeights.medium     // 500
tokens.fontWeights.semibold   // 600
tokens.fontWeights.bold       // 700
```

### Border Radius
```typescript
tokens.borderRadius.none    // '0'
tokens.borderRadius.sm      // '2px'
tokens.borderRadius.base    // '4px'
tokens.borderRadius.md      // '6px'
tokens.borderRadius.lg      // '8px'
tokens.borderRadius.xl      // '12px'
tokens.borderRadius['2xl']  // '16px'
tokens.borderRadius.full    // '9999px'
```

### Breakpoints
```typescript
tokens.breakpoints.xs    // '480px'
tokens.breakpoints.sm    // '768px'
tokens.breakpoints.md    // '1024px'
tokens.breakpoints.lg    // '1440px'
tokens.breakpoints.xl    // '1441px'
```

## CSS Variables

After calling `injectDesignTokens()`, all tokens are available as CSS custom properties:

### Using in SCSS/CSS

```scss
.my-component {
  // Colors
  background-color: var(--color-primary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  
  // Spacing
  padding: var(--spacing-4);
  margin: var(--spacing-8);
  
  // Typography
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  
  // Border radius
  border-radius: var(--border-radius-lg);
  
  // Responsive design
  @media (min-width: var(--breakpoint-md)) {
    padding: var(--spacing-8);
  }
}
```

### Available CSS Variables

```css
/* Colors */
--color-primary
--color-secondary
--color-success
--color-error
--color-warning
--color-info

/* Spacing */
--spacing-1    /* 4px */
--spacing-2    /* 8px */
--spacing-4    /* 16px */
--spacing-8    /* 32px */

/* Typography */
--font-size-sm
--font-size-base
--font-size-lg
--font-weight-regular
--font-weight-medium
--font-weight-bold

/* Border Radius */
--border-radius-sm
--border-radius-md
--border-radius-lg

/* Breakpoints */
--breakpoint-sm
--breakpoint-md
--breakpoint-lg
```

## Advanced Usage

### 1. Custom Token Injection

```typescript
// Inject tokens to a specific element instead of document root
const customElement = document.querySelector('.themed-section');
injectDesignTokens(customElement);
```

### 2. Runtime Theme Switching

```typescript
// Method to switch themes dynamically
switchTheme(newTheme: 'light' | 'dark') {
  // Update token values and re-inject
  const themeTokens = newTheme === 'dark' ? darkThemeTokens : lightThemeTokens;
  
  // Re-inject with new values
  Object.entries(themeTokens).forEach(([property, value]) => {
    document.documentElement.style.setProperty(property, value);
  });
}
```

### 3. Token-Based Animations

```typescript
// Use tokens for consistent animation durations
@Component({
  template: `
    <div class="animated-element" 
         [style.transition]="'all ' + tokens.transitions.base + ' ease'">
      Animated content
    </div>
  `
})
```

### 4. Programmatic Token Access

```typescript
// Get computed token values
getComputedTokenValue(tokenName: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(`--${tokenName}`)
    .trim();
}

// Example usage
const primaryColor = this.getComputedTokenValue('color-primary');
```

## Best Practices

### 1. ✅ DO: Use Semantic Tokens

```typescript
// Good - semantic meaning
[style.color]="tokens.colors.primary.main"
[style.padding]="tokens.semanticSpacing.component.lg"

// Avoid - raw values
[style.color]="'#2196f3'"
[style.padding]="'24px'"
```

### 2. ✅ DO: Inject Tokens Early

```typescript
ngOnInit() {
  // Inject as early as possible
  injectDesignTokens();
}
```

### 3. ✅ DO: Use TypeScript for Type Safety

```typescript
// Good - type-safe access
const primaryColor: string = tokens.colors.primary.main;

// Avoid - string-based access
const primaryColor = tokens['colors']['primary']['main'];
```

### 4. ✅ DO: Prefer CSS Variables for Static Styles

```scss
// Good for static styles
.button {
  background: var(--color-primary);
  padding: var(--spacing-2) var(--spacing-4);
}
```

```html
<!-- Good for dynamic styles -->
<div [style.color]="isActive ? tokens.colors.primary.main : tokens.colors.text.secondary">
```

### 5. ❌ DON'T: Hardcode Values

```typescript
// Bad
[style.color]="'#2196f3'"
[style.padding]="'16px'"

// Good
[style.color]="tokens.colors.primary.main"
[style.padding]="tokens.spacing[4]"
```

## Troubleshooting

### Common Issues and Solutions

#### 1. "Property 'fontSizes' does not exist on type..."

**Problem**: Incorrect token structure access
```typescript
// Wrong
tokens.typography.fontSizes.lg

// Correct
tokens.fontSizes.lg
```

#### 2. "Can't bind to 'ngStyle' since it isn't a known property"

**Problem**: Missing CommonModule import
```typescript
// Add to component imports
@Component({
  imports: [CommonModule, ...otherImports]
})
```

#### 3. CSS Variables Not Working

**Problem**: `injectDesignTokens()` not called
```typescript
ngOnInit() {
  // Make sure this is called
  injectDesignTokens();
}
```

#### 4. Token Values Showing as Undefined

**Problem**: Incorrect import path or token name
```typescript
// Check import path
import { colors } from '../../dist/design-system';

// Check token exists
console.log('Available tokens:', this.tokens);
```

#### 5. Build Errors with Token Access

**Problem**: Accessing non-existent token properties
```typescript
// Check available properties first
console.log('Font weights:', tokens.fontWeights);
// Use: regular, medium, semibold, bold (not 'normal')
```

### Debugging Tips

1. **Log all tokens**: `console.log('Tokens:', this.tokens);`
2. **Check CSS variables**: Inspect element and look for `--color-*` variables
3. **Verify imports**: Ensure all needed tokens are imported
4. **Check dist folder**: Make sure design system is built properly

## Examples Repository Structure

```
src/
├── app/
│   ├── app.ts              # Main showcase component
│   ├── app.html            # Template with token usage
│   └── app.scss            # Styles using CSS variables
├── components/
│   └── token-demo/         # Reusable token demo component
└── styles/
    └── tokens.scss         # Global token styles
```

---

**Need Help?** Check the design system documentation or refer to the token definitions in `projects/design-system/src/lib/tokens/`.