'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { landingContent } from '../../content/landingContent';
import { trackExternalLinkClick } from '../../lib/analytics';
import styles from './StickyCTA.module.css';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const { hero } = landingContent;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    // Find the original Hero CTA button
    const heroButton = document.getElementById('btn-hero-cta');
    
    if (!heroButton) {
      return;
    }

    // Create IntersectionObserver to watch Hero button visibility
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show sticky CTA when Hero button is NOT visible
        setIsVisible(!entry.isIntersecting);
      },
      {
        // Trigger when button crosses viewport boundary
        threshold: 0,
        // Add some margin to trigger slightly before/after
        rootMargin: '0px',
      }
    );

    observer.observe(heroButton);

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, [isMounted]);

  // Handle focus management - when hidden, remove from tab order
  useEffect(() => {
    if (linkRef.current) {
      if (isVisible) {
        linkRef.current.removeAttribute('tabindex');
      } else {
        linkRef.current.setAttribute('tabindex', '-1');
      }
    }
  }, [isVisible]);

  // Don't render until mounted to avoid hydration mismatch
  if (!isMounted) {
    return null;
  }

  return (
    <div 
      className={`${styles.stickyCTA} ${isVisible ? styles.visible : ''}`}
      aria-hidden={!isVisible}
    >
      <div className={styles.ctaInner}>
        <Link
          ref={linkRef}
          href={hero.cta.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaButton}
          aria-label={`${hero.cta.text} - Botón de acceso rápido`}
          onClick={() => trackExternalLinkClick(hero.cta.url, 'Sticky CTA')}
        >
          {hero.cta.text}
        </Link>
      </div>
    </div>
  );
}
