import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  ContainerComponent, 
  GridComponent, 
  StackComponent,
  ButtonComponent
} from '../../dist/design-system';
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
  imports: [
    CommonModule,
    ContainerComponent, 
    GridComponent, 
    StackComponent,
    ButtonComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('Pet Design System Showcase');
  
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

  // Utility methods to use tokens in templates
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
}
