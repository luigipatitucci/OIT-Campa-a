export type SurveyArm =
  | "control"
  | "beneficios"
  | "culpa"
  | "verguenza";

export type SurveyArmShort =
  | "con"
  | "ben"
  | "culpa"
  | "ver";

export type AssignmentMethod =
  | "explicit"
  | "keyword";

export type SurveyAssignment = {
  arm: SurveyArm;
  shortName: SurveyArmShort;
  url: string;
  method: AssignmentMethod;
};

const SURVEY_URLS: Record<SurveyArm, string> = {
  control:
    "https://es.surveymonkey.com/r/registrarteconvienecon",

  beneficios:
    "https://es.surveymonkey.com/r/registrarteconvieneben",

  culpa:
    "https://es.surveymonkey.com/r/registrarteconvienecul",

  verguenza:
    "https://es.surveymonkey.com/r/registrarteconvienever",
};

const SURVEY_SHORT_NAMES: Record<SurveyArm, SurveyArmShort> = {
  control: "con",
  beneficios: "ben",
  culpa: "culpa",
  verguenza: "ver",
};

const EXPLICIT_ARM_VALUES: Record<string, SurveyArm> = {
  "0": "control",
  control: "control",
  con: "control",

  "1": "beneficios",
  beneficio: "beneficios",
  beneficios: "beneficios",
  ben: "beneficios",

  "2": "culpa",
  culpa: "culpa",
  cul: "culpa",

  "3": "verguenza",
  verguenza: "verguenza",
  ver: "verguenza",
};

const ARM_KEYWORDS: Record<SurveyArm, string[]> = {
  control: [
    "control",
    "neutral",
  ],

  beneficios: [
    "beneficio",
    "beneficios",
    "ventaja",
    "ventajas",
  ],

  culpa: [
    "culpa",
    "culpabilidad",
  ],

  verguenza: [
    "verguenza",
    "vergonzoso",
    "vergonzosa",
  ],
};

const CAMPAIGN_PARAMS = [
  "utm_campaign",
  "utm_content",
  "utm_term",
  "campaign",
  "campaign_name",
  "ad",
  "ad_name",
  "adset",
  "adset_name",
];

function normalizeValue(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function createAssignment(
  arm: SurveyArm,
  method: AssignmentMethod
): SurveyAssignment {
  return {
    arm,
    shortName: SURVEY_SHORT_NAMES[arm],
    url: SURVEY_URLS[arm],
    method,
  };
}

function detectExplicitArm(
  searchParams: URLSearchParams
): SurveyArm | null {
  const explicitParams = [
    "arm",
    "survey_arm",
    "grupo",
    "brazo",
  ];

  for (const parameterName of explicitParams) {
    const value = searchParams.get(parameterName);

    if (!value) {
      continue;
    }

    const normalizedValue = normalizeValue(value);

    const detectedArm =
      EXPLICIT_ARM_VALUES[normalizedValue];

    if (detectedArm) {
      return detectedArm;
    }
  }

  return null;
}

function detectArmFromText(
  value: string
): SurveyArm | null {
  const normalizedValue = normalizeValue(value);

  if (!normalizedValue) {
    return null;
  }

  const words = new Set(normalizedValue.split(" "));

  const arms = Object.keys(
    ARM_KEYWORDS
  ) as SurveyArm[];

  for (const arm of arms) {
    const keywords = ARM_KEYWORDS[arm];

    const matches = keywords.some((keyword) =>
      words.has(keyword)
    );

    if (matches) {
      return arm;
    }
  }

  return null;
}

function detectArmFromCampaignParams(
  searchParams: URLSearchParams
): SurveyArm | null {
  for (const parameterName of CAMPAIGN_PARAMS) {
    const value = searchParams.get(parameterName);

    if (!value) {
      continue;
    }

    const detectedArm = detectArmFromText(value);

    if (detectedArm) {
      return detectedArm;
    }
  }

  return null;
}

export function resolveSurveyAssignment(
  searchParams: URLSearchParams
): SurveyAssignment | null {
  const explicitArm = detectExplicitArm(searchParams);

  if (explicitArm) {
    return createAssignment(
      explicitArm,
      "explicit"
    );
  }

  const campaignArm =
    detectArmFromCampaignParams(searchParams);

  if (campaignArm) {
    return createAssignment(
      campaignArm,
      "keyword"
    );
  }

  return null;
}