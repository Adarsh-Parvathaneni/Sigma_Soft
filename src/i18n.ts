import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en/translation.json';
import es from './locales/es/translation.json';
import ar from './locales/ar/translation.json';
import fr from './locales/fr/translation.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    ar: { translation: ar },
    fr: { translation: fr },
  },

  lng: localStorage.getItem('sigmasoft-language') || 'en',
  fallbackLng: 'en',

  interpolation: {
    escapeValue: false,
  },
});

// Automatically handle Arabic right-to-left layout
i18n.on('languageChanged', (language) => {
  const isRTL = language === 'ar';

  document.documentElement.lang = language;
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

  localStorage.setItem('sigmasoft-language', language);
});

// Set the correct direction on initial load
const initialLanguage = i18n.language || 'en';

document.documentElement.lang = initialLanguage;
document.documentElement.dir = initialLanguage === 'ar' ? 'rtl' : 'ltr';

export default i18n;