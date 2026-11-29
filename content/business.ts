import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, summarizeOpeningHours } from '../lib/hours.ts';

// These literals supply the Jamstacks website setup defaults.
export const headline: string = "Feed the room, beautifully.";
export const introduction: string = "Six menus for receptions, board lunches and long tables. Compare them by guest count and dietary needs, then ask us for a written quote.";
export const issueLine: string = "Issue No. 26 · Winter menus";
export const publicEmail: string = "hello@saffronandlinen.example";
export const publicPhone: string = "020 7946 0318";
export const serviceArea: string = "London and the Home Counties";
// Publish the working kitchen's general location only. Collection is by arrangement.
export const kitchenAddress: string = "Neighbourhood: Bermondsey\nCity: London\nRegion: England\nPostcode: SE1\nCountry: GB";
export const openingSchedule: string = "Mo-Fr 09:00–17:30";

// Provisioning hides these samples when their business or service area changes.
export const showSampleSuppliers: boolean = true;
export const showDeliveryZones: boolean = true;
const founder: string = "Nadia Hale";

const addressLines = kitchenAddress.split('\n');
function addressPart(label: string): string {
  const prefix = label + ': ';
  return addressLines.find(line => line.startsWith(prefix))?.slice(prefix.length) ?? '';
}

const neighbourhood = addressPart('Neighbourhood');
export const addressLocality = addressPart('City');
export const addressRegion = addressPart('Region');
export const postalCode = addressPart('Postcode');
export const addressCountry = addressPart('Country');
const kitchenLocation = [
  neighbourhood,
  [addressLocality, postalCode].filter(Boolean).join(' '),
  addressRegion,
].filter(Boolean).join(', ');

const officeHours = parseOpeningHours(openingSchedule);

export const business = {
  name: config.name,
  issueLine,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  kitchenLocation,
  founder,
  cuisines: ['Modern British', 'Middle Eastern', 'Mediterranean'],
  priceRange: '££–£££',
  officeHours,
  officeHoursSummary: summarizeOpeningHours(officeHours),
  allergenStatement:
    'Every dish is labelled on the table with its dietary marks and full allergen sheet. We prepare gluten-free and vegan plates separately, but our kitchen handles all 14 major allergens — including nuts and sesame — so no dish can be guaranteed allergen-free.',
  enquiries: {
    title: 'Request a quote',
    introduction:
      'Tell us about your event and we will reply within one working day with a written quote or a few questions. Nothing is booked until you accept a written quote and we confirm in writing.',
    usefulToInclude: [
      'Event date and start/finish time',
      'Venue postcode',
      'Approximate guest count',
      'Menu(s) you are considering',
      'Dietary needs with numbers (e.g. "6 vegan, 2 coeliac")',
      'Drop-off or staffed service',
      'Budget per head, if you have one',
      'Venue access notes (lifts, stairs, loading bay, setup time)',
    ],
  },
};
