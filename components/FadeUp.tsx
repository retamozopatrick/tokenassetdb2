'use client';

import { createElement, useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  delay?: 1 | 2 | 3 | 4 | 5;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li' | 'p' | 'h2' | 'h3' | 'span' | 'ul';
};

export function FadeUp({
  children,
  delay,
  className = '',
  as = 'div',
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Mark js-enabled on body so .js .fade-up styles activate
    document.body.classList.add('js');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);

    // Safety fallback: reveal anything in viewport after 1.5s
    const timeout = window.setTimeout(() => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setVisible(true);
      }
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  const classes = [
    'fade-up',
    visible ? 'in' : '',
    delay ? `delay-${delay}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return createElement(as, { ref, className: classes }, children);
}
