import { BookingDraft, Language } from '../types';

/**
 * Direct Booking Engine & PMS Integration Configuration.
 *
 * When Chez Ichou connects a live PMS / Channel Manager (e.g., Amenitiz, Cloudbeds,
 * Little Hotelier, SiteMinder, or a custom booking endpoint), set `mode` to 'external_pms'
 * and provide `externalBookingUrl`. Until credentials are configured, the site runs in
 * 'request' mode without simulating false real-time availability.
 */
export interface BookingEngineConfig {
  mode: 'request' | 'external_pms';
  providerName: string;
  externalBookingUrl: string | null;
  whatsappPhoneE164: string;
  directEmail: string;
}

export const BOOKING_ENGINE_CONFIG: BookingEngineConfig = {
  mode: 'request',
  providerName: 'PMS / Booking Engine Integration Ready',
  externalBookingUrl: null,
  whatsappPhoneE164: '212673429463',
  directEmail: 'info@chezichou.com',
};

export function buildExternalBookingUrl(draft: BookingDraft, lang: Language): string | null {
  if (BOOKING_ENGINE_CONFIG.mode !== 'external_pms' || !BOOKING_ENGINE_CONFIG.externalBookingUrl) {
    return null;
  }
  const url = new URL(BOOKING_ENGINE_CONFIG.externalBookingUrl);
  if (draft.checkIn) url.searchParams.set('checkin', draft.checkIn);
  if (draft.checkOut) url.searchParams.set('checkout', draft.checkOut);
  url.searchParams.set('guests', String(draft.guests));
  if (draft.roomId && draft.roomId !== 'any') url.searchParams.set('room', draft.roomId);
  url.searchParams.set('lang', lang);
  return url.toString();
}

export function buildWhatsAppBookingUrl(
  draft: BookingDraft,
  roomLabel: string,
  lang: Language,
  guestName?: string,
  notes?: string,
  guestEmail?: string,
  guestPhone?: string
): string {
  const lines: Record<Language, string> = {
    fr: [
      'Bonjour Chez Ichou,',
      'Je souhaite vérifier la disponibilité et réserver un séjour :',
      guestName ? `• Nom : ${guestName}` : '',
      guestPhone ? `• Téléphone : ${guestPhone}` : '',
      guestEmail ? `• E-mail : ${guestEmail}` : '',
      `• Arrivée : ${draft.checkIn || 'À préciser'}`,
      `• Départ : ${draft.checkOut || 'À préciser'}`,
      `• Voyageurs : ${draft.guests}`,
      `• Chambre souhaitée : ${roomLabel}`,
      notes ? `• Message : ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    en: [
      'Hello Chez Ichou,',
      'I would like to inquire about availability and book a stay:',
      guestName ? `• Name: ${guestName}` : '',
      guestPhone ? `• Phone: ${guestPhone}` : '',
      guestEmail ? `• Email: ${guestEmail}` : '',
      `• Check-in: ${draft.checkIn || 'To be confirmed'}`,
      `• Check-out: ${draft.checkOut || 'To be confirmed'}`,
      `• Guests: ${draft.guests}`,
      `• Preferred room: ${roomLabel}`,
      notes ? `• Note: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    ar: [
      'مرحباً دار شي إيشو،',
      'أود الاستفسار عن التوفر وحجز إقامة:',
      guestName ? `• الاسم: ${guestName}` : '',
      guestPhone ? `• الهاتف: ${guestPhone}` : '',
      guestEmail ? `• البريد الإلكتروني: ${guestEmail}` : '',
      `• تاريخ الوصول: ${draft.checkIn || 'يُحدد لاحقاً'}`,
      `• تاريخ المغادرة: ${draft.checkOut || 'يُحدد لاحقاً'}`,
      `• عدد الضيوف: ${draft.guests}`,
      `• الغرفة المطلوبة: ${roomLabel}`,
      notes ? `• ملاحظة: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  };

  return `https://wa.me/${BOOKING_ENGINE_CONFIG.whatsappPhoneE164}?text=${encodeURIComponent(lines[lang])}`;
}

export function buildMailtoBookingUrl(
  draft: BookingDraft,
  roomLabel: string,
  lang: Language,
  guestName?: string,
  guestEmail?: string,
  guestPhone?: string,
  notes?: string
): string {
  const subjects: Record<Language, string> = {
    fr: `Demande de réservation – Chez Ichou (${draft.checkIn || 'Dates à préciser'})`,
    en: `Booking Inquiry – Chez Ichou (${draft.checkIn || 'Dates flexible'})`,
    ar: `طلب حجز إقامة – دار شي إيشو (${draft.checkIn || 'التواريخ مرنة'})`,
  };
  const body = [
    guestName ? `Name: ${guestName}` : '',
    guestEmail ? `Email: ${guestEmail}` : '',
    guestPhone ? `Phone: ${guestPhone}` : '',
    `Check-in: ${draft.checkIn || '-'}`,
    `Check-out: ${draft.checkOut || '-'}`,
    `Guests: ${draft.guests}`,
    `Room Selection: ${roomLabel}`,
    notes ? `\nNotes:\n${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `mailto:${BOOKING_ENGINE_CONFIG.directEmail}?subject=${encodeURIComponent(subjects[lang])}&body=${encodeURIComponent(body)}`;
}
