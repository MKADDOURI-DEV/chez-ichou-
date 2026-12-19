import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from './motion/Toast';
import { MessageCircle, X } from 'lucide-react';
import {
  BOOKING_ENGINE_CONFIG,
  buildExternalBookingUrl,
  buildWhatsAppBookingUrl,
} from '../config/bookingEngine';
import { ROOMS_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { BookingDraft, Language } from '../types';
import { todayLocalISO } from '../utils/date';

interface BookingModalProps {
  isOpen: boolean;
  lang: Language;
  draft: BookingDraft;
  onChangeDraft: (next: BookingDraft) => void;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  lang,
  draft,
  onChangeDraft,
  onClose,
}) => {
  const t = TRANSLATIONS[lang].bookingModal;
  const barT = TRANSLATIONS[lang].bookingBar;

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const todayStr = todayLocalISO();

  const selectedRoom = ROOMS_DATA.find((r) => r.id === draft.roomId);
  const roomLabel = selectedRoom ? selectedRoom.name[lang] : barT.anyRoom;

  const externalPmsUrl = buildExternalBookingUrl(draft, lang);
  const whatsappUrl = buildWhatsAppBookingUrl(
    draft,
    roomLabel,
    lang,
    guestName.trim(),
    notes.trim(),
    guestEmail.trim(),
    guestPhone.trim()
  );
  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (draft.checkIn && draft.checkOut && draft.checkOut <= draft.checkIn) {
      setError(t.validationDateError);
      toast(t.validationDateError, 'error');
      return;
    }
    if (!guestName.trim() || guestPhone.replace(/\D/g, '').length < 8) {
      setError(t.validationContactError);
      toast(t.validationContactError, 'error');
      return;
    }

    if (externalPmsUrl) {
      window.location.assign(externalPmsUrl);
      return;
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    toast(t.successTitle, 'success');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252522]/65 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#F8F5EF] text-[#252522] border border-[#E9DDCC] rounded-sm shadow-xl">
        <div className="flex items-start justify-between gap-4 p-6 md:p-8 border-b border-[#E9DDCC]">
          <div>
            <h2 id="booking-modal-title" className="font-editorial text-3xl font-semibold">
              {t.title}
            </h2>
            <p className="text-sm text-[#252522]/75 mt-1">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={TRANSLATIONS[lang].nav.close}
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm hover:bg-[#E9DDCC]/60 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Transparent PMS Integration Notice */}
          <div className="p-4 bg-[#E9DDCC]/45 border border-[#E9DDCC] rounded-sm text-xs leading-relaxed text-[#252522]/80">
            <p className="font-semibold text-[#252522]">
              {BOOKING_ENGINE_CONFIG.providerName} · {t.pmsBannerTitle}
            </p>
            <p className="mt-1">{t.pmsBannerDesc}</p>
          </div>

          <form onSubmit={handleConfirm} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-checkin" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {barT.checkIn}
                  </label>
                  <input
                    id="modal-checkin"
                    type="date"
                    min={todayStr}
                    value={draft.checkIn}
                    onChange={(e) => onChangeDraft({ ...draft, checkIn: e.target.value })}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm tabular-nums focus:outline-none focus:border-[#B66D4B]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-checkout" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {barT.checkOut}
                  </label>
                  <input
                    id="modal-checkout"
                    type="date"
                    min={draft.checkIn || todayStr}
                    value={draft.checkOut}
                    onChange={(e) => onChangeDraft({ ...draft, checkOut: e.target.value })}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm tabular-nums focus:outline-none focus:border-[#B66D4B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-guests" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {barT.guests}
                  </label>
                  <select
                    id="modal-guests"
                    value={draft.guests}
                    onChange={(e) => onChangeDraft({ ...draft, guests: Number(e.target.value) })}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm tabular-nums focus:outline-none focus:border-[#B66D4B]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? barT.guestSingular : barT.guestPlural}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="modal-room" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {barT.roomSelect}
                  </label>
                  <select
                    id="modal-room"
                    value={draft.roomId}
                    onChange={(e) => onChangeDraft({ ...draft, roomId: e.target.value })}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                  >
                    <option value="any">{barT.anyRoom}</option>
                    {ROOMS_DATA.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="modal-name" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {t.guestName} *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {t.guestEmail}
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {t.guestPhone} *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    dir="ltr"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm tabular-nums focus:outline-none focus:border-[#B66D4B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-notes" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                  {t.specialRequests}
                </label>
                <textarea
                  id="modal-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 bg-white border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#9E3A24] bg-[#9E3A24]/10 p-3 rounded-sm">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 py-3.5 px-5 bg-[#424B37] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#333B2A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsappDirect}</span>
                </button>
              </div>
            </form>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
};
