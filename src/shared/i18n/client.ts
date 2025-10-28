'use client';

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { i18nOptions, fallbackLng } from './settings';

import ru from '../../../public/locales/ru/translation.json';
import en from '../../../public/locales/en/translation.json';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    ...i18nOptions,
    resources: {
      ru: { translation: ru },
      en: { translation: en },
    },
    lng: fallbackLng,
  });
}

export default i18n;
