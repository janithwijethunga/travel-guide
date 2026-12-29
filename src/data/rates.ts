/**
 * PLACEHOLDER PRICES. These numbers are made up so the calculator works.
 * Replace each one with a price you checked, then set `verified` to true
 * and `lastChecked` to that date. Until then the calculator pages show a
 * warning and ask search engines not to list them.
 */
export const rates = {
  verified: false,
  lastChecked: null as string | null, // 'YYYY-MM-DD'

  /** Rupees for one US dollar. */
  lkrPerUsd: 300,

  styles: {
    budget: { label: 'Budget', hint: 'Guesthouses and local food', room: 6000, food: 3000, publicTransport: 800 },
    middle: { label: 'Comfortable', hint: 'Small hotels and restaurants', room: 18000, food: 7500, publicTransport: 1500 },
    high: { label: 'High-end', hint: 'Boutique hotels', room: 60000, food: 18000, publicTransport: 3000 },
  },

  /** One car and driver for one day. */
  driverPerDay: 20000,
  /** One paid activity for one person, such as a park ticket or safari. */
  activity: 10000,

  peoplePerRoom: 2,
  peoplePerCar: 3,
};

export type Style = keyof typeof rates.styles;
