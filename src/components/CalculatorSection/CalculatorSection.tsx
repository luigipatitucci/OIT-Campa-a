'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { trackCalculatorCalculate, trackCalculatorExternalLinkClick } from '../../lib/analytics';
import styles from './CalculatorSection.module.css';

interface CalculationResult {
  hours: number;
  amount: number;
  coffees: number;
}

const COFFEE_VALUE = 6300;
const CALCULATOR_URL = 'https://sacra.org.ar/asesoramientov3/';

const calculateAmount = (hours: number): number => {
  if (hours < 12) return 9006.78;
  if (hours >= 12 && hours < 16) return 14077.89;
  return 37571.05;
};

const getHourSegmentLabel = (hours: number): string => {
  if (hours < 12) return 'Valor correspondiente a menos de 12 horas semanales.';
  if (hours >= 12 && hours < 16) return 'Valor correspondiente a 12 a menos de 16 horas semanales.';
  return 'Valor correspondiente a 16 horas semanales o más.';
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export default function CalculatorSection() {
  const [hours, setHours] = useState<string>('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string>('');
  const [calculationKey, setCalculationKey] = useState<number>(0);
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll<HTMLDivElement>({ threshold: 0.2 });
  const { ref: formRef, isVisible: formVisible } = useRevealOnScroll<HTMLFormElement>({ threshold: 0.1 });

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validaciones
    if (!hours || hours.trim() === '') {
      setError('Por favor ingresá una cantidad de horas semanales.');
      setResult(null);
      return;
    }

    const hoursNum = parseFloat(hours);

    if (isNaN(hoursNum)) {
      setError('Por favor ingresá un número válido.');
      setResult(null);
      return;
    }

    if (hoursNum < 0) {
      setError('Las horas no pueden ser negativas.');
      setResult(null);
      return;
    }

    if (hoursNum === 0) {
      setError('Por favor ingresá una cantidad mayor a 0.');
      setResult(null);
      return;
    }

    // Cálculo
    const amount = calculateAmount(hoursNum);
    const coffees = amount / COFFEE_VALUE;

    setResult({
      hours: hoursNum,
      amount,
      coffees,
    });
    
    // Incrementar key para forzar re-animación
    setCalculationKey(prev => prev + 1);
    
    // Track analytics
    trackCalculatorCalculate(hoursNum, amount, coffees);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHours(e.target.value);
    setError('');
  };

  return (
    <section className={styles.calculatorSection} id="calculadora">
      <div className={styles.container}>
        <div ref={headerRef} className={`${styles.sectionHeader} ${headerVisible ? styles.headerReveal : ''}`}>
          <h2 className={styles.title}>
            ¿Cuál es el costo mensual de registrar?
          </h2>
          <p className={styles.description}>
            El costo mensual de tener registrada a la persona que trabaja en tu casa se traduce en los aportes jubilatorios, la contribución a la obra social y el pago de una aseguradora de riesgos de trabajo (ART). Se puede pagar fácilmente a través del portal de Casas Particulares.
            <br /><br />
            Ingresá la cantidad de <strong>horas semanales de trabajo</strong> para saber el <strong>costo por mes</strong> en concepto de aportes y contribuciones.
          </p>
        </div>

        <div className={styles.calculatorWrapper}>
          <form 
            ref={formRef}
            onSubmit={handleCalculate} 
            className={`${styles.calculatorForm} ${formVisible ? styles.formReveal : ''}`}
          >
            <div className={styles.badge}>
              ESTIMADOR DE COSTO
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="hours-input" className={styles.label}>
                Horas semanales de trabajo
              </label>
              <div className={styles.formRow}>
                <input
                  id="hours-input"
                  type="number"
                  className={styles.input}
                  placeholder="Ej: 20"
                  value={hours}
                  onChange={handleInputChange}
                  min="0"
                  step="0.5"
                  aria-describedby={error ? 'error-message' : undefined}
                  aria-invalid={error ? 'true' : 'false'}
                />
                <button type="submit" className={styles.button}>
                  Calcular costo
                </button>
              </div>
            </div>

            {error && (
              <div id="error-message" className={styles.errorMessage} role="alert">
                {error}
              </div>
            )}

            {result && (
              <div key={calculationKey} className={styles.resultSection}>
                <div className={styles.resultDivider}></div>
                
                <div className={styles.coffeeVisualization}>
                  {(() => {
                    const fullCups = Math.floor(result.coffees);
                    const decimal = result.coffees - fullCups;
                    const cups = [];
                    
                    // Render full cups
                    for (let i = 0; i < fullCups; i++) {
                      cups.push(
                        <Image
                          key={`full-${i}`}
                          src="/images/Cafe.svg"
                          alt=""
                          width={70}
                          height={70}
                          className={styles.coffeeIcon}
                        />
                      );
                    }
                    
                    // Render partial cup if there's a decimal
                    if (decimal > 0.1) {
                      cups.push(
                        <div 
                          key="partial" 
                          className={styles.partialCoffeeWrapper}
                          style={{ width: `${decimal * 70}px` }}
                        >
                          <Image
                            src="/images/Cafe.svg"
                            alt=""
                            width={70}
                            height={70}
                            className={styles.coffeeIcon}
                          />
                        </div>
                      );
                    }
                    
                    return cups;
                  })()}
                </div>

                <div className={styles.resultDividerLight}></div>
                
                <div className={styles.resultAmountSection}>
                  <p className={styles.resultAmountLabel}>COSTO MENSUAL ESTIMADO</p>
                  <div className={styles.resultAmount}>
                    {formatCurrency(result.amount)}
                  </div>
                </div>
                
                <div className={styles.segmentLabel}>
                  <p>{getHourSegmentLabel(result.hours)}</p>
                </div>
                
                <div className={styles.resultDisclaimer}>
                  <p>
                    Estimación basada en aportes y contribuciones vigentes para personal de casas particulares. Si querés saber más o hacer un cálculo más completo, podés visitar la <a href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer" className={styles.disclaimerLink} onClick={trackCalculatorExternalLinkClick}>calculadora de haberes diseñada con la asistencia de la OIT</a>.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
