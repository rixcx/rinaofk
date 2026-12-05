export const pathnames = {
  '/': '/'
  // '/pathnames': {
  //   en: '/pathnames',
  //   de: '/pfadnamen'
  // }
}

// Use the default: `always`
export const localePrefix = 'as-needed';
export const defaultLocale = 'en' as const;

export const localeNames = {
  en: 'EN',
  ja: 'JP'
} as const
export const locales = Object.keys(localeNames)
