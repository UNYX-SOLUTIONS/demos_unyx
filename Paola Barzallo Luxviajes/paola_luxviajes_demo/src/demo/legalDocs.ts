import privacyMarkdown from "../../../assets/Politica_de_Privacidad_Pao_Barzallo.md?raw";
import termsMarkdown from "../../../assets/Terminos_y_Condiciones_Pao_Barzallo_v1.1.md?raw";

import type { PaoLegalPageKey } from "./legalData";

export const legalMarkdown: Record<PaoLegalPageKey, string> = {
  privacy: privacyMarkdown,
  terms: termsMarkdown,
};
