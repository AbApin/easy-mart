import GermanIcon from "@/shared/assets/icons/German.svg?react";
import EnglishIcon from "@/shared/assets/icons/English.svg?react";
import type { supportedLngs } from "./i18n";
import type { FunctionComponent, SVGProps } from "react";

export type SupportedLngsType = (typeof supportedLngs)[number];

type LanguageIconListType = Record<
  SupportedLngsType,
  FunctionComponent<SVGProps<SVGSVGElement>>
>;

export const languageIconList: LanguageIconListType = {
  en: EnglishIcon,
  de: GermanIcon,
};
