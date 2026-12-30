import { useEffect, useRef } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { bookingEmail, getWhatsAppUrl } from '../lib/booking';

export function WhatsAppRequest({ message, booking = false }: { message: string; booking?: boolean }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    container.current?.focus({ preventScroll: true });
    container.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [message]);

  return (
    <div ref={container} tabIndex={-1} aria-labelledby="request-ready-title" className="bg-white border-2 border-sage rounded-sm p-5 md:p-6 scroll-mt-24 focus:outline-none">
      <h2 id="request-ready-title" className="font-serif text-xl text-deep-brown">Review your {booking ? 'booking request' : 'message'}</h2>
      <p className="mt-2 text-sm text-warm-gray">
        Nothing has been sent yet. Open WhatsApp below, then tap Send to reach our team.
        {booking && ' We’ll reply to confirm availability and pricing.'}
      </p>
      <pre className="my-4 max-h-64 overflow-auto whitespace-pre-wrap break-words bg-cream p-4 font-sans text-sm text-deep-brown">{message}</pre>
      <a href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded-sm font-sans font-medium">
        <MessageCircle className="w-5 h-5" /> Continue in WhatsApp
      </a>
      <a href={`mailto:${bookingEmail}?subject=${encodeURIComponent(booking ? 'Tour booking request' : 'Tour inquiry')}&body=${encodeURIComponent(message)}`} className="mt-4 flex items-center justify-center gap-2 text-sm text-deep-brown underline hover:text-terracotta">
        <Mail className="w-4 h-4" /> Prefer email? Send this request by email
      </a>
    </div>
  );
}
