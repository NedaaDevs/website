/** Docs and the privacy policy are written per language; these have them. */
export const FULL_LOCALES = ['en', 'ar'] as const;
export const PARTIAL_ROUTE = /^\/(docs(\/.*)?|privacy)\/?$/;

/** A page in a language that only has it through the i18n fallback redirect. */
export const isFallbackPath = (pathname: string): boolean => {
  const [, first, ...rest] = pathname.split('/');
  return first === 'ms' || first === 'ur' ? PARTIAL_ROUTE.test(`/${rest.join('/')}`) : false;
};
