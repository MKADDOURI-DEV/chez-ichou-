import React from 'react';
import { Calendar, DoorOpen, Users } from 'lucide-react';
import { ROOMS_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { BookingDraft, Language } from '../types';
import { todayLocalISO } from '../utils/date';

interface BookingBarProps {
  lang: Language;
  draft: BookingDraft;
  onChange: (next: BookingDraft) => void;
  onSubmit: () => void;
}

export const BookingBar: React.FC<BookingBarProps> = ({
  lang,
  draft,
  onChange,
  onSubmit,
}) => {
  const t = TRANSLATIONS[lang].bookingBar;
  const todayStr = todayLocalISO();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <section
      aria-label={t.submit}
      className="bg-[#F8F5EF] border-b border-[#E9DDCC]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 md:py-8">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end bg-[#F8F5EF] border border-[#E9DDCC] p-4 sm:p-5 rounded-sm shadow-sm"
        >
          {/* Check-in */}
          <div className="lg:col-span-2">
            <label
              htmlFor="bar-checkin"
              className="flex items-center gap-1.5 text-xs font-medium text-[#252522]/70 mb-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B66D4B]" />
              <span>{t.checkIn}</span>
            </label>
            <input
              id="bar-checkin"
              type="date"
              min={todayStr}
              value={draft.checkIn}
              onChange={(e) => onChange({ ...draft, checkIn: e.target.value })}
              className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm text-[#252522] tabular-nums focus:outline-none focus:border-[#B66D4B]"
            />
          </div>

          {/* Check-out */}
          <div className="lg:col-span-2">
            <label
              htmlFor="bar-checkout"
              className="flex items-center gap-1.5 text-xs font-medium text-[#252522]/70 mb-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B66D4B]" />
              <span>{t.checkOut}</span>
            </label>
            <input
              id="bar-checkout"
              type="date"
              min={draft.checkIn || todayStr}
              value={draft.checkOut}
              onChange={(e) => onChange({ ...draft, checkOut: e.target.value })}
              className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm text-[#252522] tabular-nums focus:outline-none focus:border-[#B66D4B]"
            />
          </div>

          {/* Guests */}
          <div className="lg:col-span-2">
            <label
              htmlFor="bar-guests"
              className="flex items-center gap-1.5 text-xs font-medium text-[#252522]/70 mb-1.5"
            >
              <Users className="w-3.5 h-3.5 text-[#B66D4B]" />
              <span>{t.guests}</span>
            </label>
            <select
              id="bar-guests"
              value={draft.guests}
              onChange={(e) => onChange({ ...draft, guests: Number(e.target.value) })}
              className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm text-[#252522] tabular-nums focus:outline-none focus:border-[#B66D4B]"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? t.guestSingular : t.guestPlural}
                </option>
              ))}
            </select>
          </div>

          {/* Room Choice */}
          <div className="lg:col-span-3">
            <label
              htmlFor="bar-room"
              className="flex items-center gap-1.5 text-xs font-medium text-[#252522]/70 mb-1.5"
            >
              <DoorOpen className="w-3.5 h-3.5 text-[#B66D4B]" />
              <span>{t.roomSelect}</span>
            </label>
            <select
              id="bar-room"
              value={draft.roomId}
              onChange={(e) => onChange({ ...draft, roomId: e.target.value })}
              className="w-full h-11 px-3 bg-white border border-[#E9DDCC] rounded-sm text-sm text-[#252522] focus:outline-none focus:border-[#B66D4B]"
            >
              <option value="any">{t.anyRoom}</option>
              {ROOMS_DATA.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name[lang]}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="w-full min-h-11 px-4 py-2 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium leading-tight text-center rounded-sm hover:bg-[#9E5B3C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B]"
            >
              {t.submit}
            </button>
          </div>
        </form>
        <p className="mt-2.5 text-xs text-[#252522]/65 text-center sm:text-start">
          {t.pmsReadyNote}
        </p>
      </div>
    </section>
  );
};
