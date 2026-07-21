'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { landingContent } from '../../content/landingContent';
import type { Benefit } from '../../types';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { trackBenefitCardInteraction } from '../../lib/analytics';
import styles from './BenefitsCarousel.module.css';

// Order priority: Hierarchy by reading order only
const ORDERED_IDS = [1, 2, 9, 4, 3, 6, 5, 8, 7];

// Featured benefits - subtle visual distinction
const FEATURED_IDS = [1, 2, 9]; // Cobertura, Respaldo legal, Tranquilidad

interface BenefitCardProps {
  benefit: Benefit;
  isFeatured: boolean;
  index: number;
}

function BenefitCard({ benefit, isFeatured, index }: BenefitCardProps) {
  const featuredClass = isFeatured ? styles.featured : '';
  const alternateClass = index % 2 === 0 ? styles.colorPrimary : styles.colorSuccess;
  
  const handleClick = () => {
    trackBenefitCardInteraction(benefit.title);
  };
  
  return (
    <article 
      className={`${styles.benefitCard} ${featuredClass} ${alternateClass}`}
      tabIndex={0}
      onClick={handleClick}
    >
      <div className={styles.cardContent}>
        <div className={styles.icon} aria-hidden="true">
          <Image
            src={`/images/benefits/${benefit.icon}`}
            alt=""
            width={70}
            height={70}
            priority={isFeatured}
          />
        </div>
        <h3 className={styles.title}>{benefit.title}</h3>
        <p className={styles.description}>{benefit.description}</p>
      </div>
    </article>
  );
}

export default function BenefitsCarousel() {
  const { benefits } = landingContent;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isMounted, setIsMounted] = useState(false);
  
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.2 });

  // Reorder benefits by priority
  const orderedBenefits = ORDERED_IDS
    .map(id => benefits.items.find(b => b.id === id))
    .filter(Boolean) as Benefit[];

  const totalCards = orderedBenefits.length;
  const maxIndex = Math.max(0, totalCards - cardsPerView);

  // Set mounted state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Responsive cards per view
  useEffect(() => {
    if (!isMounted) return;
    
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 640) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, [isMounted]);

  // Navigation handlers
  const goToNext = useCallback(() => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  }, [maxIndex]);

  const goToPrev = useCallback(() => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  }, [maxIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrev();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  // Calculate dots for indicators
  const totalDots = maxIndex + 1;

  return (
    <section className={styles.benefitsSection} id="beneficios">
      <div className={styles.container}>
        {/* Header */}
        <div ref={headerRef} className={`${styles.sectionHeader} ${headerVisible ? styles.headerReveal : ''}`}>
          <div className={styles.eyebrow}>¿Por qué conviene registrar?</div>
          <h2>{benefits.title}</h2>
          <p className={styles.sectionDesc}>{benefits.description}</p>
        </div>
        
        {/* Carousel Container */}
        <div className={styles.carouselContainer}>
          {/* Previous Button */}
          <button
            className={`${styles.carouselButton} ${styles.prevButton}`}
            onClick={goToPrev}
            disabled={currentIndex === 0}
            aria-label="Ver beneficios anteriores"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {/* Carousel Track */}
          <div 
            className={styles.carouselTrack}
            role="region"
            aria-label="Carrusel de beneficios"
          >
            <div 
              className={styles.carouselSlides}
              style={{
                transform: isMounted ? `translateX(-${currentIndex * (100 / cardsPerView)}%)` : 'translateX(0)',
                ['--cards-per-view' as any]: isMounted ? cardsPerView : 3,
              }}
            >
              {orderedBenefits.map((benefit, index) => (
                <div 
                  key={benefit.id} 
                  className={styles.carouselSlide}
                >
                  <BenefitCard 
                    benefit={benefit}
                    isFeatured={FEATURED_IDS.includes(benefit.id)}
                    index={index}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            className={`${styles.carouselButton} ${styles.nextButton}`}
            onClick={goToNext}
            disabled={currentIndex === maxIndex}
            aria-label="Ver siguientes beneficios"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        {/* Indicators */}
        <div className={styles.indicators} role="tablist" aria-label="Indicadores de página">
          {Array.from({ length: totalDots }).map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${index === currentIndex ? styles.indicatorActive : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Ir a página ${index + 1}`}
              aria-selected={index === currentIndex}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
