import { rates as defaultRates, type Style } from '../data/rates';

export const transports = {
  public: 'Trains and buses',
  mixed: 'Half and half',
  driver: 'Private driver',
} as const;
export type Transport = keyof typeof transports;

export interface Trip {
  days: number;
  people: number;
  style: Style;
  transport: Transport;
  activities: number;
}

export const limits = {
  days: { min: 1, max: 60 },
  people: { min: 1, max: 12 },
  activities: { min: 0, max: 30 },
};

export const defaultTrip: Trip = { days: 10, people: 2, style: 'middle', transport: 'mixed', activities: 4 };

export const parts = ['stay', 'food', 'transport', 'activities'] as const;
export type Part = (typeof parts)[number];

/** Totals for the whole group, in rupees. Flights and visas are not included. */
export function calculate(trip: Trip, rates = defaultRates) {
  const { days, people, transport, activities } = trip;
  const style = rates.styles[trip.style];
  const nights = days - 1;
  const rooms = Math.ceil(people / rates.peoplePerRoom);
  const cars = Math.ceil(people / rates.peoplePerCar);
  const driverDays = transport === 'driver' ? days : transport === 'mixed' ? Math.ceil(days / 2) : 0;

  const costs: Record<Part, number> = {
    stay: rooms * nights * style.room,
    food: people * days * style.food,
    transport: driverDays * cars * rates.driverPerDay + (days - driverDays) * people * style.publicTransport,
    activities: activities * people * rates.activity,
  };
  const total = parts.reduce((sum, p) => sum + costs[p], 0);
  return { costs, total, perPersonPerDay: total / people / days, nights, rooms, cars, driverDays };
}

function clamp(value: string | null, key: keyof typeof limits) {
  const n = value === null || value.trim() === '' ? NaN : Math.round(Number(value));
  if (!Number.isFinite(n)) return defaultTrip[key];
  return Math.min(limits[key].max, Math.max(limits[key].min, n));
}

/** Reads a trip from form data or a shared link. Bad values fall back to something valid. */
export function parseTrip(get: (key: string) => string | null): Trip {
  const style = get('style');
  const transport = get('transport');
  return {
    days: clamp(get('days'), 'days'),
    people: clamp(get('people'), 'people'),
    activities: clamp(get('activities'), 'activities'),
    style: style && Object.hasOwn(defaultRates.styles, style) ? (style as Style) : defaultTrip.style,
    transport: transport && Object.hasOwn(transports, transport) ? (transport as Transport) : defaultTrip.transport,
  };
}

export const toQuery = (trip: Trip) =>
  new URLSearchParams(Object.entries(trip).map(([k, v]) => [k, String(v)])).toString();

export const lkr = (n: number) => 'Rs ' + Math.round(n).toLocaleString('en-US');
export const usd = (n: number, rate = defaultRates.lkrPerUsd) => '$' + Math.round(n / rate).toLocaleString('en-US');
