import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';

const locales = ['en', 'ja'] as const;

export default getRequestConfig(async ({locale, requestLocale}) => {
  const resolvedLocale = locale ?? await requestLocale;

  if (!resolvedLocale || !locales.includes(resolvedLocale as (typeof locales)[number])) {
    notFound();
  }

  return {
    locale: resolvedLocale,
    messages: (await import(`@/../messages/${resolvedLocale}.json`)).default
  };
});