import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Container Layout Component
 * 
 * A responsive container that centers content and provides consistent padding.
 * This is a foundational layout component that other layouts can build upon.
 * 
 * DESIGN SYSTEM CONCEPT: Layout components are the building blocks of page structure.
 * They handle spacing, alignment, and responsive behavior while remaining content-agnostic.
 */

export type ContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
export type ContainerPadding = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'ds-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="computedClasses()">
      <ng-content></ng-content>
    </div>
  `,
  styleUrls: ['./container.component.scss'],
})
export class ContainerComponent {
  /**
   * Maximum width of the container
   * Maps to design system breakpoints
   */
  @Input() size: ContainerSize = 'lg';
  
  /**
   * Horizontal padding using design tokens
   */
  @Input() padding: ContainerPadding = 'md';
  
  /**
   * Whether to center the container horizontally
   */
  @Input() centered = true;
  
  /**
   * Whether to make the container full height
   */
  @Input() fullHeight = false;
  
  /**
   * Custom CSS classes to apply
   */
  @Input() customClasses = '';
  
  /**
   * Computed CSS classes based on configuration
   */
  computedClasses = computed(() => {
    const classes = ['ds-container'];
    
    // Size classes
    classes.push(`ds-container--${this.size}`);
    
    // Padding classes
    classes.push(`ds-container--padding-${this.padding}`);
    
    // Modifier classes
    if (this.centered) classes.push('ds-container--centered');
    if (this.fullHeight) classes.push('ds-container--full-height');
    
    // Custom classes
    if (this.customClasses) {
      classes.push(...this.customClasses.split(' ').filter(cls => cls.trim()));
    }
    
    return classes.join(' ');
  });
}