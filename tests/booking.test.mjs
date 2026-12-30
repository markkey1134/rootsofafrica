import assert from 'node:assert/strict';
import test from 'node:test';
import { buildBookingMessage, formatTourDate, getEarliestBookingDate, getWhatsAppUrl, parseTourDate } from '../src/lib/booking.ts';

test('tour calendar dates survive western and eastern time zones and DST changes', () => {
  const previousTimezone = process.env.TZ;
  try {
    for (const timezone of ['America/Los_Angeles', 'Africa/Monrovia', 'Pacific/Kiritimati', 'Pacific/Honolulu']) {
      process.env.TZ = timezone;
      assert.equal(formatTourDate('2027-01-02'), 'Saturday, January 2, 2027', timezone);
      assert.equal(formatTourDate('2027-03-14', true), 'Mar 14, 2027', timezone);
      assert.equal(getEarliestBookingDate(new Date(2026, 11, 30, 23, 30)), '2026-12-31', timezone);
      assert.equal(getEarliestBookingDate(new Date(2026, 11, 31, 0, 30)), '2027-01-01', timezone);
      assert.equal(getEarliestBookingDate(new Date(2027, 2, 13, 23, 30)), '2027-03-14', timezone);
    }
  } finally {
    if (previousTimezone === undefined) delete process.env.TZ;
    else process.env.TZ = previousTimezone;
  }
});

test('invalid and impossible dates are rejected while leap day is preserved', () => {
  for (const value of ['', '2027-02-29', '2027-04-31', '2027-13-01', '2027-00-10', '01/02/2027']) {
    assert.equal(parseTourDate(value), null, value);
  }
  assert.equal(formatTourDate('2028-02-29', true), 'Feb 29, 2028');
});

const request = {
  tour: { id: 'monrovia', name: 'Monrovia City Tour', location: 'Monrovia', price: 100 },
  date: '2027-01-02', adults: 2, children: 1, name: ' Sample Traveler ',
  email: ' sample@example.com ', phone: '', notes: ' Airport pickup & a museum visit? ',
  customDestinations: '', customActivities: ''
};

test('standard requests include the exact date, guests, pricing, contact details, and notes', () => {
  const message = buildBookingMessage(request);
  assert.match(message, /Tour:\* Monrovia City Tour/);
  assert.match(message, /Date:\* Saturday, January 2, 2027/);
  assert.match(message, /Guests:\* 2 adults, 1 child\n\*Total:\* \$300/);
  assert.match(message, /Name: Sample Traveler\n• Email: sample@example.com\n• Phone: Not provided/);
  assert.match(message, /Airport pickup & a museum visit\?/);
  assert.match(message, /Please confirm availability/);
});

test('custom requests carry itinerary preferences and ask for a quote', () => {
  const message = buildBookingMessage({ ...request, tour: { ...request.tour, id: 'custom', price: 0 }, customDestinations: 'Lake Piso', customActivities: 'Local food and heritage', children: 2 });
  assert.match(message, /Custom Tour Request/);
  assert.match(message, /2 adults, 2 children/);
  assert.match(message, /Lake Piso/);
  assert.match(message, /Local food and heritage/);
  assert.match(message, /contact me with a quote/);
  assert.doesNotMatch(message, /\$0|\*Total:/);
});

test('WhatsApp links keep complete message content and always target the existing booking number', () => {
  const message = buildBookingMessage(request) + '\nA+B & 100% café #1';
  const url = new URL(getWhatsAppUrl(message));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/231888351388');
  assert.equal(url.searchParams.get('text'), message);
  assert.equal(getWhatsAppUrl(), 'https://wa.me/231888351388');
});

test('a request with an invalid date cannot be prepared', () => {
  assert.throws(() => buildBookingMessage({ ...request, date: '2027-02-30' }), /valid tour date/);
});
