# Design System Workspace Generators

## 🎯 **What Are Workspace Generators?**

Workspace generators (Angular Schematics) are automated tools that create consistent, well-structured code following your design system patterns. They encode best practices and eliminate repetitive work.

## 🚀 **Available Generators**

### **1. Component Generator**
```bash
ng generate design-system:component my-component
```

**Interactive Prompts:**
- Component name
- Component type (basic, form-control, layout, etc.)
- Variants (primary, secondary, etc.)
- Sizes (sm, md, lg, etc.)
- Include Storybook stories?
- Include tests?

**Generated Files:**
- `component.ts` - Component with design token integration
- `component.html` - Accessible template
- `component.scss` - Styles using design tokens
- `component.stories.ts` - Comprehensive Storybook documentation
- `component.spec.ts` - Unit tests

### **2. Page Generator** (Coming Soon)
```bash
ng generate design-system:page my-page
```

### **3. Pattern Generator** (Coming Soon)
```bash
ng generate design-system:pattern my-pattern
```

## 🛠 **How to Use Generators**

### **Step 1: Build the Library**
```bash
ng build design-system
```

### **Step 2: Run Generator**
```bash
# Interactive mode (recommended)
ng generate design-system:component

# With parameters
ng generate design-system:component my-button \
  --component-type=basic \
  --variants=primary,secondary,danger \
  --sizes=sm,md,lg \
  --with-stories=true \
  --with-tests=true
```

### **Step 3: Check Generated Files**
The generator creates a complete component structure in:
```
projects/design-system/src/lib/components/my-component/
├── my-component.component.ts      # Component logic
├── my-component.component.html    # Template
├── my-component.component.scss    # Styles
├── my-component.stories.ts        # Storybook stories
└── my-component.component.spec.ts # Tests
```

## 📚 **Learning Benefits**

### **For Design System Development:**
- **Consistency**: Every component follows the same patterns
- **Best Practices**: Accessibility, testing, and documentation built-in
- **Speed**: Generate complex components in seconds
- **Standards**: Enforces design system conventions

### **For Team Adoption:**
- **Easy Onboarding**: New developers can create compliant components immediately
- **Reduced Errors**: Automated generation prevents common mistakes
- **Documentation**: Every component comes with Storybook stories
- **Testing**: Unit tests included by default

## 🎨 **Generated Component Features**

### **Design Token Integration**
```typescript
// Automatically uses design tokens
computedClasses = computed(() => {
  const classes = ['my-component'];
  classes.push(`my-component--${this.variant}`);
  classes.push(`my-component--${this.size}`);
  return classes.join(' ');
});
```

### **Accessibility Built-in**
```typescript
// ARIA attributes and keyboard handling
host: {
  '[attr.aria-label]': 'ariaLabel',
  '[attr.aria-describedby]': 'ariaDescribedBy',
  '(keydown.enter)': 'handleKeydown($event)',
  '(keydown.space)': 'handleKeydown($event)',
}
```

### **Comprehensive Storybook Stories**
- Default story
- All variant showcases
- All size showcases
- State demonstrations (disabled, loading, etc.)
- Interactive playground
- Complete documentation

### **Complete Test Coverage**
- Component creation
- Property binding
- CSS class application
- Event handling
- Accessibility features
- Form control behavior (if applicable)

## 🔧 **Generator Configuration**

### **Component Types Available:**
1. **basic** - Simple components (buttons, badges, icons)
2. **form-control** - Form inputs (text field, select, checkbox)
3. **layout** - Layout components (cards, containers, grids)
4. **data-display** - Data components (tables, lists, avatars)
5. **navigation** - Navigation components (menus, tabs, breadcrumbs)
6. **feedback** - Feedback components (alerts, toasts, modals)

### **Customization Options:**
- Custom variants (colors, styles)
- Custom sizes (dimensions)
- Form control integration
- Storybook story generation
- Test file generation
- TypeScript types generation

## 🚀 **Next Steps**

1. **Try the Generator:**
   ```bash
   ng generate design-system:component test-button --component-type=basic
   ```

2. **Check Storybook:**
   ```bash
   npm run storybook
   ```

3. **Run Tests:**
   ```bash
   ng test design-system
   ```

4. **Build and Use:**
   ```bash
   ng build design-system
   ```

## 💡 **Pro Tips**

1. **Use Interactive Mode** - The prompts guide you through all options
2. **Follow Naming Conventions** - Use kebab-case for component names
3. **Check Generated Code** - Review and customize the generated files
4. **Update Stories** - Add more examples to Storybook stories
5. **Extend Tests** - Add component-specific test cases

---

**🎉 Workspace generators make design system development fast, consistent, and enjoyable!**