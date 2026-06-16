'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {landingContent} from '../../content/landingContent';
import styles from './Hero.module.css';

export default function Hero() {
  const { hero } = landingContent;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setMounted(true);
      return;
    }
    
    // Small delay to ensure smooth mount animation
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className={styles.heroSection} id="hero" suppressHydrationWarning>
      <div className={styles.heroBackground}>
        <Image
          src="/images/hero/hero-background.jpg"
          alt=""
          fill
          priority
          className={styles.backgroundImage}
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroOverlay}></div>
      </div>
      
      <div className={styles.heroContainer} suppressHydrationWarning>
        <div className={styles.heroContent}>
          <h1 
            id="hero-headline"
            className={`${mounted ? styles.reveal : ''}`}
            suppressHydrationWarning
          >
            Registrar a quien<br />trabaja en tu casa<br />te conviene
          </h1>
          <p 
            id="hero-subheadline" 
            className={`${styles.subheadline} ${mounted ? styles.reveal : ''} ${styles.revealDelay1}`}
            suppressHydrationWarning
          >
            {hero.subtitle}
          </p>
          
          <div className={`${styles.heroActions} ${mounted ? styles.reveal : ''} ${styles.revealDelay2}`}>
            <div className={styles.heroCtaWrapper}>
              <Link
                href={hero.cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSuccessLg}
                id="btn-hero-cta"
              >
                {hero.cta.text}
                <span className={styles.btnArrow} aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          
          <div className={`${styles.microBenefits} ${mounted ? styles.reveal : ''} ${styles.revealDelay2}`}>
            <div className={styles.microBenefit}>
              <span className={styles.checkIcon} aria-hidden="true">▶</span>
              <span>Trámite online</span>
            </div>
            <div className={styles.microBenefit}>
              <span className={styles.checkIcon} aria-hidden="true">▶</span>
              <span>Menos de 10 minutos</span>
            </div>
            <div className={styles.microBenefit}>
              <span className={styles.checkIcon} aria-hidden="true">▶</span>
              <span>Sin intermediarios</span>
            </div>
          </div>
        </div>
        
        <div className={`${styles.heroVisual} ${mounted ? styles.reveal : ''} ${styles.revealDelay3}`}>
          <div className={styles.visualCard}>
            <div className={styles.cardBody}>
              <div className={styles.coffeeMetric} aria-hidden="true">
                <Image
                  src="/images/benefits/Dos-cafes.svg"
                  alt=""
                  width={110}
                  height={110}
                  className={styles.coffeeIcon}
                />
              </div>
              <h3>{hero.card.title}</h3>
              <p>{hero.card.description}</p>
              <div className={styles.badgeStatus}>
                <span className={styles.pulseDot} aria-hidden="true"></span>
                {hero.card.badge}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
