/**
 * Landing content configuration
 * Centralizes all text content for the landing page
 * Designed for strict typing and future internationalization
 */

import type {
  LandingContent,
} from '../types';

// ============================================================================
// Content Data
// ============================================================================

export const landingContent: LandingContent = {
  seo: {
    title: 'Campaña para la formalización de trabajadoras de casas particulares',
    description: 'Guía y herramientas de formalización laboral en casas particulares. Conocé los beneficios del registro y cómo asegurar la tranquilidad de tu hogar.',
  },

  hero: {
    tag: 'Campaña para la formalización de trabajadoras de casas particulares',
    title: 'Registrar a quien trabaja en tu casa te conviene',
    subtitle: 'Contá con respaldo formal ante cualquier imprevisto. Es simple, rápido y accesible. Una inversión mínima para tu tranquilidad y la de ella.',
    cta: {
      text: 'Registrar ahora',
      url: 'https://www.afip.gob.ar/casasparticulares/',
    },
    card: {
      icon: '🏠',
      title: 'Más barato que dos cafés',
      description: 'Registrar a la persona que trabaja en tu hogar no tiene costo y mantener los aportes mensuales para su jubilación, ART y cobertura médica no se comparan con los beneficios que obtenés.',
      badge: 'Trámite 100% Online a través de la web de ARCA.',
    },
  },

  benefits: {
    title: 'Beneficios de registrar a quien trabaja en tu casa',
    description: 'Conocé por qué formalizar la relación laboral es la mejor decisión para tu hogar y tu tranquilidad.',
    items: [
      {
        id: 1,
        icon: 'Cobertura-accidentes.svg',
        title: 'Cobertura ante accidentes',
        description: 'La ART cubre a tu trabajadora ante accidentes en tu hogar o en el viaje.',
      },
      {
        id: 2,
        icon: 'Marco-legal.svg',
        title: 'Marco legal',
        description: 'Evitás juicios laborales y reclamos por trabajo no registrado.',
      },
      {
        id: 3,
        icon: 'Rapido-online.svg',
        title: 'Rápido y online',
        description: 'Hacés todo el trámite desde el portal de ARCA y en 10 minutos.',
      },
      {
        id: 4,
        icon: 'Bajo-costo.svg',
        title: 'Bajo costo',
        description: 'Los aportes son una fracción mínima de lo que cubren. Podés estimarlo en la calculadora.',
      },
      {
        id: 5,
        icon: 'Descuento-ganancias.svg',
        title: 'Descuento en Ganancias',
        description: 'Podés descontar los aportes y salarios pagados del Impuesto a las Ganancias.',
      },
      {
        id: 6,
        icon: 'Sin-intermediarios.svg',
        title: 'Sin intermediarios',
        description: 'No necesitás gestor ni contador: lo hacés vos directo con tu clave fiscal.',
      },
      {
        id: 7,
        icon: 'Sin-minimos-horas.svg',
        title: 'Sin mínimo de horas',
        description: 'Aplica desde una hora por semana: no hay piso mínimo de horas para registrar.',
      },
      {
        id: 8,
        icon: 'Marco-claro.svg',
        title: 'Transparencia',
        description: 'Registrar a tu trabajadora o trabajador te da transparencia en la relación laboral.',
      },
      {
        id: 9,
        icon: 'Tranquilidad.svg',
        title: 'Tranquilidad',
        description: 'Sabés que si algo pasa, está cubierto. Para ella y para vos.',
      },
    ],
  },

  registrationGuide: {
    title: 'Guía para registrar a tu trabajadora en el portal',
    description: 'El proceso es completamente online, autogestionado y no requiere intermediarios. Como persona empleadora podés dar de alta la relación laboral, gestionar pagos, recibos de sueldo y licencias.',
    steps: [
      {
        number: 1,
        title: 'Ingresá al portal de ARCA',
        description: 'Ingresá con tu CUIL/CUIT y Clave Fiscal a la sección de casas particulares en el sitio oficial de ARCA.',
      },
      {
        number: 2,
        title: 'Cargá los datos de la trabajadora o trabajador',
        description: 'Apretá "COMENZAR ALTA" y a partir de ahí ingresá los datos de quien trabaja, domicilio del trabajo, el tipo de jornada, el salario pactado y la fecha de inicio del servicio.',
      },
      {
        number: 3,
        title: 'Confirmá el alta',
        description: 'Una vez completados los datos revisa que estén correctos e imprimí la constancia de inscripción. ¡Listo! Tu trabajadora o trabajador ya está registrada.',
      },
    ],
  },

  myths: {
    title: 'Mitos sobre la registración',
    description: 'Hay algunas creencias muy comunes sobre la formalización del trabajo de casas que se alejan de la realidad. Descubrí por qué.',
    items: [
      {
        id: 1,
        front: '«Como la persona viene pocas horas por semana, no corresponde ni es necesario registrarla»',
        back: {
          label: 'Falso.',
          text: '**No existe una cantidad mínima de horas para registrar a quien trabaja en tu casa.** No importa si trabaja dos horas por semana o todos los días, el costo del registro varía según las horas semanales de trabajo y puede hacerse a través del portal de casas particulares en ARCA.',
        },
      },
      {
        id: 2,
        front: '«Las trabajadoras no quieren que las registren porque pierden la Asignación Universal por Hijo»',
        back: {
          label: 'Falso.',
          text: '**La registración no impide al personal de casas particulares acceder a la Asignación Universal por Hijo (AUH)**, ni a la Asignación por Embarazo y la Asignación por Maternidad. Además, no se aplica el techo de Salario Mínimo Vital y Móvil para la asignación como ocurre en el caso del trabajo no registrado.',
        },
      },
      {
        id: 3,
        front: '«Si registro a quien trabaja en mi casa, aumentan mis responsabilidades formales y asumo riesgos legales»',
        back: {
          label: 'Falso.',
          text: 'Todo lo contrario. **Formalizar la relación laboral te protege de asumir riesgos legales.** El trabajo no registrado es ilegal y te expone a multas indemnizatorias. Además, el registro permite que la persona cuente con la cobertura de una aseguradora (ART) frente a potenciales accidentes, que incluye también el trayecto entre el domicilio y el lugar de trabajo.',
        },
      },
      {
        id: 4,
        front: '«El trámite para registrar a quien trabaja en casa es engorroso y el costo es muy alto»',
        back: {
          label: 'Falso.',
          text: '**El trámite es accesible y fácil de realizar a través de la página de ARCA.** El registro en sí no tiene costo y los aportes y contribuciones mensuales, que varían según la cantidad de horas trabajadas, son comparativamente bajos e incluyen el pago de obra social, jubilación y aseguradora (ART). Además, se pueden deducir del Impuesto a las Ganancias aportes y salarios, hasta el monto de la ganancia no imponible.',
        },
      },
    ],
  },

  calculator: {
    tag: 'Calculadora de Haberes',
    title: 'Calculadora de Haberes',
    subtitle: 'Ingresá la cantidad de horas semanales y obtené una estimación del costo mensual de los aportes.',
  },

  finalCTA: {
    title: 'Da el paso hoy',
    description: 'Accedé al portal de ARCA para registrarla en menos de 10 minutos. Es online.',
    buttonText: 'Ir al portal de ARCA',
    buttonUrl: 'https://www.afip.gob.ar/casasparticulares/',
    supportText: 'El trámite es completamente online y autogestionado.',
  },

  footer: {
    text: 'Campaña para la formalización de trabajadoras de casas particulares desarrollada con el apoyo de OIT Argentina',
    copyright: '© 2026.',
    links: [
      {
        text: 'Política de Privacidad',
        url: 'https://www.ilo.org/es/politica-de-privacidad',
      },
    ],
  },
} as const;
