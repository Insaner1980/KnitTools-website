import ko from "./preview/ko";
import es from "./preview/es";
import it from "./preview/it";
import ptBR from "./preview/pt-BR";
import pt from "./preview/pt";
export const previewCopy = { ko, es, it, "pt-BR": ptBR, pt };
export type PreviewLang = keyof typeof previewCopy;
export const previewLanguages = Object.keys(previewCopy) as PreviewLang[];
