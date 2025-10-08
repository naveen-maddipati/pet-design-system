import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Grid Layout Component
 * 
 * A flexible CSS Grid wrapper that provides responsive grid layouts.
 * Perfect for creating consistent column-based layouts.
 * 
 * DESIGN SYSTEM CONCEPT: Grid systems provide structure and consistency
 * across different screen sizes while maintaining visual rhythm.
 */

export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'auto-fit' | 'auto-fill';
export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type GridAlign = 'start' | 'center' | 'end' | 'stretch';

@Component({
  selector: 'ds-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="computedClasses()" [style]="computedStyles()">
      <ng-content></ng-content>
    </div>
  `,
  styleUrls: ['./grid.component.scss'],
})
export class GridComponent {
  /**
   * Number of columns or auto-sizing strategy
   */
  @Input() columns: GridColumns = 'auto-fit';
  
  /**
   * Gap between grid items using design tokens
   */
  @Input() gap: GridGap = 'md';
  
  /**
   * Minimum column width (for auto-fit/auto-fill)
   */
  @Input() minColumnWidth = '250px';
  
  /**
   * Vertical alignment of grid items
   */
  @Input() alignItems: GridAlign = 'stretch';
  
  /**
   * Horizontal alignment of grid items
   */
  @Input() justifyItems: GridAlign = 'stretch';
  
  /**
   * Responsive column counts
   */
  @Input() columnsXs?: GridColumns;
  @Input() columnsSm?: GridColumns;
  @Input() columnsMd?: GridColumns;
  @Input() columnsLg?: GridColumns;
  @Input() columnsXl?: GridColumns;
  
  /**
   * Whether grid items should have equal heights
   */
  @Input() equalHeight = true;
  
  /**
   * Custom CSS classes
   */
  @Input() customClasses = '';
  
  /**
   * Computed CSS classes
   */
  computedClasses = computed(() => {
    const classes = ['ds-grid'];
    
    // Base column class
    if (typeof this.columns === 'number') {
      classes.push(`ds-grid--cols-${this.columns}`);
    } else {
      classes.push(`ds-grid--${this.columns}`);
    }
    
    // Gap class
    classes.push(`ds-grid--gap-${this.gap}`);
    
    // Alignment classes
    classes.push(`ds-grid--align-${this.alignItems}`);
    classes.push(`ds-grid--justify-${this.justifyItems}`);
    
    // Equal height modifier
    if (this.equalHeight) classes.push('ds-grid--equal-height');
    
    // Responsive column classes
    if (this.columnsXs) classes.push(`ds-grid--xs-${this.columnsXs}`);
    if (this.columnsSm) classes.push(`ds-grid--sm-${this.columnsSm}`);
    if (this.columnsMd) classes.push(`ds-grid--md-${this.columnsMd}`);
    if (this.columnsLg) classes.push(`ds-grid--lg-${this.columnsLg}`);
    if (this.columnsXl) classes.push(`ds-grid--xl-${this.columnsXl}`);
    
    // Custom classes
    if (this.customClasses) {
      classes.push(...this.customClasses.split(' ').filter(cls => cls.trim()));
    }
    
    return classes.join(' ');
  });
  
  /**
   * Computed inline styles for dynamic values
   */
  computedStyles = computed(() => {
    const styles: { [key: string]: string } = {};
    
    // Set minimum column width for auto-fit/auto-fill
    if (this.columns === 'auto-fit' || this.columns === 'auto-fill') {
      styles['--min-column-width'] = this.minColumnWidth;
    }
    
    return styles;
  });
}