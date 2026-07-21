'use client';

import { useState } from 'react';
import { landingContent } from '../../content/landingContent';
import type { Myth } from '../../types';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { trackMythFlip, trackExternalLinkClick } from '../../lib/analytics';
import styles from './MythsSection.module.css';

interface MythCardProps {
  myth: Myth;
  index: number;
  isVisible: boolean;
}

function MythCard({ myth, index, isVisible }: MythCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const delayClass = styles[`cardDelay${index % 4}`] || '';

  const handleToggle = () => {
    const newFlippedState = !isFlipped;
    setIsFlipped(newFlippedState);
    
    // Track flip event
    if (newFlippedState) {
      trackMythFlip(myth.id, myth.front);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const newFlippedState = !isFlipped;
      setIsFlipped(newFlippedState);
      
      // Track flip event
      if (newFlippedState) {
        trackMythFlip(myth.id, myth.front);
      }
    }
  };

  // Función auxiliar para procesar texto con marcadores de negrita (**)
  const parseBoldText = (text: string): React.ReactNode => {
    const parts = text.split('**');
    return parts.map((part, index) => {
      // Los índices impares son el contenido entre **
      if (index % 2 === 1) {
        return <strong key={index}>{part}</strong>;
      }
      return part;
    });
  };

  // Para el mito 4, agregar links (interno al estimador y externo a ARCA)
  const renderBackText = (text: string, mythId: number) => {
    if (mythId === 4) {
      // Primer split para el enlace a la calculadora
      const parts1 = text.split('los aportes y contribuciones mensuales, que varían según la cantidad de horas trabajadas, son comparativamente bajos');
      if (parts1.length === 2) {
        // Segundo split para el enlace a ARCA (debe estar en la primera parte antes del enlace a calculadora)
        const beforeCalc = parts1[0];
        const arcaParts = beforeCalc.split('ARCA');
        
        return (
          <>
            {parseBoldText(arcaParts[0])}
            {arcaParts.length > 1 && (
              <>
                <a 
                  href="https://www.afip.gob.ar/casasparticulares/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                  onClick={(e) => {
                    e.stopPropagation();
                    trackExternalLinkClick('https://www.afip.gob.ar/casasparticulares/', 'ARCA Link');
                  }}
                >
                  ARCA
                </a>
                {parseBoldText(arcaParts[1])}
              </>
            )}
            <a 
              href="#calculadora" 
              className={styles.inlineLink}
              onClick={(e) => {
                e.stopPropagation();
                const element = document.getElementById('calculadora');
                if (element) {
                  e.preventDefault();
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              los aportes y contribuciones mensuales, que varían según la cantidad de horas trabajadas, son comparativamente bajos
            </a>
            {parseBoldText(parts1[1])}
          </>
        );
      }
    }
    return parseBoldText(text);
  };

  return (
    <div
      className={`${styles.mythCardWrapper} ${isVisible ? styles.cardReveal : ''} ${delayClass}`}
    >
      <div
        className={`${styles.mythCard} ${isFlipped ? styles.flipped : ''}`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`Mito ${myth.id}: ${myth.front}. Presiona Enter para ver la aclaración.`}
        aria-pressed={isFlipped}
      >
        {/* Frente */}
        <div className={styles.cardFace} aria-hidden={isFlipped}>
          <div className={styles.mythIcon} aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="12" cy="16" r="1" fill="currentColor"/>
            </svg>
          </div>
          <p className={styles.mythText}>{myth.front}</p>
        </div>

        {/* Dorso */}
        <div className={`${styles.cardFace} ${styles.cardBack}`} aria-hidden={!isFlipped}>
          <div className={styles.falseLabel}>{myth.back.label}</div>
          <p className={styles.clarificationText}>
            {renderBackText(myth.back.text, myth.id)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MythsSection() {
  const { myths } = landingContent;
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.2 });
  const { ref: gridRef, isVisible: gridVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section className={styles.mythsSection} id="mitos">
      <div className={styles.container}>
        <div ref={headerRef} className={`${styles.sectionHeader} ${headerVisible ? styles.headerReveal : ''}`}>
          <h2>{myths.title}</h2>
          <p className={styles.sectionDesc}>{myths.description}</p>
        </div>

        <div 
          ref={gridRef}
          className={`${styles.mythsGrid} ${gridVisible ? styles.gridReveal : ''}`}
        >
          {myths.items.map((myth, index) => (
            <MythCard 
              key={myth.id}
              myth={myth}
              index={index}
              isVisible={gridVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
