'use client';

import Link from 'next/link';
import { landingContent } from '../../content/landingContent';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './FinalCTA.module.css';

export default function FinalCTA() {
  const { finalCTA } = landingContent;
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className={styles.finalCTASection}>
      <div ref={ref} className={`${styles.ctaContainer} ${isVisible ? styles.containerReveal : ''}`}>
        <div className={styles.eyebrow}>
          DA EL PASO HOY
        </div>
        <h2>{finalCTA.title}</h2>
        <p>{finalCTA.description}</p>
        
        <div className={styles.quickAttributes}>
          <div className={styles.attribute}>
            <span className={styles.checkIcon} aria-hidden="true">▶</span>
            <span>Trámite online</span>
          </div>
          <div className={styles.attribute}>
            <span className={styles.checkIcon} aria-hidden="true">▶</span>
            <span>Menos de 10 minutos</span>
          </div>
          <div className={styles.attribute}>
            <span className={styles.checkIcon} aria-hidden="true">▶</span>
            <span>Sin intermediarios</span>
          </div>
        </div>

        <div className={styles.ctaActions}>
          <Link
            href={finalCTA.buttonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
            id="btn-arca-portal"
          >
            {finalCTA.buttonText}
            <span className={styles.buttonArrow} aria-hidden="true">→</span>
          </Link>
        </div>
        <span className={styles.supportText}>{finalCTA.supportText}</span>
      </div>
    </section>
  );
}
