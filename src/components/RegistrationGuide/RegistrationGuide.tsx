'use client';

import React from 'react';
import { landingContent } from '../../content/landingContent';
import type { GuideStep } from '../../types';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './RegistrationGuide.module.css';

// Step icons: Simple, institutional SVG icons
const stepIcons: Record<number, React.ReactElement> = {
  1: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
      <path d="M9 3V21M15 3V21M3 9H21M3 15H21" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="12" r="2" fill="currentColor"/>
    </svg>
  ),
  2: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 5H7C5.89 5 5 5.89 5 7V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V7C19 5.89 18.1 5 17 5H15" stroke="currentColor" strokeWidth="2"/>
      <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2"/>
      <path d="M9 12H15M9 16H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  3: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

interface StepCardProps {
  step: GuideStep;
  isLast: boolean;
  index: number;
  isVisible: boolean;
}

function StepCard({ step, isLast, index, isVisible }: StepCardProps) {
  const delayClass = styles[`stepDelay${index}`] || '';
  
  return (
    <article className={`${styles.stepCard} ${isVisible ? styles.stepReveal : ''} ${delayClass}`}>
      <div className={styles.stepLabel}>PASO {step.number}</div>
      <div className={styles.stepIconWrapper}>
        <div className={styles.stepIcon} aria-hidden="true">
          {stepIcons[step.number]}
        </div>
      </div>
      {!isLast && <div className={styles.stepConnector} aria-hidden="true"></div>}
      <h3 className={styles.stepTitle}>{step.title}</h3>
      <p className={styles.stepDescription}>{step.description}</p>
    </article>
  );
}

export default function RegistrationGuide() {
  const { registrationGuide } = landingContent;
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.2 });
  const { ref: gridRef, isVisible: gridVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section className={styles.registrationGuide} id="como-registrar">
      <div className={styles.container}>
        <div ref={headerRef} className={`${styles.sectionHeader} ${headerVisible ? styles.headerReveal : ''}`}>
          <h2>{registrationGuide.title}</h2>
          <p className={styles.sectionDesc}>{registrationGuide.description}</p>
          
          <div className={styles.quickAttributes}>
            <div className={styles.attribute}>
              <span className={styles.checkIcon} aria-hidden="true">▶</span>
              <span>100% online</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.checkIcon} aria-hidden="true">▶</span>
              <span>Sin intermediarios</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.checkIcon} aria-hidden="true">▶</span>
              <span>Menos de 10 minutos</span>
            </div>
          </div>
        </div>
        
        <div 
          ref={gridRef}
          className={`${styles.stepsGrid} ${gridVisible ? styles.gridReveal : ''}`}
          role="list"
          aria-label="Pasos para registrar"
        >
          {registrationGuide.steps.map((step, index) => (
            <StepCard 
              key={step.number} 
              step={step}
              isLast={index === registrationGuide.steps.length - 1}
              index={index}
              isVisible={gridVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
