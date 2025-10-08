import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContainerComponent } from '../container/container.component';
import { GridComponent } from '../grid/grid.component';
import { StackComponent } from '../stack/stack.component';

/**
 * Dashboard Page Layout
 * 
 * A flexible layout pattern for dashboards and admin interfaces.
 * Provides structured areas for navigation, content, and widgets.
 * 
 * DESIGN SYSTEM CONCEPT: Dashboard layouts balance information density
 * with usability, providing clear navigation and content organization.
 */

@Component({
  selector: 'ds-dashboard-layout',
  standalone: true,
  imports: [CommonModule, ContainerComponent, GridComponent, StackComponent],
  template: `
    <div class="ds-dashboard-layout" [class.ds-dashboard-layout--sidebar-collapsed]="sidebarCollapsed">
      
      <!-- Header -->
      <header class="ds-dashboard-header" *ngIf="showHeader">
        <ds-container size="full" padding="md">
          <ng-content select="[slot=header]"></ng-content>
        </ds-container>
      </header>
      
      <!-- Main Layout -->
      <div class="ds-dashboard-main">
        
        <!-- Sidebar -->
        <aside class="ds-dashboard-sidebar" *ngIf="showSidebar">
          <div class="ds-dashboard-sidebar-content">
            <ng-content select="[slot=sidebar]"></ng-content>
          </div>
        </aside>
        
        <!-- Content Area -->
        <main class="ds-dashboard-content">
          <ds-container [size]="containerSize" [padding]="containerPadding">
            <ds-stack direction="vertical" gap="lg" [fillHeight]="true">
              
              <!-- Breadcrumbs/Page Header -->
              <div class="ds-dashboard-page-header" *ngIf="showPageHeader">
                <ng-content select="[slot=page-header]"></ng-content>
              </div>
              
              <!-- Quick Stats/KPIs -->
              <div class="ds-dashboard-stats" *ngIf="showStats">
                <ng-content select="[slot=stats]"></ng-content>
              </div>
              
              <!-- Main Content -->
              <div class="ds-dashboard-main-content">
                <ng-content></ng-content>
              </div>
              
            </ds-stack>
          </ds-container>
        </main>
        
      </div>
      
      <!-- Footer -->
      <footer class="ds-dashboard-footer" *ngIf="showFooter">
        <ds-container size="full" padding="md">
          <ng-content select="[slot=footer]"></ng-content>
        </ds-container>
      </footer>
      
    </div>
  `,
  styleUrls: ['./dashboard-layout.component.scss'],
})
export class DashboardLayoutComponent {
  /**
   * Container size for the main content area
   */
  @Input() containerSize: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' = 'full';
  
  /**
   * Container padding for content
   */
  @Input() containerPadding: 'none' | 'sm' | 'md' | 'lg' = 'lg';
  
  /**
   * Whether to show the header
   */
  @Input() showHeader = true;
  
  /**
   * Whether to show the sidebar
   */
  @Input() showSidebar = true;
  
  /**
   * Whether to show the page header area
   */
  @Input() showPageHeader = true;
  
  /**
   * Whether to show the stats/KPI area
   */
  @Input() showStats = true;
  
  /**
   * Whether to show the footer
   */
  @Input() showFooter = false;
  
  /**
   * Whether the sidebar is collapsed
   */
  @Input() sidebarCollapsed = false;
  
  /**
   * Sidebar width in pixels
   */
  @Input() sidebarWidth = 280;
  
  /**
   * Collapsed sidebar width in pixels
   */
  @Input() collapsedSidebarWidth = 60;
}