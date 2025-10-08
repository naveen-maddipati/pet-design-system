# Pet Design System - Learning Journey

## 🎯 **Purpose**
This project is a comprehensive learning exercise to understand design system concepts, architecture, and implementation using Angular 19 + Angular Material + Storybook.

## 🏗️ **Design System Architecture**

### **What is a Design System?**
A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build applications.

**Key Components:**
1. **Design Tokens** - The visual primitives (colors, typography, spacing)
2. **Components** - Reusable UI elements (buttons, inputs, cards)
3. **Patterns** - Common layouts and interactions
4. **Guidelines** - Usage rules and best practices
5. **Documentation** - How to use everything

### **Our Learning Approach**
We'll build this step-by-step to understand each concept:

```
Design Tokens → Base Components → Composite Components → Patterns → Guidelines
```

## 📁 **Project Structure**

```
pet-design-system/
├── .storybook/                     # Storybook configuration
├── src/                           # Main application (for testing)
├── projects/design-system/        # Our design system library
│   ├── src/lib/
│   │   ├── tokens/               # Design tokens (colors, typography, spacing)
│   │   ├── components/           # Reusable components
│   │   │   ├── button/          # Button component with variants
│   │   │   ├── input/           # Input component with states
│   │   │   └── card/            # Card component
│   │   ├── patterns/            # Composite patterns
│   │   └── styles/              # Global styles and mixins
│   └── README.md                # Library documentation
└── docs/                        # Design system documentation
```

## 🎨 **Design Token Strategy**

### **Why Design Tokens?**
Design tokens are the single source of truth for design decisions. They ensure consistency across all components and make it easy to maintain themes.

**Token Categories:**
1. **Color Tokens** - Primary, secondary, semantic colors
2. **Typography Tokens** - Font families, sizes, weights, line heights
3. **Spacing Tokens** - Consistent spacing scale
4. **Border Tokens** - Border radius, widths
5. **Shadow Tokens** - Elevation system
6. **Motion Tokens** - Animation durations and easings

## 🧩 **Component Development Strategy**

### **Component Hierarchy:**
1. **Foundational** - Button, Input, Typography
2. **Layout** - Card, Container, Grid
3. **Navigation** - Menu, Breadcrumb, Tabs
4. **Data Display** - Table, List, Avatar
5. **Feedback** - Alert, Toast, Modal
6. **Patterns** - Form layouts, Page templates

### **Component Documentation Standards:**
Each component will include:
- **Purpose** - What problem does it solve?
- **Anatomy** - Visual breakdown of parts
- **Variants** - Different states and types
- **Properties** - All available inputs/outputs
- **Usage Guidelines** - When and how to use
- **Accessibility** - ARIA labels, keyboard navigation
- **Examples** - Common use cases

## 🛠️ **Technology Stack**

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 19.x | Component framework |
| Angular Material | 20.x | Base component library |
| Storybook | Latest | Component documentation |
| TypeScript | Latest | Type safety |
| SCSS | Latest | Styling and theming |

## 📚 **Learning Objectives**

By building this design system, we'll learn:

### **Design System Concepts:**
- [ ] Token-based design
- [ ] Component composition
- [ ] Theme architecture
- [ ] Accessibility patterns
- [ ] Documentation strategies

### **Angular Concepts:**
- [ ] Library development
- [ ] Component architecture
- [ ] Angular Material theming
- [ ] Custom component creation
- [ ] Input/Output patterns

### **Development Workflow:**
- [ ] Storybook-driven development
- [ ] Component testing strategies
- [ ] Build and distribution
- [ ] Version management
- [ ] Documentation as code

## 🚀 **Getting Started**

### **Development Setup:**
```bash
# Install dependencies
npm install

# Start development server
ng serve

# Start Storybook
npm run storybook

# Build the library
ng build design-system

# Run tests
ng test design-system
```

### **Development Workflow:**
1. **Define tokens** - Start with design primitives
2. **Build components** - Create reusable UI elements
3. **Document in Storybook** - Write comprehensive examples
4. **Test integration** - Use in main app
5. **Iterate and refine** - Based on usage patterns

## 📖 **Next Steps**

1. **Set up design tokens** (`projects/design-system/src/lib/tokens/`)
2. **Create first component** (Button with full documentation)
3. **Establish theming system** with Angular Material
4. **Build component gallery** in Storybook
5. **Document usage patterns** and best practices

---

**💡 This is a learning-first approach - every decision will be documented to understand the 'why' behind design system choices!**