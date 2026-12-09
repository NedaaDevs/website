import { defineHastPlugin } from 'satteri';

/**
 * Projects we build on. A docs link to one of these hosts (or a subdomain)
 * leaves the site tagged with `utm_source`, so the project can see the visit
 * came from Nedaa. Add a host here; never write the tag into a doc by hand.
 */
export const REFERRAL_HOSTS = ['quran.ws'];

const isReferralHost = (hostname: string): boolean =>
  REFERRAL_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));

export const withReferral = (href: string, source: string): string => {
  if (!URL.canParse(href)) return href;
  const url = new URL(href);
  if (!isReferralHost(url.hostname) || url.searchParams.has('utm_source')) return href;
  url.searchParams.set('utm_source', source);
  return url.toString();
};

/** Markdown plugin: tags links to `REFERRAL_HOSTS` in rendered docs. */
export const referralLinks = (source: string) =>
  defineHastPlugin({
    name: 'referral-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (typeof href !== 'string') return;
        const tagged = withReferral(href, source);
        if (tagged !== href) ctx.setProperty(node, 'href', tagged);
      },
    },
  });
