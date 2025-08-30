# Responsive Design Guide

This guide explains how to implement responsive design across all components in the CodeAlpha eStore application using the built-in responsive system.

## 🎯 Overview

The responsive system automatically detects screen sizes and provides consistent breakpoints across all components. This ensures a uniform user experience on all devices without requiring CSS changes.

## 📱 Breakpoints

The system uses these standard breakpoints:

- **Mobile**: ≤ 768px
- **Tablet**: 769px - 1024px  
- **Desktop**: > 1024px

## 🪝 Using the Responsive Hook

### Basic Usage

```javascript
import { useResponsive } from '../hooks/useResponsive';

const MyComponent = () => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  // Your component logic here
};
```

### Available Properties

- `isMobile`: Boolean for mobile devices (≤768px)
- `isTablet`: Boolean for tablet devices (769px-1024px)
- `isDesktop`: Boolean for desktop devices (>1024px)
- `width`: Current screen width in pixels
- `height`: Current screen height in pixels

## 🎨 Responsive Styling

### Inline Styles (Recommended)

Use inline styles with conditional logic for responsive behavior:

```javascript
const MyComponent = () => {
  const { isMobile, isTablet } = useResponsive();
  
  return (
    <div style={{
      flexDirection: isMobile || isTablet ? 'column' : 'row',
      width: isMobile ? '100%' : '50%',
      marginBottom: isMobile ? '1rem' : '0'
    }}>
      {/* Content */}
    </div>
  );
};
```

### Responsive Layout Examples

#### Form Layout
```javascript
<div 
  className="form-row"
  style={{ flexDirection: isMobile || isTablet ? 'column' : 'row' }}
>
  <div className="form-group" style={{ 
    width: isMobile || isTablet ? '100%' : '50%',
    marginBottom: isMobile || isTablet ? '1rem' : '0'
  }}>
    {/* Form field */}
  </div>
</div>
```

#### Button Layout
```javascript
<div 
  className="form-actions"
  style={{ flexDirection: isMobile || isTablet ? 'column' : 'row' }}
>
  <button 
    className="btn-secondary"
    style={{ 
      width: isMobile || isTablet ? '100%' : 'auto',
      marginBottom: isMobile || isTablet ? '1rem' : '0'
    }}
  >
    Cancel
  </button>
</div>
```

#### Grid Layout
```javascript
<div 
  className="filter-controls"
  style={{ 
    flexDirection: isMobile || isTablet ? 'column' : 'row',
    width: isMobile || isTablet ? '100%' : 'auto',
    gap: isMobile || isTablet ? '0.75rem' : '1rem'
  }}
>
  {/* Filter controls */}
</div>
```

## 📝 Best Practices

### 1. Mobile-First Approach
Always consider mobile experience first, then enhance for larger screens:

```javascript
// Good: Mobile-first
const description = product.description.length > (isMobile ? 80 : isTablet ? 90 : 100)
  ? `${product.description.substring(0, isMobile ? 80 : isTablet ? 90 : 100)}...` 
  : product.description;

// Avoid: Desktop-first
const description = product.description.length > 100
  ? `${product.description.substring(0, 100)}...` 
  : product.description;
```

### 2. Consistent Spacing
Use consistent spacing values across breakpoints:

```javascript
const spacing = {
  mobile: '1rem',
  tablet: '1.5rem', 
  desktop: '2rem'
};

<div style={{ marginBottom: isMobile ? spacing.mobile : isTablet ? spacing.tablet : spacing.desktop }}>
```

### 3. Conditional Rendering
Hide/show elements based on screen size when appropriate:

```javascript
{isDesktop && (
  <div className="advanced-features">
    {/* Only show on desktop */}
  </div>
)}

{isMobile && (
  <div className="mobile-optimized">
    {/* Mobile-specific content */}
  </div>
)}
```

## 🔧 Implementation Examples

### Products Component
```javascript
// Filters section
<div className="filters-section">
  <div className="search-box" style={{ 
    minWidth: isMobile || isTablet ? '100%' : '250px',
    marginBottom: isMobile ? '1rem' : '0'
  }}>
    {/* Search input */}
  </div>
  
  <div className="filter-controls" style={{ 
    flexDirection: isMobile || isTablet ? 'column' : 'row',
    width: isMobile || isTablet ? '100%' : 'auto'
  }}>
    {/* Filter controls */}
  </div>
</div>
```

### AddProduct Component
```javascript
// Form layout
<div className="form-row" style={{ 
  flexDirection: isMobile || isTablet ? 'column' : 'row' 
}}>
  <div className="form-group" style={{ 
    width: isMobile || isTablet ? '100%' : '50%',
    marginBottom: isMobile || isTablet ? '1rem' : '0'
  }}>
    {/* Form field */}
  </div>
</div>

// Textarea rows
<textarea
  rows={isMobile ? 4 : isTablet ? 5 : 6}
  // ... other props
/>
```

## 🚀 Future Components

When creating new components, follow this pattern:

1. **Import the hook**: `import { useResponsive } from '../hooks/useResponsive';`
2. **Use responsive properties**: `const { isMobile, isTablet, isDesktop } = useResponsive();`
3. **Apply conditional styling**: Use inline styles with responsive logic
4. **Test on different screen sizes**: Ensure the component works well on all breakpoints

### Example Template
```javascript
import React from 'react';
import { useResponsive } from '../hooks/useResponsive';
import './MyComponent.css';

const MyComponent = () => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  return (
    <div className="my-component">
      <div className="container">
        {/* Responsive header */}
        <div className="header" style={{
          textAlign: isMobile ? 'center' : 'left',
          marginBottom: isMobile ? '1rem' : '2rem'
        }}>
          <h1>My Component</h1>
        </div>
        
        {/* Responsive content */}
        <div className="content" style={{
          flexDirection: isMobile || isTablet ? 'column' : 'row',
          gap: isMobile ? '1rem' : '2rem'
        }}>
          {/* Component content */}
        </div>
      </div>
    </div>
  );
};

export default MyComponent;
```

## 📱 Testing Responsiveness

### Browser DevTools
- Use Chrome DevTools Device Toolbar
- Test common breakpoints: 375px, 768px, 1024px, 1440px
- Check both portrait and landscape orientations

### Real Devices
- Test on actual mobile devices
- Check touch interactions
- Verify loading times on slower connections

## 🎨 CSS Considerations

- **Don't modify CSS files** for responsive behavior
- Use the responsive hook and inline styles instead
- Keep CSS focused on visual styling, not layout logic
- The existing CSS media queries will work alongside the responsive system

## 🔄 Event Handling

The responsive hook automatically:
- Detects initial screen size
- Listens for window resize events
- Updates component state when screen size changes
- Cleans up event listeners on component unmount

## 📚 Additional Resources

- [React Hooks Documentation](https://reactjs.org/docs/hooks-intro.html)
- [CSS Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

---

**Remember**: The goal is to provide a consistent, responsive experience across all devices without modifying CSS files. Use the responsive hook and inline styles for all responsive behavior.
