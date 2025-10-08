import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContainerComponent } from '../container/container.component';
import { StackComponent } from '../stack/stack.component';

/**
 * Article Page Layout
 * 
 * A specialized layout pattern for articles, blog posts, and long-form content.
 * Provides optimal reading experience with consistent typography and spacing.
 * 
 * DESIGN SYSTEM CONCEPT: Page layouts are high-level composition patterns
 * that combine multiple layout primitives to create specific page types.
 */

@Component({
  selector: 'ds-article-layout',
  standalone: true,
  imports: [CommonModule, ContainerComponent, StackComponent],
  template: `
    <ds-container [size]="containerSize" [padding]="containerPadding">
      <ds-stack direction="vertical" gap="xl" [fillHeight]="true">
        
        <!-- Header Section -->
        <header class="ds-article-header" *ngIf="showHeader">
          <ng-content select="[slot=header]"></ng-content>
        </header>
        
        <!-- Main Content -->
        <main class="ds-article-main">
          <ds-stack direction="vertical" gap="lg">
            
            <!-- Article Meta (if provided) -->
            <div class="ds-article-meta" *ngIf="showMeta">
              <ng-content select="[slot=meta]"></ng-content>
            </div>
            
            <!-- Article Content -->
            <article class="ds-article-content">
              <ng-content></ng-content>
            </article>
            
            <!-- Article Actions (if provided) -->
            <div class="ds-article-actions" *ngIf="showActions">
              <ng-content select="[slot=actions]"></ng-content>
            </div>
            
          </ds-stack>
        </main>
        
        <!-- Sidebar (if provided) -->
        <aside class="ds-article-sidebar" *ngIf="showSidebar">
          <ng-content select="[slot=sidebar]"></ng-content>
        </aside>
        
        <!-- Footer Section -->
        <footer class="ds-article-footer" *ngIf="showFooter">
          <ng-content select="[slot=footer]"></ng-content>
        </footer>
        
      </ds-stack>
    </ds-container>
  `,
  styleUrls: ['./article-layout.component.scss'],
})
export class ArticleLayoutComponent {
  /**
   * Container size for the article layout
   */
  @Input() containerSize: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' = 'md';
  
  /**
   * Container padding
   */
  @Input() containerPadding: 'none' | 'sm' | 'md' | 'lg' = 'md';
  
  /**
   * Whether to show the header section
   */
  @Input() showHeader = true;
  
  /**
   * Whether to show the meta section
   */
  @Input() showMeta = true;
  
  /**
   * Whether to show the actions section
   */
  @Input() showActions = true;
  
  /**
   * Whether to show the sidebar
   */
  @Input() showSidebar = false;
  
  /**
   * Whether to show the footer section
   */
  @Input() showFooter = true;
}