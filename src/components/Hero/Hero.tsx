'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {landingContent} from '../../content/landingContent';
import { trackHeroCTAClick } from '../../lib/analytics';
import styles from './Hero.module.css';

export default function Hero() {
  const { hero } = landingContent;

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const heroSection = document.getElementById('hero');
    if (heroSection) {
      if (prefersReducedMotion) {
        // No animation, show immediately
        heroSection.classList.add(styles.mounted);
      } else {
        // Small delay for smooth animation
        const timer = setTimeout(() => {
          heroSection.classList.add(styles.mounted);
        }, 50);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  return (
    <header className={styles.heroSection} id="hero">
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
      
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 id="hero-headline">
            Registrar a quien<br />trabaja en tu casa<br />te conviene
          </h1>
          <p 
            id="hero-subheadline" 
            className={styles.subheadline}
          >
            {hero.subtitle}
          </p>
          
          <div className={styles.heroActions}>
            <div className={styles.heroCtaWrapper}>
              <Link
                href={hero.cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSuccessLg}
                id="btn-hero-cta"
                onClick={trackHeroCTAClick}
              >
                {hero.cta.text}
              </Link>
            </div>
          </div>
          
          <div className={styles.microBenefits}>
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
        
        <div className={styles.heroVisual}>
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
