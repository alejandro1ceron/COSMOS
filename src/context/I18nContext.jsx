import { createContext, useContext, useState } from "react";
import es from "../locales/es.json";
import en from "../locales/en.json";

const translations = { es, en };
const I18nContext = createContext();

export function I18nProvider({ children }) {
  // mostrar el idioma en este caso sera español
  const [locale, setLocale] = useState("es");

  // Función que llama a T en el json
  const t = (key) => translations[locale][key] || key;

  return (
    <I18nContext.Provider value={{ t, locale, setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

// Hook personalizado para usarlo en cualquier componente
export const useTranslation = () => useContext(I18nContext);
