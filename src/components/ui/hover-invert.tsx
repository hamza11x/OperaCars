'use client';

import { useEffect, useState } from 'react';

interface HoverInvertProps {
  children: React.ReactNode;
}

/**
 * HoverInvert - Inverts colors on hover and forces black-on-white text selection.
 *
 * Usage:
 * <HoverInvert>
 *   <YourPageContent />
 * </HoverInvert>
 */
export const HoverInvert: React.FC<HoverInvertProps> = ({ children }) => {
  const [invert, setInvert] = useState(false);

  // Add/remove data attribute on <html> for global styling
  useEffect(() => {
    const html = document.documentElement;
    if (invert) {
      html.dataset.invert = 'true';
    } else {
      delete html.dataset.invert;
    }
  }, [invert]);

  // Inject ::selection rule when active
  useEffect(() => {
    if (!invert) return;
    const style = document.createElement('style');
    style.innerHTML = `
      ::selection {
        background: #000 !important;
        color: #fff !important;
      }
    `;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, [invert]);

  return (
    <>
      {children}
      {/* Full-screen pointer listener */}
      <div
        className="fixed inset-0 pointer-events-auto"
        onPointerEnter={() => setInvert(true)}
        onPointerLeave={() => setInvert(false)}
        aria-hidden="true"
      />
    </>
  );
};