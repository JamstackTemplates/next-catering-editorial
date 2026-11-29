import { addressCountry, addressLocality, addressRegion, business, postalCode, serviceArea } from '../content/business.ts';
import config from '../site.config.json' with { type: 'json' };
import { menus } from '../content/menus.ts';
import { absoluteUrl } from './paths.ts';

/**
 * FoodEstablishment JSON-LD with the production kitchen's general location.
 */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const menusUrl = absoluteUrl('/menus/');

  return {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment',
    name: business.name,
    description: config.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    servesCuisine: [...business.cuisines],
    priceRange: business.priceRange,
    ...(addressLocality || addressRegion || postalCode || addressCountry ? {
      address: {
        '@type': 'PostalAddress',
        ...(addressLocality ? { addressLocality } : {}),
        ...(addressRegion ? { addressRegion } : {}),
        ...(postalCode ? { postalCode } : {}),
        ...(addressCountry ? { addressCountry } : {}),
      },
    } : {}),
    ...(serviceArea ? { areaServed: serviceArea } : {}),
    ...(business.officeHours.length > 0 ? {
      openingHoursSpecification: business.officeHours
        .filter(entry => entry.opens && entry.closes)
        .map(({ day, opens, closes }) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'https://schema.org/' + day,
          opens,
          closes,
        })),
    } : {}),
    hasMenu: {
      '@type': 'Menu',
      name: `${business.name} Menus`,
      ...(menusUrl ? { url: menusUrl } : {}),
      hasMenuSection: menus
        .filter(menu => menu.available)
        .map(menu => ({
          '@type': 'MenuSection',
          name: menu.name,
          description: `${menu.format}. ${menu.description}`,
          offers: {
            '@type': 'Offer',
            price: (menu.pricePerHeadPence / 100).toFixed(2),
            priceCurrency: 'GBP',
          },
          hasMenuItem: menu.dishes.map(dish => ({
            '@type': 'MenuItem',
            name: dish.name,
            ...(dish.detail ? { description: dish.detail } : {}),
          })),
        })),
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
