/** All monetary amounts are non-negative integers in the currency's minor units. */
function amount(n, name) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError(`${name} must be a non-negative safe integer`);
  return n;
}
function sum(a, b) { return amount(a + b, 'total'); }
function multiply(a, b) { return amount(a * b, 'total'); }
function currencyCode(value) {
  if (typeof value !== 'string' || !/^[A-Z]{3}$/.test(value)) throw new TypeError('currency must be a three-letter uppercase code');
  return value;
}
function dateMs(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new TypeError('date must be YYYY-MM-DD');
  const t = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(t) || new Date(t).toISOString().slice(0, 10) !== value) throw new RangeError('invalid calendar date');
  return t;
}
/** Calendar nights; checkout is excluded; date-only values avoid DST errors. */
export function countNights(checkIn, checkOut) {
  const n = (dateMs(checkOut) - dateMs(checkIn)) / 86400000;
  if (n < 0) throw new RangeError('checkout precedes check-in');
  return n;
}
/** Per-person and group-wide costs are deliberately separate. No exchange rates or live prices. */
export function calculateBudget({ travelers, currency, perPerson = [], group = [] } = {}) {
  amount(travelers, 'travelers');
  if (travelers === 0) throw new RangeError('travelers must be positive');
  currencyCode(currency);
  if (!Array.isArray(perPerson) || !Array.isArray(group)) throw new TypeError('costs must be arrays');
  function subtotal(items) {
    return items.reduce((total, item) => {
      if (!item || typeof item.label !== 'string' || !item.label.trim()) throw new TypeError('each cost needs a label');
      return sum(total, amount(item.amount, item.label));
    }, 0);
  }
  const individualSubtotal = subtotal(perPerson);
  const groupSubtotal = subtotal(group);
  const total = sum(multiply(individualSubtotal, travelers), groupSubtotal);
  return {currency, travelers, individualSubtotal, groupSubtotal, total,
    averagePerTravelerFloor: Math.floor(total / travelers), remainder: total % travelers};
}
/** Great-circle estimate on a spherical Earth, NOT a walking or driving distance. */
export function distanceKm(a, b) {
  for (const p of [a, b]) {
    if (!p || !Number.isFinite(p.lat) || Math.abs(p.lat) > 90 || !Number.isFinite(p.lon) || Math.abs(p.lon) > 180) throw new RangeError('invalid coordinates');
  }
  const rad = n => n * Math.PI / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.sqrt(Math.max(0, Math.min(1, h))));
}
/** Chronological lodging stages; gaps are allowed and reported separately. */
export function planStays(stays) {
  if (!Array.isArray(stays) || !stays.length) throw new TypeError('at least one stay required');
  let lodgingNights = 0;
  let gapNights = 0;
  const segments = stays.map((stay, i) => {
    if (!stay || typeof stay.city !== 'string' || !stay.city.trim()) throw new TypeError('city is required');
    const nights = countNights(stay.checkIn, stay.checkOut);
    if (!nights) throw new RangeError('stay must contain at least one night');
    if (i) gapNights += countNights(stays[i-1].checkOut, stay.checkIn);
    lodgingNights += nights;
    return {city: stay.city, checkIn: stay.checkIn, checkOut: stay.checkOut, nights};
  });
  return {segments, lodgingNights, gapNights, tripNights: lodgingNights + gapNights};
}
/** Comparable estimates require identical currency and party size; no completeness claims. */
export function compareOffers(offers) {
  if (!Array.isArray(offers) || !offers.length) throw new TypeError('at least one offer required');
  const ids = new Set();
  const normalized = offers.map(o => {
    if (!o || typeof o.id !== 'string' || !o.id.trim() || ids.has(o.id)) throw new TypeError('offer IDs must be non-empty and unique');
    ids.add(o.id);
    const currency = currencyCode(o.currency);
    const travelers = amount(o.travelers, 'travelers');
    if (!travelers) throw new RangeError('travelers must be positive');
    return {id:o.id, currency, travelers, total:amount(o.total, 'total')};
  });
  if (normalized.some(o => o.currency !== normalized[0].currency || o.travelers !== normalized[0].travelers)) throw new RangeError('offers must have identical currency and party size');
  return normalized.sort((a,b) => a.total - b.total);
}
