'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import styles from './CalculatorSection.module.css';

interface CalculationResult {
  hours: number;
  amount: number;
  coffees: number;
}

const COFFEE_VALUE = 5500;

const calculateAmount = (hours: number): number => {
  if (hours < 12) return 9006.78;
  if (hours >= 12 && hours < 16) return 14077.89;
  return 37571.05;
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
    const coffees = Math.round((amount / COFFEE_VALUE) * 10) / 10;

    setResult({
      hours: hoursNum,
      amount,
      coffees,
    });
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
            ¿Cuánto cuesta registrar a quien trabaja en tu casa?
          </h2>
          <p className={styles.description}>
            Ingresá la cantidad de horas semanales y obtené una estimación del costo mensual de registración.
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
            
            <div className={styles.rangeChips}>
              <div className={styles.chip}>
                <span className={styles.chipIcon}>🕐</span>
                <span className={styles.chipText}>Menos de 12 hs</span>
              </div>
              <div className={styles.chip}>
                <span className={styles.chipIcon}>🕓</span>
                <span className={styles.chipText}>12 a menos de 16 hs</span>
              </div>
              <div className={styles.chip}>
                <span className={styles.chipIcon}>🕗</span>
                <span className={styles.chipText}>16 hs o más</span>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="hours-input" className={styles.label}>
                Cantidad de horas semanales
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
              <div className={styles.resultSection}>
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
                          width={40}
                          height={40}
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
                          style={{ width: `${decimal * 40}px` }}
                        >
                          <Image
                            src="/images/Cafe.svg"
                            alt=""
                            width={40}
                            height={40}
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
                
                <div className={styles.resultDisclaimer}>
                  <p>
                    Estimación basada en aportes y contribuciones vigentes para personal de casas particulares.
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
