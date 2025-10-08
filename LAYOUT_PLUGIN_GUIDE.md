# Layout Plugin System Documentation

## Overview

The Layout Plugin System is a comprehensive set of layout components that form the structural foundation of our design system. These components provide consistent spacing, responsive behavior, and composable patterns that can be combined to create complex page layouts while maintaining design consistency.

## Design Philosophy

### Composition Over Configuration
Layout components are designed to be composed together rather than configured with countless options. This approach:
- **Promotes Consistency**: Fewer configuration options lead to more consistent layouts
- **Encourages Reusability**: Simple components can be combined in many ways
- **Improves Maintainability**: Smaller, focused components are easier to understand and maintain
- **Enhances Performance**: Smaller components have better tree-shaking and bundle optimization

### Progressive Enhancement
Our layout system follows a mobile-first, progressive enhancement approach:
- **Mobile-First**: Base styles target small screens, enhancements for larger screens
- **Responsive by Default**: All layout components include responsive behavior
- **Semantic HTML**: Layout components generate proper semantic markup
- **Accessibility First**: Built with ARIA attributes and keyboard navigation support

## Core Layout Components

### Container Component (`ds-container`)

The Container component provides consistent content width and padding across different screen sizes.

#### Key Features:
- **Responsive Sizing**: Predefined breakpoint-based widths (xs, sm, md, lg, xl, full)
- **Consistent Padding**: Standardized padding using design tokens
- **Center Alignment**: Automatically centers content horizontally
- **Overflow Control**: Proper handling of content overflow

#### Usage Examples:

```html
<!-- Basic container -->
<ds-container size="md" padding="lg">
  <h1>Page Title</h1>
  <p>Content goes here...</p>
</ds-container>

<!-- Full-width container with minimal padding -->
<ds-container size="full" padding="sm">
  <nav>Navigation content</nav>
</ds-container>

<!-- Responsive container -->
<ds-container 
  size="lg" 
  padding="md"
  customClasses="my-custom-container">
  Content adapts to screen size
</ds-container>
```

#### Size Reference:
- `xs`: 480px max-width
- `sm`: 768px max-width  
- `md`: 1024px max-width
- `lg`: 1280px max-width
- `xl`: 1440px max-width
- `full`: 100% width (no max-width)

### Grid Component (`ds-grid`)

The Grid component provides a flexible CSS Grid wrapper for creating column-based layouts with responsive behavior.

#### Key Features:
- **Flexible Columns**: Support for fixed counts (1-12) and auto-sizing (auto-fit, auto-fill)
- **Responsive Breakpoints**: Different column counts for different screen sizes
- **Consistent Spacing**: Gap control using design tokens
- **Item Alignment**: Control over both axis alignment
- **Equal Heights**: Optional equal height behavior for grid items

#### Usage Examples:

```html
<!-- Auto-sizing grid -->
<ds-grid columns="auto-fit" gap="lg" minColumnWidth="300px">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</ds-grid>

<!-- Responsive grid -->
<ds-grid 
  columns="1"
  columnsSm="2" 
  columnsMd="3"
  columnsLg="4"
  gap="md"
  equalHeight="true">
  <div>Responsive item 1</div>
  <div>Responsive item 2</div>
  <div>Responsive item 3</div>
  <div>Responsive item 4</div>
</ds-grid>

<!-- 12-column layout system -->
<ds-grid columns="12" gap="md">
  <div class="ds-grid-item--span-8">Main content</div>
  <div class="ds-grid-item--span-4">Sidebar</div>
</ds-grid>
```

#### Grid Item Utilities:
- **Span Classes**: `.ds-grid-item--span-1` through `.ds-grid-item--span-12`
- **Row Span**: `.ds-grid-item--row-span-1` through `.ds-grid-item--row-span-4`
- **Positioning**: `.ds-grid-item--start-1` through `.ds-grid-item--start-12`

### Stack Component (`ds-stack`)

The Stack component provides consistent spacing between elements in vertical or horizontal layouts using Flexbox.

#### Key Features:
- **Directional Control**: Vertical or horizontal stacking
- **Consistent Spacing**: Gap control using design tokens
- **Flexible Alignment**: Control over both main and cross-axis alignment
- **Responsive Direction**: Change direction at different breakpoints
- **Item Behavior**: Control over flex grow/shrink behavior

#### Usage Examples:

```html
<!-- Vertical stack (default) -->
<ds-stack gap="lg">
  <h2>Section Title</h2>
  <p>Section content goes here.</p>
  <button>Call to Action</button>
</ds-stack>

<!-- Horizontal stack with center alignment -->
<ds-stack 
  direction="horizontal" 
  gap="md" 
  align="center" 
  justify="space-between">
  <div>Left content</div>
  <div>Right content</div>
</ds-stack>

<!-- Responsive stack -->
<ds-stack 
  direction="vertical"
  directionMd="horizontal"
  gap="sm"
  gapMd="lg"
  itemsGrow="true">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</ds-stack>
```

#### Stack Item Utilities:
- **Flex Grow**: `.ds-stack-item--grow`, `.ds-stack-item--grow-0`
- **Flex Shrink**: `.ds-stack-item--shrink`, `.ds-stack-item--shrink-0`
- **Flex Basis**: `.ds-stack-item--basis-auto`, `.ds-stack-item--basis-1-2`
- **Self Alignment**: `.ds-stack-item--self-center`, `.ds-stack-item--self-end`
- **Order Control**: `.ds-stack-item--order-first`, `.ds-stack-item--order-last`

## Page Layout Patterns

Page layouts are pre-composed patterns that combine multiple layout primitives to create common page structures.

### Article Layout (`ds-article-layout`)

Optimized for long-form content like blog posts, articles, and documentation.

#### Features:
- **Content-Focused**: Optimized reading experience with proper line lengths
- **Semantic Structure**: Proper HTML5 semantic elements
- **Optional Sections**: Header, meta, actions, sidebar, footer
- **Typography Enhancement**: Built-in styles for headings, paragraphs, lists, etc.

#### Usage:

```html
<ds-article-layout 
  containerSize="md" 
  showSidebar="true"
  showMeta="true">
  
  <!-- Header -->
  <header slot="header">
    <h1>Article Title</h1>
    <nav>Breadcrumbs</nav>
  </header>
  
  <!-- Meta information -->
  <div slot="meta">
    <span>Published: March 15, 2024</span>
    <span>Author: Jane Doe</span>
    <span>Reading time: 5 min</span>
  </div>
  
  <!-- Main article content -->
  <article>
    <p>Article content goes here...</p>
    <h2>Section heading</h2>
    <p>More content...</p>
  </article>
  
  <!-- Actions -->
  <div slot="actions">
    <button>Share</button>
    <button>Save</button>
  </div>
  
  <!-- Sidebar -->
  <aside slot="sidebar">
    <h3>Related Articles</h3>
    <ul>
      <li><a href="#">Related link 1</a></li>
      <li><a href="#">Related link 2</a></li>
    </ul>
  </aside>
  
  <!-- Footer -->
  <footer slot="footer">
    <p>Copyright notice</p>
  </footer>
  
</ds-article-layout>
```

### Dashboard Layout (`ds-dashboard-layout`)

Optimized for admin interfaces and data-heavy applications.

#### Features:
- **Full-Screen Layout**: Uses entire viewport height
- **Collapsible Sidebar**: Supports collapsed state for more content space
- **Sticky Header**: Header remains visible during scrolling
- **Widget System**: Built-in styling for dashboard widgets and cards
- **Mobile Responsive**: Responsive behavior including mobile sidebar overlay

#### Usage:

```html
<ds-dashboard-layout 
  showSidebar="true"
  sidebarCollapsed="false"
  showStats="true">
  
  <!-- Header -->
  <header slot="header">
    <nav>
      <div>App Logo</div>
      <div>User Menu</div>
    </nav>
  </header>
  
  <!-- Sidebar -->
  <nav slot="sidebar">
    <ul>
      <li><a href="/dashboard">Dashboard</a></li>
      <li><a href="/users">Users</a></li>
      <li><a href="/settings">Settings</a></li>
    </ul>
  </nav>
  
  <!-- Page Header -->
  <div slot="page-header">
    <div class="breadcrumb">
      <a href="/">Home</a>
      <span class="separator">/</span>
      <span>Dashboard</span>
    </div>
    <h1>Dashboard Overview</h1>
  </div>
  
  <!-- Stats/KPIs -->
  <div slot="stats">
    <ds-grid columns="auto-fit" gap="lg" minColumnWidth="250px">
      <div class="stat-card">
        <div class="stat-value">1,234</div>
        <div class="stat-label">Total Users</div>
        <div class="stat-change positive">+12%</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">$45,678</div>
        <div class="stat-label">Revenue</div>
        <div class="stat-change positive">+8%</div>
      </div>
    </ds-grid>
  </div>
  
  <!-- Main Content -->
  <ds-grid columns="2" gap="lg">
    <div class="dashboard-widget">
      <div class="widget-header">
        <h3 class="widget-title">Recent Activity</h3>
        <div class="widget-actions">
          <button>Refresh</button>
        </div>
      </div>
      <div class="widget-content">
        <!-- Widget content -->
      </div>
    </div>
    
    <div class="dashboard-widget">
      <div class="widget-header">
        <h3 class="widget-title">Analytics</h3>
      </div>
      <div class="widget-content">
        <!-- Chart or data visualization -->
      </div>
    </div>
  </ds-grid>
  
</ds-dashboard-layout>
```

## Composition Patterns

### Card Grid Pattern
Combine Grid and Container for responsive card layouts:

```html
<ds-container size="lg" padding="lg">
  <ds-grid columns="auto-fit" gap="lg" minColumnWidth="300px">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
  </ds-grid>
</ds-container>
```

### Hero Section Pattern
Combine Stack and Container for hero sections:

```html
<ds-container size="xl" padding="lg">
  <ds-stack gap="xl" align="center" fillHeight>
    <h1>Hero Title</h1>
    <p>Hero description</p>
    <ds-stack direction="horizontal" gap="md">
      <button>Primary Action</button>
      <button>Secondary Action</button>
    </ds-stack>
  </ds-stack>
</ds-container>
```

### Sidebar Layout Pattern
Combine Grid and Stack for sidebar layouts:

```html
<ds-container size="full" padding="none">
  <ds-grid columns="12" gap="none" fillHeight>
    <aside class="ds-grid-item--span-3">
      <ds-stack gap="lg" padding="lg">
        <nav>Navigation</nav>
        <div>Sidebar content</div>
      </ds-stack>
    </aside>
    <main class="ds-grid-item--span-9">
      <ds-container size="lg" padding="lg">
        <ds-stack gap="lg">
          <h1>Main Content</h1>
          <p>Content goes here...</p>
        </ds-stack>
      </ds-container>
    </main>
  </ds-grid>
</ds-container>
```

## Best Practices

### 1. Start with Semantic HTML
Always use appropriate semantic HTML elements within layout components:

```html
<!-- Good -->
<ds-article-layout>
  <header slot="header">
    <h1>Article Title</h1>
  </header>
  <article>
    <p>Content...</p>
  </article>
</ds-article-layout>

<!-- Avoid -->
<ds-article-layout>
  <div slot="header">
    <div>Article Title</div>
  </div>
  <div>
    <div>Content...</div>
  </div>
</ds-article-layout>
```

### 2. Use Design Tokens for Consistency
Always use the provided gap and spacing options rather than custom CSS:

```html
<!-- Good -->
<ds-stack gap="lg">
  <div>Item 1</div>
  <div>Item 2</div>
</ds-stack>

<!-- Avoid -->
<ds-stack gap="none" style="gap: 32px;">
  <div>Item 1</div>
  <div>Item 2</div>
</ds-stack>
```

### 3. Compose Rather Than Configure
Prefer composing multiple simple components over one complex component:

```html
<!-- Good - Composable -->
<ds-container size="lg" padding="md">
  <ds-stack gap="xl">
    <ds-grid columns="auto-fit" gap="lg">
      <div>Card 1</div>
      <div>Card 2</div>
    </ds-grid>
    <ds-stack direction="horizontal" justify="center" gap="md">
      <button>Previous</button>
      <button>Next</button>
    </ds-stack>
  </ds-stack>
</ds-container>

<!-- Avoid - Monolithic -->
<custom-card-grid-with-pagination 
  containerSize="lg"
  cardGap="lg" 
  paginationGap="md"
  paginationAlign="center">
</custom-card-grid-with-pagination>
```

### 4. Consider Performance
Use appropriate components for your use case:

- **Grid**: Use for 2D layouts (rows and columns)
- **Stack**: Use for 1D layouts (single direction)
- **Container**: Use for content width constraints
- **Page Layouts**: Use for full page structures

### 5. Test Responsive Behavior
Always test layouts across different screen sizes:

```html
<!-- Good - Responsive -->
<ds-grid 
  columns="1"
  columnsSm="2"
  columnsMd="3"
  gap="sm"
  gapMd="lg">
  <!-- Content -->
</ds-grid>
```

## Accessibility Considerations

### 1. Semantic Structure
Layout components generate proper semantic HTML and maintain document outline.

### 2. Keyboard Navigation
All interactive elements within layouts support keyboard navigation.

### 3. Screen Reader Support
Layout components include appropriate ARIA attributes and landmarks.

### 4. Focus Management
Focus is properly managed when layout components change state (e.g., sidebar collapse).

### 5. Color Contrast
All text within layout components meets WCAG contrast requirements.

## Troubleshooting

### Common Issues

#### 1. Grid Items Not Sizing Correctly
**Problem**: Grid items overflow or don't fill available space.
**Solution**: Use `minColumnWidth` property for auto-sizing grids, or ensure proper span classes for fixed grids.

#### 2. Stack Items Not Aligning
**Problem**: Items in a stack don't align as expected.
**Solution**: Check the `align` and `justify` properties, and ensure you're using the correct direction.

#### 3. Container Not Centering
**Problem**: Container content appears off-center.
**Solution**: Verify parent element has proper display properties and the container has appropriate size settings.

#### 4. Responsive Breakpoints Not Working
**Problem**: Responsive props don't take effect.
**Solution**: Check that responsive props use correct naming (e.g., `columnsMd` not `columnsmd`).

### Performance Tips

1. **Avoid Deeply Nested Layouts**: Keep layout nesting to a reasonable depth (3-4 levels max)
2. **Use Appropriate Components**: Don't use Grid for simple vertical layouts (use Stack instead)
3. **Optimize Custom Classes**: When using `customClasses`, prefer utility classes over complex custom CSS
4. **Test on Devices**: Always test responsive behavior on actual devices, not just browser dev tools

## Migration Guide

### From Custom CSS Layouts

1. **Identify Layout Patterns**: Map existing CSS layouts to appropriate layout components
2. **Replace Float/Position**: Replace float and position-based layouts with Grid/Stack
3. **Update Spacing**: Replace manual margins/padding with gap properties
4. **Add Responsiveness**: Implement responsive behavior using component props

### From Other Frameworks

1. **Bootstrap Grid**: Map Bootstrap grid classes to Grid component props
2. **Flexbox Utilities**: Replace flexbox utility classes with Stack component
3. **Container Classes**: Replace container utility classes with Container component

## Advanced Patterns

### Custom Layout Components

You can create custom layout components by composing existing ones:

```typescript
@Component({
  selector: 'app-card-grid',
  template: `
    <ds-container [size]="containerSize" [padding]="containerPadding">
      <ds-grid 
        [columns]="columns"
        [gap]="gap"
        [minColumnWidth]="minColumnWidth">
        <ng-content></ng-content>
      </ds-grid>
    </ds-container>
  `
})
export class CardGridComponent {
  @Input() containerSize: ContainerSize = 'lg';
  @Input() containerPadding: ContainerPadding = 'lg';
  @Input() columns: GridColumns = 'auto-fit';
  @Input() gap: GridGap = 'lg';
  @Input() minColumnWidth = '300px';
}
```

### Layout Context Service

For complex applications, consider creating a layout context service:

```typescript
@Injectable()
export class LayoutService {
  private sidebarCollapsed = signal(false);
  private currentBreakpoint = signal<string>('md');
  
  toggleSidebar(): void {
    this.sidebarCollapsed.update(value => !value);
  }
  
  isSidebarCollapsed(): boolean {
    return this.sidebarCollapsed();
  }
}
```

This documentation provides a comprehensive guide to using the Layout Plugin System effectively. Remember that the goal is to create consistent, accessible, and maintainable layouts that scale with your application's needs.