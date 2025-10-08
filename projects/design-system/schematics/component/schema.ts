/**
 * Schema interface for the component generator
 */
export interface Schema {
  name: string;
  path?: string;
  project?: string;
  withStories?: boolean;
  withTests?: boolean;
  componentType?: 'basic' | 'form-control' | 'layout' | 'data-display' | 'navigation' | 'feedback';
  variants?: string;
  sizes?: string;
  export?: boolean;
  standalone?: boolean;
}