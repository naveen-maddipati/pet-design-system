import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Stack Layout Component
 * 
 * A flexible layout component for stacking elements vertically or horizontally
 * with consistent spacing. Perfect for content flows and lists.
 * 
 * DESIGN SYSTEM CONCEPT: Stacks provide consistent spacing and flow direction
 * for content, eliminating the need for manual margin calculations.
 */

export type StackDirection = 'vertical' | 'horizontal';
export type StackGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify = 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';
export type StackWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

@Component({
  selector: 'ds-stack',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="computedClasses()">
      <ng-content></ng-content>
    </div>
  `,
  styleUrls: ['./stack.component.scss'],
})
export class StackComponent {
  /**
   * Direction of the stack (vertical or horizontal)
   */
  @Input() direction: StackDirection = 'vertical';
  
  /**
   * Gap between stack items using design tokens
   */
  @Input() gap: StackGap = 'md';
  
  /**
   * Cross-axis alignment (align-items)
   */
  @Input() align: StackAlign = 'stretch';
  
  /**
   * Main-axis alignment (justify-content)
   */
  @Input() justify: StackJustify = 'start';
  
  /**
   * Flex wrap behavior
   */
  @Input() wrap: StackWrap = 'nowrap';
  
  /**
   * Whether to fill the available height (for vertical stacks)
   */
  @Input() fillHeight = false;
  
  /**
   * Whether to fill the available width (for horizontal stacks)
   */
  @Input() fillWidth = false;
  
  /**
   * Whether items should grow to fill available space
   */
  @Input() itemsGrow = false;
  
  /**
   * Whether items should shrink when space is limited
   */
  @Input() itemsShrink = true;
  
  /**
   * Responsive direction changes
   */
  @Input() directionXs?: StackDirection;
  @Input() directionSm?: StackDirection;
  @Input() directionMd?: StackDirection;
  @Input() directionLg?: StackDirection;
  @Input() directionXl?: StackDirection;
  
  /**
   * Responsive gap changes
   */
  @Input() gapXs?: StackGap;
  @Input() gapSm?: StackGap;
  @Input() gapMd?: StackGap;
  @Input() gapLg?: StackGap;
  @Input() gapXl?: StackGap;
  
  /**
   * Custom CSS classes
   */
  @Input() customClasses = '';
  
  /**
   * Computed CSS classes
   */
  computedClasses = computed(() => {
    const classes = ['ds-stack'];
    
    // Direction class
    classes.push(`ds-stack--${this.direction}`);
    
    // Gap class
    classes.push(`ds-stack--gap-${this.gap}`);
    
    // Alignment classes
    classes.push(`ds-stack--align-${this.align}`);
    classes.push(`ds-stack--justify-${this.justify}`);
    
    // Wrap class
    classes.push(`ds-stack--${this.wrap}`);
    
    // Fill modifiers
    if (this.fillHeight) classes.push('ds-stack--fill-height');
    if (this.fillWidth) classes.push('ds-stack--fill-width');
    
    // Item behavior modifiers
    if (this.itemsGrow) classes.push('ds-stack--items-grow');
    if (!this.itemsShrink) classes.push('ds-stack--items-no-shrink');
    
    // Responsive direction classes
    if (this.directionXs) classes.push(`ds-stack--xs-${this.directionXs}`);
    if (this.directionSm) classes.push(`ds-stack--sm-${this.directionSm}`);
    if (this.directionMd) classes.push(`ds-stack--md-${this.directionMd}`);
    if (this.directionLg) classes.push(`ds-stack--lg-${this.directionLg}`);
    if (this.directionXl) classes.push(`ds-stack--xl-${this.directionXl}`);
    
    // Responsive gap classes
    if (this.gapXs) classes.push(`ds-stack--xs-gap-${this.gapXs}`);
    if (this.gapSm) classes.push(`ds-stack--sm-gap-${this.gapSm}`);
    if (this.gapMd) classes.push(`ds-stack--md-gap-${this.gapMd}`);
    if (this.gapLg) classes.push(`ds-stack--lg-gap-${this.gapLg}`);
    if (this.gapXl) classes.push(`ds-stack--xl-gap-${this.gapXl}`);
    
    // Custom classes
    if (this.customClasses) {
      classes.push(...this.customClasses.split(' ').filter(cls => cls.trim()));
    }
    
    return classes.join(' ');
  });
}