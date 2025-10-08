import { Component, Input, Output, EventEmitter, HostBinding, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Design System Button Component
 * 
 * A foundational button component that demonstrates design system principles:
 * - Uses design tokens for consistent styling
 * - Supports multiple variants and sizes
 * - Accessible by default
 * - Composable and reusable
 * 
 * LEARNING: This component shows how design tokens and systematic thinking
 * create a flexible, maintainable component that works across the entire application.
 */

// Type definitions for better developer experience
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'ds-button',
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.css',
  host: {
    '[class]': 'computedClasses()',
    '[attr.disabled]': 'disabled || null',
    '[attr.type]': 'type',
    '[attr.aria-label]': 'ariaLabel',
    '[attr.aria-describedby]': 'ariaDescribedBy',
    'role': 'button',
    '(click)': 'handleClick($event)',
    '(keydown.enter)': 'handleKeydown($event)',
    '(keydown.space)': 'handleKeydown($event)',
  }
})
export class ButtonComponent {
  /**
   * Button variant - determines the visual style
   * Uses design tokens for consistent theming
   */
  @Input() variant: ButtonVariant = 'primary';
  
  /**
   * Button size - affects padding, font size, and icon size
   * Uses spacing tokens for consistent sizing
   */
  @Input() size: ButtonSize = 'md';
  
  /**
   * Button type - for form submission behavior
   */
  @Input() type: ButtonType = 'button';
  
  /**
   * Disabled state - prevents interaction and changes visual style
   */
  @Input() disabled = false;
  
  /**
   * Loading state - shows spinner and prevents interaction
   */
  @Input() loading = false;
  
  /**
   * Full width - makes button take up full container width
   */
  @Input() fullWidth = false;
  
  /**
   * Icon name - if provided, shows icon before text
   */
  @Input() iconLeft?: string;
  
  /**
   * Icon name - if provided, shows icon after text
   */
  @Input() iconRight?: string;
  
  /**
   * Icon only mode - hides text, shows only icon (requires icon)
   */
  @Input() iconOnly = false;
  
  /**
   * Accessibility properties
   */
  @Input() ariaLabel?: string;
  @Input() ariaDescribedBy?: string;
  
  /**
   * Click event emitter
   */
  @Output() clicked = new EventEmitter<Event>();
  
  /**
   * Internal state for focus management
   */
  private focused = signal(false);
  
  /**
   * Computed CSS classes based on component state
   * This demonstrates how to build dynamic styling with design tokens
   */
  computedClasses = computed(() => {
    const classes = ['ds-button'];
    
    // Variant classes
    classes.push(`ds-button--${this.variant}`);
    
    // Size classes
    classes.push(`ds-button--${this.size}`);
    
    // State classes
    if (this.disabled) classes.push('ds-button--disabled');
    if (this.loading) classes.push('ds-button--loading');
    if (this.fullWidth) classes.push('ds-button--full-width');
    if (this.iconOnly) classes.push('ds-button--icon-only');
    if (this.focused()) classes.push('ds-button--focused');
    
    return classes.join(' ');
  });
  
  /**
   * Handle click events
   * Prevents event if button is disabled or loading
   */
  handleClick(event: Event): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    
    this.clicked.emit(event);
  }
  
  /**
   * Handle keyboard events for accessibility
   */
  handleKeydown(event: Event): void {
    const keyEvent = event as KeyboardEvent;
    if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
      event.preventDefault();
      this.handleClick(event);
    }
  }
  
  /**
   * Focus management for accessibility
   */
  onFocus(): void {
    this.focused.set(true);
  }
  
  onBlur(): void {
    this.focused.set(false);
  }
}
