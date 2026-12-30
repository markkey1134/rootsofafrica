export const bookingWhatsAppNumber = '231888351388';
export const bookingEmail = 'rootsofafricatours@gmail.com';

// A tour date is a calendar day, not a UTC timestamp. Parsing YYYY-MM-DD
// with new Date(value) moves the booking back a day in western time zones.
export function parseTourDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null;
}

export function formatTourDate(value: string, short = false): string {
  const date = parseTourDate(value);
  if (!date) return '';
  return date.toLocaleDateString('en-US', short
    ? { month: 'short', day: 'numeric', year: 'numeric' }
    : { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export function getEarliestBookingDate(now = new Date()): string {
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12);
  return [tomorrow.getFullYear(), String(tomorrow.getMonth() + 1).padStart(2, '0'), String(tomorrow.getDate()).padStart(2, '0')].join('-');
}

export function getWhatsAppUrl(message?: string): string {
  const url = `https://wa.me/${bookingWhatsAppNumber}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}

interface BookingRequest {
  tour: { id: string; name: string; location: string; price: number };
  date: string;
  adults: number;
  children: number;
  name: string;
  email: string;
  phone: string;
  notes: string;
  customDestinations: string;
  customActivities: string;
}

export function buildBookingMessage(request: BookingRequest): string {
  const { tour, adults, children } = request;
  const date = formatTourDate(request.date);
  if (!date) throw new Error('Please choose a valid tour date.');
  let guests = `${adults} adult${adults === 1 ? '' : 's'}`;
  if (children > 0) guests += `, ${children} ${children === 1 ? 'child' : 'children'}`;
  const contact = `*Contact Details:*\n• Name: ${request.name.trim()}\n• Email: ${request.email.trim()}\n• Phone: ${request.phone.trim() || 'Not provided'}`;
  const notes = request.notes.trim();

  if (tour.id === 'custom') {
    return [
      '*Custom Tour Request*',
      `*Type:* Personalized Tour\n*Date:* ${date}\n*Guests:* ${guests}`,
      `*Destinations I’d like to visit:*\n${request.customDestinations.trim()}`,
      `*Activities I’d like to do:*\n${request.customActivities.trim()}`,
      contact,
      notes && `*Additional Notes:*\n${notes}`,
      'I would like to create a personalized tour. Please contact me with a quote and available options.'
    ].filter(Boolean).join('\n\n');
  }

  return [
    '*New Booking Request*',
    `*Tour:* ${tour.name}\n*Location:* ${tour.location}\n*Date:* ${date}`,
    `*Guests:* ${guests}\n*Total:* $${(tour.price * (adults + children)).toFixed(0)}`,
    contact,
    notes && `*Special Requests:*\n${notes}`,
    'I would like to book this tour. Please confirm availability.'
  ].filter(Boolean).join('\n\n');
}
