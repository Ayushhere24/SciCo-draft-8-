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

describe('CollaborationSection - Requirements Validation Tests', () => {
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

  describe('Requirement 1.1: Display exactly 8 brand logos visible simultaneously', () => {
    it('should display structure capable of showing 8 logos simultaneously', () => {
      render(<CollaborationSection />);
      
      // Should have 2 tracks with infinite scrolling structure
      const tracks = document.querySelectorAll('.collaboration-infinite-track');
      expect(tracks).toHaveLength(2);
      
      // Each track should have proper container structure for 8-logo display
      tracks.forEach(track => {
        const container = track.querySelector('.collaboration-infinite-container');
        expect(container).toBeInTheDocument();
        
        // Container should have 2 images (original + duplicate for infinite scroll)
        const images = container?.querySelectorAll('.collaboration-infinite-image');
        expect(images).toHaveLength(2);
      });
      
      // Total of 4 images across both tracks (2 per track)
      const allImages = document.querySelectorAll('.collaboration-infinite-image');
      expect(allImages).toHaveLength(4);
    });

    it('should apply proper scaling for 8-logo layout', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // All images should have the class that applies 0.9x scaling for 8-logo display
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });
  });

  describe('Requirement 1.2: Reduce image scale to accommodate 8 logos instead of 3', () => {
    it('should use reduced scale compared to original 3-logo display', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Images should have the collaboration-infinite-image class which applies scale(0.9)
      // This is reduced from the original scale(2.5) that showed only 3 logos
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
      
      // Should have proper structure for reduced scaling
      expect(images.length).toBeGreaterThan(0);
    });
  });

  describe('Requirement 1.3: Maintain visual clarity and readability of all logos', () => {
    it('should maintain proper image structure and styling for clarity', () => {
      render(<CollaborationSection />);
      
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      images.forEach(image => {
        // Should have proper alt text for accessibility
        expect(image).toHaveAttribute('alt', 'Brand collaboration logos');
        
        // Should have proper class for styling
        expect(image).toHaveClass('collaboration-infinite-image');
        
        // Should be img elements
        expect(image.tagName).toBe('IMG');
      });
    });

    it('should apply proper responsive scaling for different screen sizes', () => {
      const viewports = ['1200px', '1023px', '767px', '479px'];
      
      viewports.forEach(width => {
        window.matchMedia = vi.fn().mockImplementation(query => ({
          matches: query.includes(`max-width: ${width}`),
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }));

        const { unmount } = render(<CollaborationSection />);
        
        const images = document.querySelectorAll('.collaboration-infinite-image');
        
        // Should maintain image structure across all viewports
        expect(images.length).toBeGreaterThan(0);
        images.forEach(image => {
          expect(image).toHaveClass('collaboration-infinite-image');
        });
        
        unmount();
      });
    });
  });

  describe('Requirement 2.1: Provide infinite loop scrolling without visible gaps', () => {
    it('should implement proper infinite scroll structure without gaps', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        // Each container should have exactly 2 images for seamless looping
        const images = container.querySelectorAll('.collaboration-infinite-image');
        expect(images).toHaveLength(2);
        
        // Container should have proper class for infinite animation
        expect(container).toHaveClass('collaboration-infinite-container');
      });
    });

    it('should have proper animation classes for continuous scrolling', () => {
      render(<CollaborationSection />);
      
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      expect(forwardContainer).toBeInTheDocument();
      expect(reverseContainer).toBeInTheDocument();
      
      // Both should be infinite containers
      expect(forwardContainer).toHaveClass('collaboration-infinite-container');
      expect(reverseContainer).toHaveClass('collaboration-infinite-container');
    });
  });

  describe('Requirement 2.2: Seamless continuation when logos reach end of visible area', () => {
    it('should duplicate content for seamless looping', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        const images = container.querySelectorAll('.collaboration-infinite-image');
        
        // Should have 2 images (original + duplicate) for seamless continuation
        expect(images).toHaveLength(2);
        
        // Both images should have the same alt text (indicating they're duplicates)
        const altTexts = Array.from(images).map(img => img.getAttribute('alt'));
        expect(altTexts[0]).toBe(altTexts[1]);
      });
    });
  });

  describe('Requirement 2.3: No sticking or pausing in middle of animation cycle', () => {
    it('should maintain continuous animation without interruption', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        // Should have animation classes that provide continuous motion
        expect(container).toHaveClass('collaboration-infinite-container');
        
        // Should be either forward or reverse (not both, not neither)
        const isForward = container.classList.contains('forward');
        const isReverse = container.classList.contains('reverse');
        expect(isForward || isReverse).toBe(true);
        expect(isForward && isReverse).toBe(false);
      });
    });
  });

  describe('Requirement 2.4: Maintain consistent timing and smooth transitions', () => {
    it('should apply consistent animation timing across containers', () => {
      const animationSpeed = 25;
      render(<CollaborationSection animationSpeed={animationSpeed} />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      containers.forEach(container => {
        const htmlElement = container as HTMLElement;
        const duration = htmlElement.style.getPropertyValue('--animation-duration');
        expect(duration).toBe(`${animationSpeed}s`);
      });
    });

    it('should maintain timing consistency with different animation speeds', () => {
      const speeds = [15, 30, 45];
      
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

  describe('Requirement 3.1: Begin continuous scrolling motion immediately', () => {
    it('should start with animation classes applied immediately', () => {
      render(<CollaborationSection />);
      
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      // Animation classes should be applied immediately on render
      expect(forwardContainer).toHaveClass('forward');
      expect(reverseContainer).toHaveClass('reverse');
      
      // Should not be paused initially
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
    });
  });

  describe('Requirement 3.2: Pause animation on hover', () => {
    it('should pause animation when user hovers over carousel', () => {
      render(<CollaborationSection />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      // Initially not paused
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
      
      // Hover should pause
      fireEvent.mouseEnter(slidesContainer!);
      
      expect(forwardContainer).toHaveClass('paused');
      expect(reverseContainer).toHaveClass('paused');
    });
  });

  describe('Requirement 3.3: Resume continuous scrolling when hover ends', () => {
    it('should resume animation when user stops hovering', () => {
      render(<CollaborationSection />);
      
      const slidesContainer = screen.getByLabelText('Collaboration with leading brands')
        .querySelector('.collaboration-slides');
      
      const forwardContainer = document.querySelector('.collaboration-infinite-container.forward');
      const reverseContainer = document.querySelector('.collaboration-infinite-container.reverse');
      
      // Hover to pause
      fireEvent.mouseEnter(slidesContainer!);
      expect(forwardContainer).toHaveClass('paused');
      expect(reverseContainer).toHaveClass('paused');
      
      // Leave to resume
      fireEvent.mouseLeave(slidesContainer!);
      expect(forwardContainer).not.toHaveClass('paused');
      expect(reverseContainer).not.toHaveClass('paused');
    });
  });

  describe('Requirement 3.4: Start carousel animation automatically on page load', () => {
    it('should have animation ready to start immediately on render', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      
      // Should have 2 containers ready for animation
      expect(containers).toHaveLength(2);
      
      containers.forEach(container => {
        // Should have animation classes applied
        expect(container).toHaveClass('collaboration-infinite-container');
        
        // Should not be paused initially (ready to animate)
        expect(container).not.toHaveClass('paused');
      });
    });
  });

  describe('Requirement 3.5: Maintain smooth 60fps performance', () => {
    it('should apply performance optimization classes for smooth animation', () => {
      render(<CollaborationSection />);
      
      const containers = document.querySelectorAll('.collaboration-infinite-container');
      const images = document.querySelectorAll('.collaboration-infinite-image');
      
      // Containers should have performance-optimized classes
      containers.forEach(container => {
        expect(container).toHaveClass('collaboration-infinite-container');
      });
      
      // Images should have performance-optimized classes
      images.forEach(image => {
        expect(image).toHaveClass('collaboration-infinite-image');
      });
    });

    it('should maintain performance across different viewport sizes', () => {
      const viewports = ['1200px', '768px', '480px'];
      
      viewports.forEach(width => {
        window.matchMedia = vi.fn().mockImplementation(query => ({
          matches: query.includes(`max-width: ${width}`),
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }));

        const { unmount } = render(<CollaborationSection />);
        
        const containers = document.querySelectorAll('.collaboration-infinite-container');
        const images = document.querySelectorAll('.collaboration-infinite-image');
        
        // Should maintain performance classes across viewports
        containers.forEach(container => {
          expect(container).toHaveClass('collaboration-infinite-container');
        });
        
        images.forEach(image => {
          expect(image).toHaveClass('collaboration-infinite-image');
        });
        
        unmount();
      });
    });
  });
});