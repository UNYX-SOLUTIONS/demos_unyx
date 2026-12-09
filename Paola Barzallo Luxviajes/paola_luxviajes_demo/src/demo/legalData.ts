export const paoLegal = {
  privacy: {
    path: "/politica-de-privacidad",
    metaTitle: "Política de Protección de Datos Personales",
    metaDescription:
      "Política de protección de datos personales de Pao Barzallo.",
  },
  terms: {
    path: "/terminos-y-condiciones",
    metaTitle: "Términos y Condiciones de Uso y Contratación",
    metaDescription:
      "Términos y condiciones de uso y contratación de Pao Barzallo.",
  },
} as const;

export type PaoLegalPageKey = keyof typeof paoLegal;
