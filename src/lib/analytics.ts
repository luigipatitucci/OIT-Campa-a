/**
 * Analytics Utilities
 * Centralized tracking for Google Analytics 4 and Meta Pixel
 */

// Google Analytics 4 ID
export const GA_MEASUREMENT_ID = 'G-QFX1N688SC';

// Meta Pixel ID
export const META_PIXEL_ID = '1237318465070805';

// Type definitions for gtag
declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'js',
      targetId: string,
      config?: Record<string, any>
    ) => void;
    fbq?: (
      command: 'track' | 'trackCustom' | 'init',
      eventName: string,
      params?: Record<string, any>
    ) => void;
    _fbq?: any;
  }
}

/**
 * Check if we're in browser environment
 */
const isBrowser = typeof window !== 'undefined';

/**
 * Track page view - Google Analytics
 */
export const trackPageView = (url: string) => {
  if (!isBrowser) return;
  
  if (window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

/**
 * Track page view - Meta Pixel
 */
export const trackMetaPageView = () => {
  if (!isBrowser) return;
  
  if (window.fbq) {
    window.fbq('track', 'PageView');
  }
};

/**
 * Track custom event - Google Analytics
 */
export const trackEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  if (!isBrowser) return;
  
  if (window.gtag) {
    window.gtag('event', eventName, params);
  }
  
  // Also log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('📊 Analytics Event:', eventName, params);
  }
};

/**
 * Track custom event - Meta Pixel
 */
export const trackMetaEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  if (!isBrowser) return;
  
  if (window.fbq) {
    window.fbq('trackCustom', eventName, params);
  }
};

/**
 * Combined event tracking (both GA4 and Meta)
 */
export const trackCombinedEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  trackEvent(eventName, params);
  trackMetaEvent(eventName, params);
};

// =============================================================================
// Specific Event Trackers
// =============================================================================

/**
 * Track Hero CTA Click
 */
export const trackHeroCTAClick = () => {
  trackCombinedEvent('hero_cta_click', {
    button_text: 'Registrar ahora',
    section: 'hero',
  });
};

/**
 * Track Benefit Card Interaction
 */
export const trackBenefitCardInteraction = (benefitTitle: string) => {
  trackCombinedEvent('benefit_card_interaction', {
    benefit_title: benefitTitle,
    section: 'benefits',
  });
};

/**
 * Track Guide Section View
 */
export const trackGuideSectionView = () => {
  trackCombinedEvent('guide_section_view', {
    section: 'registration_guide',
  });
};

/**
 * Track Calculator Calculate
 */
export const trackCalculatorCalculate = (
  weeklyHours: number,
  calculatedAmount: number,
  coffeeEquivalent: number
) => {
  trackCombinedEvent('calculator_calculate', {
    weekly_hours: weeklyHours,
    calculated_amount: calculatedAmount,
    coffee_equivalent: coffeeEquivalent,
    section: 'calculator',
  });
};

/**
 * Track Calculator External Link Click
 */
export const trackCalculatorExternalLinkClick = () => {
  trackCombinedEvent('calculator_external_link_click', {
    link_text: 'calculadora de haberes diseñada con la asistencia de la OIT',
    section: 'calculator',
  });
};

/**
 * Track Final CTA Click
 */
export const trackFinalCTAClick = () => {
  trackCombinedEvent('final_cta_click', {
    button_text: 'Ir al portal de ARCA',
    section: 'final_cta',
  });
};

/**
 * Track Myth Flip
 */
export const trackMythFlip = (mythNumber: number, mythTitle: string) => {
  trackCombinedEvent('myth_flip', {
    myth_number: mythNumber,
    myth_title: mythTitle,
    section: 'myths',
  });
};

/**
 * Track External Link Click
 */
export const trackExternalLinkClick = (url: string, text?: string) => {
  trackCombinedEvent('external_link_click', {
    url,
    text: text || 'external_link',
    link_type: 'external',
  });
};
