import {
  Rule,
  SchematicContext,
  Tree,
  apply,
  applyTemplates,
  chain,
  mergeWith,
  move,
  url,
  strings,
  noop,
} from '@angular-devkit/schematics';
import { normalize, workspaces } from '@angular-devkit/core';
import { Schema } from './schema';

/**
 * Design System Component Generator
 * 
 * This schematic generates a complete design system component including:
 * - Component TypeScript file with design token integration
 * - Template with accessibility features
 * - Styles using design tokens
 * - Storybook stories with all variants
 * - Unit tests
 * - Documentation
 * 
 * LEARNING: Schematics automate repetitive tasks and ensure consistency
 * across all components in your design system. They encode best practices
 * and make it easy for developers to create compliant components.
 */

interface NormalizedSchema extends Schema {
  projectName: string;
  projectRoot: string;
  projectSourceRoot: string;
  componentPath: string;
  className: string;
  fileName: string;
  selector: string;
  variantList: string[];
  sizeList: string[];
}

function normalizeOptions(host: Tree, options: Schema): NormalizedSchema {
  // Get workspace configuration
  const workspaceConfig = JSON.parse(host.read('angular.json')!.toString());
  const project = workspaceConfig.projects[options.project || workspaceConfig.defaultProject];
  
  if (!project) {
    throw new Error(`Project "${options.project}" not found.`);
  }

  const projectName = options.project || workspaceConfig.defaultProject;
  const projectRoot = project.root;
  const projectSourceRoot = project.sourceRoot || `${projectRoot}/src`;
  
  // Normalize component name
  const componentName = strings.dasherize(options.name);
  const className = strings.classify(options.name) + 'Component';
  const fileName = strings.dasherize(options.name);
  const selector = `ds-${componentName}`;
  
  // Determine component path
  const isLibrary = project.projectType === 'library';
  const basePath = isLibrary 
    ? `${projectSourceRoot}/lib/components`
    : `${projectSourceRoot}/app/components`;
  
  const componentPath = `${basePath}/${componentName}`;
  
  // Parse variants and sizes
  const variantList = options.variants?.split(',').map(v => v.trim()) || ['primary', 'secondary'];
  const sizeList = options.sizes?.split(',').map(s => s.trim()) || ['sm', 'md', 'lg'];

  return {
    ...options,
    projectName,
    projectRoot,
    projectSourceRoot,
    componentPath,
    className,
    fileName,
    selector,
    variantList,
    sizeList,
  };
}

function addComponentToExports(options: NormalizedSchema): Rule {
  return (host: Tree) => {
    if (!options.export) {
      return host;
    }

    const publicApiPath = `${options.projectSourceRoot}/public-api.ts`;
    
    if (host.exists(publicApiPath)) {
      const content = host.read(publicApiPath)!.toString();
      const exportStatement = `export * from './lib/components/${options.fileName}/${options.fileName}.component';\n`;
      
      if (!content.includes(exportStatement)) {
        const updatedContent = content + exportStatement;
        host.overwrite(publicApiPath, updatedContent);
      }
    }

    return host;
  };
}

function generateComponentTemplates(options: NormalizedSchema): Rule {
  return mergeWith(
    apply(url('./files'), [
      applyTemplates({
        ...options,
        ...strings,
        // Template helper functions
        generateVariantTypes: () => options.variantList.map(v => `'${v}'`).join(' | '),
        generateSizeTypes: () => options.sizeList.map(s => `'${s}'`).join(' | '),
        generateVariantClasses: () => options.variantList.map(v => 
          `  &--${v} {\n    // ${strings.capitalize(v)} variant styles\n  }`
        ).join('\n\n'),
        generateSizeClasses: () => options.sizeList.map(s => 
          `  &--${s} {\n    // ${strings.capitalize(s)} size styles\n  }`
        ).join('\n\n'),
        generateStorybookArgs: () => options.variantList.concat(options.sizeList).map(variant => 
          `  ${variant}: {\n    control: { type: 'boolean' },\n    description: '${strings.capitalize(variant)} variant'\n  }`
        ).join(',\n'),
      }),
      move(normalize(options.componentPath))
    ])
  );
}

export function componentSchematic(options: Schema): Rule {
  return (host: Tree, context: SchematicContext) => {
    context.logger.info(`Generating design system component: ${options.name}`);
    
    const normalizedOptions = normalizeOptions(host, options);
    
    context.logger.info(`Component will be created at: ${normalizedOptions.componentPath}`);
    
    return chain([
      generateComponentTemplates(normalizedOptions),
      addComponentToExports(normalizedOptions),
    ]);
  };
}