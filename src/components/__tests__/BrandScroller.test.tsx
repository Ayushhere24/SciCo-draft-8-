import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import BrandScroller from '../BrandScroller';

// Mock window.innerWidth for responsive testing
Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1024,
});

describe('BrandScroller', () => {
  it('renders with default 8 visible logos', () => {
    const { container } = render(<BrandScroller />);
    expect(container.querySelector('.brand-scroller')).toBeInTheDocument();
  });

  it('accepts custom visibleLogos prop', () => {
    const { container } = render(<BrandScroller visibleLogos={6} />);
    expect(container.querySelector('.brand-scroller')).toBeInTheDocument();
  });

  it('applies responsive scaling based on viewport', () => {
    // Test desktop viewport
    Object.defineProperty(window, 'innerWidth', { value: 1200 });
    const { container } = render(<BrandScroller visibleLogos={8} />);
    
    const logoStrip = container.querySelector('.bs-logo-strip') as HTMLElement;
    expect(logoStrip).toBeInTheDocument();
    
    // The scale should be applied via inline styles
    expect(logoStrip?.style.transform).toContain('scale');
  });
});