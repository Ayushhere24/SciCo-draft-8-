# Design Document

## Overview

The brand carousel improvements will modify the existing CollaborationSection component to display 8 logos simultaneously with true infinite scrolling. The solution involves adjusting the image scaling, implementing proper infinite loop animation, and ensuring seamless transitions without gaps or sticking behavior.

## Architecture

The design maintains the existing two-track carousel structure but enhances the animation logic:

- **Track 1**: Top row with forward scrolling direction
- **Track 2**: Bottom row with reverse scrolling direction  
- **Infinite Loop**: Duplicate content approach for seamless looping
- **Responsive Scaling**: Dynamic logo sizing based on viewport

## Components and Interfaces

### Modified CollaborationSection Component

```typescript
interface CollaborationSectionProps {
  className?: string;
  visibleLogos?: number; // New prop, defaults to 8
  animationSpeed?: number; // New prop for scroll speed control
}
```

### CSS Animation System

- **Transform-based Animation**: Use CSS transforms for smooth 60fps performance
- **Duplication Strategy**: Duplicate logo strips for seamless infinite scrolling
- **Viewport Calculations**: Dynamic sizing to fit exactly 8 logos

## Data Models

### Animation Configuration
```typescript
interface CarouselConfig {
  visibleLogos: number; // 8 logos visible
  scrollSpeed: number; // pixels per second
  pauseOnHover: boolean; // true
  direction: 'forward' | 'reverse';
}
```

### Logo Strip Properties
```typescript
interface LogoStrip {
  imageUrl: string;
  altText: string;
  width: number; // calculated based on 8-logo requirement
  duplicateCount: number; // for infinite scrolling
}
```

## Error Handling

1. **Image Loading Failures**: Maintain existing fallback SVG system
2. **Animation Performance**: Implement `will-change` and `transform3d` for GPU acceleration
3. **Reduced Motion**: Respect `prefers-reduced-motion` accessibility setting
4. **Responsive Breakpoints**: Graceful degradation on smaller screens

## Testing Strategy

### Visual Testing
- Verify exactly 8 logos are visible simultaneously
- Confirm smooth infinite scrolling without gaps
- Test hover pause/resume functionality
- Validate responsive behavior across screen sizes

### Performance Testing  
- Monitor animation frame rate (target: 60fps)
- Test memory usage during extended scrolling
- Verify GPU acceleration is active

### Accessibility Testing
- Ensure reduced motion preferences are respected
- Validate keyboard navigation if applicable
- Test screen reader compatibility with carousel labels

## Implementation Details

### Logo Sizing Calculation
- Current scale: 2.5x (shows ~3 logos)
- Target scale: ~0.9x (shows 8 logos)
- Formula: `scale = viewportWidth / (logoCount * logoWidth)`

### Infinite Scroll Mechanism
1. Duplicate the logo strip content
2. Position duplicates seamlessly adjacent to originals
3. Reset transform position when first set completes cycle
4. Use `requestAnimationFrame` for smooth animation timing

### CSS Mask Optimization
- Maintain existing edge fade masks
- Adjust mask positioning for 8-logo layout
- Ensure smooth visual transitions at edges

## Performance Considerations

- Use `transform3d()` instead of `transform()` for hardware acceleration
- Implement `will-change: transform` on animated elements
- Debounce hover events to prevent excessive state changes
- Use CSS custom properties for dynamic calculations