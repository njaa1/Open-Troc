'use client';

import { useEffect } from 'react';

export function ScrollReveal() {
  useEffect(() => {
    const selectors = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // stagger : délai progressif selon la position dans le parent
            const siblings = Array.from(entry.target.parentElement?.children ?? []);
            const index = siblings.indexOf(entry.target as Element);
            (entry.target as HTMLElement).style.transitionDelay = `${index * 70}ms`;
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    selectors.forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => observer.observe(el))
    );
    return () => observer.disconnect();
  }, []);

  return null;
}
