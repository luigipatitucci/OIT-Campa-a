'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { landingContent } from '../../content/landingContent';
import type { GuideStep } from '../../types';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { trackGuideSectionView } from '../../lib/analytics';
import styles from './RegistrationGuide.module.css';

// Step icons: Custom icons for registration guide
const stepIcons: Record<number, string> = {
  1: 'Paso 1.svg', // Paso 1: Ingresá al portal
  2: 'Paso 2.svg', // Paso 2: Cargá los datos
  3: 'Paso 3.svg', // Paso 3: Confirmá el alta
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
          <Image
            src={`/images/${stepIcons[step.number]}`}
            alt=""
            width={70}
            height={70}
          />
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

  // Track section view when it becomes visible
  useEffect(() => {
    if (gridVisible) {
      trackGuideSectionView();
    }
  }, [gridVisible]);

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
        
        <div className={`${styles.importantNotice} ${gridVisible ? styles.noticeReveal : ''}`}>
          <div className={styles.noticeIcon} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="12" cy="16" r="1" fill="currentColor"/>
            </svg>
          </div>
          <p className={styles.noticeText}>
            No te olvides de poner los domicilios reales de la persona que trabaja y de donde se realizan las tareas para que tenga validez la cobertura de riesgos de trabajo (ART).
          </p>
        </div>
      </div>
    </section>
  );
}
