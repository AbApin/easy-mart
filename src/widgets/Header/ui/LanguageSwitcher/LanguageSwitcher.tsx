import { languageIconList, type SupportedLngsType } from "@/shared/config";
import { AppIcon, Button } from "@/shared/ui";
import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const currentLaguage = i18n.language as SupportedLngsType;

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLaguage === "en" ? "de" : "en");
  };
  return (
    <Button onClick={toggleLanguage} theme="ghost">
      <AppIcon Icon={languageIconList[currentLaguage]} />
    </Button>
  );
};
