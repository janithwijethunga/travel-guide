import { describe, expect, it } from 'vitest';
import { calculate, defaultTrip, parseTrip, toQuery } from '../src/lib/budget';
import { rates } from '../src/data/rates';

// Fixed prices, so these tests still pass after you update the real ones.
const fixed: typeof rates = {
  ...rates,
  styles: {
    budget: { ...rates.styles.budget, room: 100, food: 10, publicTransport: 5 },
    middle: { ...rates.styles.middle, room: 200, food: 20, publicTransport: 10 },
    high: { ...rates.styles.high, room: 400, food: 40, publicTransport: 20 },
  },
  driverPerDay: 1000,
  activity: 50,
  peoplePerRoom: 2,
  peoplePerCar: 3,
};

describe('calculate', () => {
  it('adds up a public transport trip', () => {
    const r = calculate({ days: 3, people: 2, style: 'budget', transport: 'public', activities: 2 }, fixed);
    expect(r.costs).toEqual({ stay: 200, food: 60, transport: 30, activities: 200 });
    expect(r.total).toBe(490);
  });
  it('adds rooms and cars for bigger groups', () => {
    const r = calculate({ days: 2, people: 4, style: 'budget', transport: 'driver', activities: 0 }, fixed);
    expect([r.rooms, r.cars]).toEqual([2, 2]);
    expect(r.costs.transport).toBe(4000);
  });
  it('rounds driver days up on a mixed trip', () => {
    const r = calculate({ days: 5, people: 1, style: 'budget', transport: 'mixed', activities: 0 }, fixed);
    expect(r.driverDays).toBe(3);
    expect(r.costs.transport).toBe(3010);
  });
  it('charges no room for a day trip', () => {
    expect(calculate({ ...defaultTrip, days: 1 }, fixed).costs.stay).toBe(0);
  });
});

describe('parseTrip', () => {
  const from = (q: string) => parseTrip((k) => new URLSearchParams(q).get(k));
  it('survives a round trip through a link', () => {
    const trip = { days: 7, people: 3, style: 'high', transport: 'driver', activities: 0 } as const;
    expect(from(toQuery(trip))).toEqual(trip);
  });
  it('gives equal trips the same link', () => {
    expect(toQuery(from(toQuery(defaultTrip)))).toBe(toQuery(defaultTrip));
  });
  it('replaces bad values', () => {
    expect(from('days=999&people=-4&activities=abc&style=toString&transport=')).toEqual({
      ...defaultTrip, days: 60, people: 1,
    });
    expect(from('days=')).toEqual(defaultTrip);
  });
});
