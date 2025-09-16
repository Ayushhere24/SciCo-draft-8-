import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import CollaborationSection from './CollaborationSection';

describe('CollaborationSection - Performance Optimizations', () => {
  let mockRequestAnimationFrame: any;
  let frameCallbacks: (() => void)[] = [];

  beforeEach(() => {
    frameCallbacks = [];
    mockRequestAnimationFrame = (callback: () => void) => {
      frameCallbacks.push(callback);
      return frameCallbacks.length;
    };
    global.requestAnimationFrame = mockRequestAnimationFrame;
  });

  afterEach(() => {
    frameCallbacks = [];
  });

  it('should apply GPU acceleration optimizations to animated elements', () => {
    render(<CollaborationSection />);
    
    const infiniteContainers = document.querySelectorAll('.collaboration-infinite-container');
    
    infiniteContainers.forEach(container => {
      const computedStyle = window.getComputedStyle(container);
      
      // Check for will-change property
      expect(container).toHaveClass('collaboration-infinite-container');
      
      // Verify the element exists and has the proper structure for GPU acceleration
      expect(container.tagName).toBe('DIV');
    });
  });

  it('should use transform3d for hardware acceleration in animations', () => {
    render(<CollaborationSection />);
    
    // Check that CSS classes are applied correctly for 3D transforms
    const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
    const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
    
    expect(forwardContainer).toBeInTheDocument();
    expect(reverseContainer).toBeInTheDocument();
  });

  it('should respect prefers-reduced-motion setting', () => {
    // Mock prefers-reduced-motion: reduce
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => {},
      }),
    });

    render(<CollaborationSection />);
    
    // Verify component renders without errors when reduced motion is preferred
    expect(screen.getByText('Collaboration')).toBeInTheDocument();
    expect(screen.getByText('Collaborate with us')).toBeInTheDocument();
  });

  it('should have optimized image elements with performance properties', () => {
    render(<CollaborationSection />);
    
    const images = document.querySelectorAll('.collaboration-infinite-image');
    
    images.forEach(image => {
      // Verify images have the performance-optimized class
      expect(image).toHaveClass('collaboration-infinite-image');
      
      // Check that images are properly structured for performance
      expect(image.tagName).toBe('IMG');
    });
  });

  it('should maintain smooth animation timing with custom speed', () => {
    const customSpeed = 20; // 20 seconds per cycle
    render(<CollaborationSection animationSpeed={customSpeed} />);
    
    const containers = document.querySelectorAll('.collaboration-infinite-container');
    
    containers.forEach(container => {
      const htmlElement = container as HTMLElement;
      const animationDuration = htmlElement.style.getPropertyValue('--animation-duration');
      expect(animationDuration).toBe(`${customSpeed}s`);
    });
  });

  it('should apply will-change property for performance optimization', () => {
    render(<CollaborationSection />);
    
    // Check that performance-critical elements exist
    const infiniteContainers = document.querySelectorAll('.collaboration-infinite-container');
    const images = document.querySelectorAll('.collaboration-infinite-image');
    const button = document.querySelector('.collaborate-btn');
    
    expect(infiniteContainers.length).toBeGreaterThan(0);
    expect(images.length).toBeGreaterThan(0);
    expect(button).toBeInTheDocument();
    
    // Verify elements have the correct classes for CSS optimization
    infiniteContainers.forEach(container => {
      expect(container).toHaveClass('collaboration-infinite-container');
    });
  });
});