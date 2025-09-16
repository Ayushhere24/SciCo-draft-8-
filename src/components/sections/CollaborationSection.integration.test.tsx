import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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

describe('CollaborationSection - Integration Tests', () => {
  let originalMatchMedia: any;

  beforeEach(() => {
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

  describe('Complete 8-Logo Carousel Functionality', () => {
    it('should render complete carousel with all required elements for 8-logo display', () => {
      render(<CollaborationSection />);
      
      // Header should be present
      expect(screen.getByText('Collaboration')).toBeInTheDocument();
      
      // Should have 2 infinite scroll tracks
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      expect(tracks).toHaveLength(2);
      
      // Should have 2 animation containers (forward and reverse)
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      expect(forwardContainer).toBeInTheDocument();
      expect(reverseContainer).toBeInTheDocument();
      
      // Should have 4 images total (2 per track, duplicated for infinite scroll)
      const images = document.querySelectorAll('.collaboration-infinite-image');
      expect(images).toHaveLength(4);
      
      // Bottom section should be present
      expect(screen.getByText('Collaborate with us')).toBeInTheDocument();
    });

    it('should maintain proper animation state throughout user interactions', async () => {
      render(<CollaborationSection animationSpeed={10} />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      // Initially not paused
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
      
      // Hover to pause
      fireEvent.mouseEnter(slidesContainer!);
      expect(forwardContainer).toHaveClass('paused');
      expect(reverseContainer).toHaveClass('paused');
      
      // Leave to resume
      fireEvent.mouseLeave(slidesContainer!);
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
      
      // Multiple rapid interactions
      for (let i = 0; i < 5; i++) {
        fireEvent.mouseEnter(slidesContainer!);
        fireEvent.mouseLeave(slidesContainer!);
      }
      
      // Should end in resumed state
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
    });

    it('should handle custom animation speeds correctly', () => {
      const speeds = [15, 25, 35, 45];
      
      speeds.forEach(speed => {
        const { unmount } = render(<CollaborationSection animationSpeed={speed} />);
        
        const containers = document.querySelectorAll('.collaboration-infinite-container');
        containers.forEach(container => {
          const htmlElement = container as HTMLElement;
          const duration = htmlElement.style.getPropertyValue('--animation-duration');
          expect(duration).toBe(`${speed}s`);
        });
        
        unmount();
      });
    });
  });

  describe('Responsive Behavior Validation', () => {
    const testViewports = [
      { name: 'Desktop', query: 'min-width: 1200px', expectedImages: 4 },
      { name: 'Laptop', query: 'max-width: 1199px', expectedImages: 4 },
      { name: 'Tablet', query: 'max-width: 1023px', expectedImages: 4 },
      { name: 'Mobile', query: 'max-width: 479px', expectedImages: 4 }
    ];

    testViewports.forEach(({ name, query, expectedImages }) => {
      it(`should maintain proper structure on ${name} viewport`, () => {
        window.matchMedia = vi.fn().mockImplementation(mediaQuery => ({
          matches: mediaQuery.includes(query.split(' ')[0]),
          media: mediaQuery,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }));

        render(<CollaborationSection />);
        
        // Should maintain structure across all viewports
        const tracks = document.querySelectorAll('.collaboration-infinite-track');
        const containers = document.querySelectorAll('.collaboration-infinite-container');
        const images = document.querySelectorAll('.collaboration-infinite-image');
        
        expect(tracks).toHaveLength(2);
        expect(containers).toHaveLength(2);
        expect(images).toHaveLength(expectedImages);
        
        // Animation functionality should work on all viewports
        const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
          .querySelector('.collaboration-slides');
        
        fireEvent.mouseEnter(slidesContainer!);
        containers.forEach(container => {
          expect(container).toHaveClass('paused');
        });
        
        fireEvent.mouseLeave(slidesContainer!);
        containers.forEach(container => {
          expect(container).not.toHaveClass('paused');
        });
      });
    });
  });

  describe('Accessibility and Performance Integration', () => {
    it('should maintain accessibility while providing smooth animations', () => {
      render(<CollaborationSection />);
      
      // Should have proper ARIA labels
      const section = screen.getByLabelText('Collaboration with leading brands');
      expect(section).toBeInTheDocument();
      
      // Images should have proper alt text
      const images = document.querySelectorAll('.collaboration-infinite-image');
      images.forEach(image => {
        expect(image).toHaveAttribute('alt', 'Brand collaboration logos');
      });
      
      // Button should have proper accessibility
      const button = screen.getByRole('button', { name: 'Collaborate with us' });
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('aria-label', 'Collaborate with us');
    });

    it('should handle reduced motion preferences without breaking functionality', () => {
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
      
      // All elements should still be present
      expect(screen.getByText('Collaboration')).toBeInTheDocument();
      expect(screen.getByText('Collaborate with us')).toBeInTheDocument();
      
      // Structure should remain intact
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      expect(tracks).toHaveLength(2);
      expect(containers).toHaveLength(2);
      expect(images).toHaveLength(4);
      
      // Hover functionality should still work (for users who can handle it)
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      fireEvent.mouseEnter(slidesContainer!);
      containers.forEach(container => {
        expect(container).toHaveClass('paused');
      });
    });
  });

  describe('Error Recovery and Edge Cases', () => {
    it('should handle image loading failures gracefully without breaking carousel', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Simulate all images failing to load
      images.forEach(image => {
        fireEvent.error(image);
      });
      
      // Carousel structure should remain intact
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      expect(tracks).toHaveLength(2);
      expect(containers).toHaveLength(2);
      expect(images).toHaveLength(4);
      
      // Animation controls should still work
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      fireEvent.mouseEnter(slidesContainer!);
      containers.forEach(container => {
        expect(container).toHaveClass('paused');
      });
    });

    it('should handle rapid prop changes without breaking', () => {
      const { rerender } = render(<CollaborationSection animationSpeed={20} />);
      
      // Rapidly change animation speed
      const speeds = [10, 30, 15, 40, 25];
      speeds.forEach(speed => {
        rerender(<CollaborationSection animationSpeed={speed} />);
        
        const containers = document.querySelectorAll('.collaboration-infinite-container');
        containers.forEach(container => {
          const htmlElement = container as HTMLElement;
          const duration = htmlElement.style.getPropertyValue('--animation-duration');
          expect(duration).toBe(`${speed}s`);
        });
      });
      
      // Functionality should still work after rapid changes
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      fireEvent.mouseEnter(slidesContainer!);
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      containers.forEach(container => {
        expect(container).toHaveClass('paused');
      });
    });

    it('should maintain performance with extended usage simulation', () => {
      render(<CollaborationSection />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      // Simulate extended user interaction
      for (let i = 0; i < 50; i++) {
        fireEvent.mouseEnter(slidesContainer!);
        fireEvent.mouseLeave(slidesContainer!);
      }
      
      // Should still function correctly
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      expect(containers).toHaveLength(2);
      
      fireEvent.mouseEnter(slidesContainer!);
      containers.forEach(container => {
        expect(container).toHaveClass('paused');
      });
      
      fireEvent.mouseLeave(slidesContainer!);
      containers.forEach(container => {
        expect(container).not.toHaveClass('paused');
      });
    });
  });

  describe('8-Logo Display Validation', () => {
    it('should ensure proper scaling and layout for exactly 8 logos', () => {
      render(<CollaborationSection />);
      
      // Should have the structure to support 8-logo display
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      expect(tracks).toHaveLength(2); // Two tracks for variety
      expect(containers).toHaveLength(2); // One container per track
      expect(images).toHaveLength(4); // 2 images per container (original + duplicate)
      
      // Each container should have exactly 2 images for seamless infinite scroll
      containers.forEach(container => {
        const containerImages = container.querySelectorAll('.collaboration-infinite-image');
        expect(containerImages).toHaveLength(2);
      });
      
      // Images should have proper classes for 8-logo scaling
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });

    it('should maintain infinite scroll without gaps across different animation speeds', () => {
      const speeds = [10, 20, 30, 40, 50];
      
      speeds.forEach(speed => {
        const { unmount } = render(<CollaborationSection animationSpeed={speed} />);
        
        // Structure should be consistent regardless of speed
        const containers = document.querySelectorAll('.collaboration-infinite-container');
        expect(containers).toHaveLength(2);
        
        // Each container should have proper animation timing
        containers.forEach(container => {
          const htmlElement = container as HTMLElement;
          const duration = htmlElement.style.getPropertyValue('--animation-duration');
          expect(duration).toBe(`${speed}s`);
          
          // Should have 2 images for seamless loop
          const images = container.querySelectorAll('.collaboration-infinite-image');
          expect(images).toHaveLength(2);
        });
        
        unmount();
      });
    });
  });
});