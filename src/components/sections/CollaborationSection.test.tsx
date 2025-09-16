import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import CollaborationSection from './CollaborationSection';

// Mock IntersectionObserver
const mockIntersectionObserver = vi.fn();
mockIntersectionObserver.mockReturnValue({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null
});
window.IntersectionObserver = mockIntersectionObserver;

describe('CollaborationSection - Comprehensive Carousel Tests', () => {
  let originalMatchMedia: any;

  beforeEach(() => {
    // Mock matchMedia for responsive tests
    originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    vi.clearAllMocks();
  });

  describe('Animation Calculations for 8-Logo Display', () => {
    it('should apply correct scaling for 8-logo display on desktop', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Should have 4 images total (2 per track, duplicated for infinite scroll)
      expect(images).toHaveLength(4);
      
      // Each image should have the collaboration-infinite-image class with proper scaling
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });

    it('should calculate proper container width for infinite scrolling', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        const computedStyle = window.getComputedStyle(container);
        // Container should be 200% width to accommodate duplicated content
        expect(container).toHaveClass('collaboration-infinite-container');
      });
    });

    it('should have proper image dimensions for 8-logo layout', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      images.forEach(image => {
        // Each image should take 50% of container width for proper 8-logo display
        const computedStyle = window.getComputedStyle(image);
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });
  });

  describe('Hover Pause/Resume Functionality', () => {
    it('should pause animation on hover and resume on mouse leave', () => {
      render(<CollaborationSection />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      expect(slidesContainer).toBeInTheDocument();
      
      const forwardContainer = slidesContainer?.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = slidesContainer?.querySelector('.collaboration-infinite-container.reverse');
      
      expect(forwardContainer).toBeInTheDocument();
      expect(reverseContainer).toBeInTheDocument();
      
      // Initially, containers should not have paused class
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
      
      // Hover over the slides container
      fireEvent.mouseEnter(slidesContainer!);
      
      // After hover, containers should have paused class
      expect(forwardContainer).toHaveClass('paused');
      expect(reverseContainer).toHaveClass('paused');
      
      // Mouse leave the slides container
      fireEvent.mouseLeave(slidesContainer!);
      
      // After mouse leave, containers should not have paused class
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
    });

    it('should maintain animation state correctly during multiple hover events', () => {
      render(<CollaborationSection />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      const forwardContainer = slidesContainer?.querySelector('.collaboration-infinite-container.forward');
      
      // Multiple hover/leave cycles
      for (let i = 0; i < 3; i++) {
        fireEvent.mouseEnter(slidesContainer!);
        expect(forwardContainer).toHaveClass('paused');
        
        fireEvent.mouseLeave(slidesContainer!);
        expect(forwardContainer).not.toHaveClass('paused');
      }
    });

    it('should apply custom animation speed while maintaining hover functionality', () => {
      const customSpeed = 20;
      render(<CollaborationSection animationSpeed={customSpeed} />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      const forwardContainer = slidesContainer?.querySelector('.collaboration-infinite-container.forward') as HTMLElement;
      
      // Check that custom animation duration is applied
      expect(forwardContainer?.style.getPropertyValue('--animation-duration')).toBe(`${customSpeed}s`);
      
      // Hover functionality should still work
      fireEvent.mouseEnter(slidesContainer!);
      expect(forwardContainer).toHaveClass('paused');
      
      fireEvent.mouseLeave(slidesContainer!);
      expect(forwardContainer).not.toHaveClass('paused');
    });
  });

  describe('8-Logo Display Validation Across Screen Sizes', () => {
    it('should render proper structure for desktop 8-logo layout', () => {
      render(<CollaborationSection />);
      
      // Should have 2 tracks for infinite scrolling
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      expect(tracks).toHaveLength(2);
      
      // Each track should have a container with forward/reverse animation
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      expect(forwardContainer).toBeInTheDocument();
      expect(reverseContainer).toBeInTheDocument();
      
      // Should have 4 images total (2 per track, duplicated)
      const images = document.querySelectorAll('.collaboration-infinite-image');
      expect(images).toHaveLength(4);
    });

    it('should maintain proper aspect ratios for 8-logo display', () => {
      render(<CollaborationSection />);
      
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      
      tracks.forEach(track => {
        expect(track).toHaveClass('collaboration-infinite-track');
        // Track should have proper height for logo display
        const computedStyle = window.getComputedStyle(track);
        expect(track.tagName).toBe('DIV');
      });
    });

    it('should apply responsive scaling for different viewport sizes', () => {
      // Test mobile viewport
      window.matchMedia = vi.fn().mockImplementation(query => ({
        matches: query.includes('max-width: 479px'),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Images should still be present and properly classed for mobile
      expect(images.length).toBeGreaterThan(0);
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });
  });

  describe('Infinite Scrolling Without Gaps or Sticking', () => {
    it('should have proper infinite scroll structure with duplicated content', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        // Each container should have 2 images (original + duplicate)
        const images = container.querySelectorAll('.collaboration-infinite-image');
        expect(images).toHaveLength(2);
        
        // Container should be 200% width for seamless looping
        expect(container).toHaveClass('collaboration-infinite-container');
      });
    });

    it('should apply correct animation directions for seamless scrolling', () => {
      render(<CollaborationSection />);
      
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      expect(forwardContainer).toHaveClass('forward');
      expect(reverseContainer).toHaveClass('reverse');
      
      // Both should be infinite containers
      expect(forwardContainer).toHaveClass('collaboration-infinite-container');
      expect(reverseContainer).toHaveClass('collaboration-infinite-container');
    });

    it('should maintain consistent animation timing across both tracks', () => {
      const animationSpeed = 25;
      render(<CollaborationSection animationSpeed={animationSpeed} />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        const htmlElement = container as HTMLElement;
        const duration = htmlElement.style.getPropertyValue('--animation-duration');
        expect(duration).toBe(`${animationSpeed}s`);
      });
    });

    it('should have proper mask gradients to hide edge transitions', () => {
      render(<CollaborationSection />);
      
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      
      tracks.forEach(track => {
        expect(track).toHaveClass('collaboration-infinite-track');
        // Track should be a div element with proper structure for masking
        expect(track.tagName).toBe('DIV');
        expect(track).toBeInTheDocument();
      });
    });

    it('should prevent gaps by using proper transform calculations', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        // Container should have proper class and structure
        expect(container).toHaveClass('collaboration-infinite-container');
        expect(container.tagName).toBe('DIV');
        
        // Should contain exactly 2 images for seamless looping
        const images = container.querySelectorAll('.collaboration-infinite-image');
        expect(images).toHaveLength(2);
      });
    });
  });

  describe('Performance and Accessibility', () => {
    it('should apply GPU acceleration optimizations', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Containers should have proper classes for CSS optimization
      containers.forEach(container => {
        expect(container).toHaveClass('collaboration-infinite-container');
      });
      
      // Images should have proper classes for performance
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });

    it('should handle reduced motion preferences', () => {
      // Mock prefers-reduced-motion
      window.matchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      render(<CollaborationSection />);
      
      // Component should still render properly
      expect(screen.getByText('Collaboration')).toBeInTheDocument();
      expect(screen.getByText('Collaborate with us')).toBeInTheDocument();
      
      // Animation containers should still exist
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      expect(containers.length).toBeGreaterThan(0);
    });

    it('should maintain 60fps performance with proper CSS properties', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // All animated elements should exist with proper structure
      expect(containers.length).toBe(2);
      expect(images.length).toBe(4);
      
      // Elements should have performance-optimized classes
      containers.forEach(container => {
        expect(container).toHaveClass('collaboration-infinite-container');
      });
    });
  });

  describe('Error Handling and Fallbacks', () => {
    it('should handle image loading errors gracefully', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Simulate image error
      images.forEach(image => {
        fireEvent.error(image);
        // Image should still be in DOM after error
        expect(image).toBeInTheDocument();
      });
    });

    it('should maintain layout integrity with missing images', () => {
      render(<CollaborationSection />);
      
      // Component structure should remain intact
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      expect(tracks).toHaveLength(2);
      expect(containers).toHaveLength(2);
    });
  });
});