import release from '@/data/release.json';

export const SITE = 'https://nedaa.app';
export const APP_ID = `${SITE}/#app`;
export const APP_NAME = 'Nedaa';
export const APP_NAME_AR = 'نِداء';

const REPO = 'https://github.com/NedaaDevs/nedaa';
const WIKIDATA = 'https://www.wikidata.org/wiki/Q139713362';

// The store URL without the region and query the iTunes lookup adds.
export const appStore = `https://apps.apple.com/app/id${release.trackId}`;

/** Points at the app entry from `about` and `mentions`. */
export const appRef = { '@id': APP_ID };

// One app, one entry. Every page that describes Nedaa sends these values
// unchanged, whatever its language, so a crawler that merges entries by `@id`
// never meets two names or two addresses for the same app. `inLanguage` is the
// languages the app ships in, not the language of the page.
export const appIdentity = {
  '@type': 'MobileApplication',
  '@id': APP_ID,
  name: APP_NAME,
  alternateName: APP_NAME_AR,
  url: `${SITE}/`,
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'iOS, Android',
  inLanguage: ['en', 'ar', 'ms', 'ur'],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  sameAs: [REPO, WIKIDATA, appStore, release.androidUrl, release.huaweiUrl],
};

export const ORG_ID = `${SITE}/#organization`;

export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'NedaaDevs',
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  email: 'support@nedaa.app',
  sameAs: ['https://github.com/NedaaDevs'],
};
