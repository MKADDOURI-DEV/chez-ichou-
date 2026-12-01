import React from 'react';
import { ArrowLeft, Bath, Flame, Snowflake, Sparkles, Wifi } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { ROOMS_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface RoomDetailPageProps {
  lang: Language;
  roomSlug: string;
  onNavigate: (route: PageRoute, roomSlug?: string) => void;
  onBookRoom: (roomId: string) => void;
}

export const RoomDetailPage: React.FC<RoomDetailPageProps> = ({
  lang,
  roomSlug,
  onNavigate,
  onBookRoom,
}) => {
  const t = TRANSLATIONS[lang].rooms;
  const room = ROOMS_DATA.find((r) => r.slug === roomSlug) ?? ROOMS_DATA[0];
  const otherRooms = ROOMS_DATA.filter((r) => r.id !== room.id).slice(0, 3);

  return (
    <div className="pt-20 md:pt-24 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-16 space-y-12">
        <button
          type="button"
          onClick={() => onNavigate('rooms')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#252522]/80 hover:text-[#B66D4B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.backToRooms}</span>
        </button>

        {/* Main Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <SmartImage
              mediaId={room.imageId}
              lang={lang}
              showEditorialNote
              className="w-full aspect-[4/3] rounded-sm border border-[#E9DDCC]"
            />
            <div className="grid grid-cols-3 gap-4">
              {room.galleryImageIds.map((mediaId, i) => (
                <div key={`${mediaId}-${i}`} className="aspect-[4/3] rounded-sm overflow-hidden border border-[#E9DDCC]">
                  <SmartImage mediaId={mediaId} lang={lang} className="w-full h-full" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E9DDCC] rounded-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#B66D4B] tabular-nums">
                {room.number} / 10 · {room.category[lang]}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522]">
                {room.name[lang]}
              </h1>
              <p className="text-sm font-medium text-[#424B37]">{room.ratePlaceholder[lang]}</p>
            </div>

            <p className="text-sm leading-relaxed text-[#252522]/80">
              {room.fullDescription[lang]}
            </p>

            <div className="pt-4 border-t border-[#E9DDCC] space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#252522]">
                {t.allAmenitiesTitle}
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#E9DDCC]/60 pb-2">
                  <dt className="text-[#252522]/65">{t.occupancyLabel}</dt>
                  <dd className="font-medium text-end">{room.occupancyPlaceholder[lang]}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E9DDCC]/60 pb-2">
                  <dt className="text-[#252522]/65">{t.bedLabel}</dt>
                  <dd className="font-medium text-end">{room.bedConfigurationPlaceholder[lang]}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E9DDCC]/60 pb-2">
                  <dt className="text-[#252522]/65">{t.sizeLabel}</dt>
                  <dd className="font-medium text-end">{room.sizePlaceholder[lang]}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E9DDCC]/60 pb-2">
                  <dt className="text-[#252522]/65">{t.viewLabel}</dt>
                  <dd className="font-medium text-end">{room.viewAndBalconyStatus[lang]}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#424B37]">
                <div className="flex items-center gap-2">
                  <Bath className="w-4 h-4 shrink-0" />
                  <span>{t.amenityBath}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Snowflake className="w-4 h-4 shrink-0" />
                  <span>{t.amenityAc}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>{t.amenityHeating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4 shrink-0" />
                  <span>{t.amenityWifi}</span>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t.amenityLinens}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookRoom(room.id)}
              className="w-full py-3.5 px-6 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
            >
              {t.bookThisRoom}
            </button>
          </div>
        </div>

        {/* Other Rooms */}
        <div className="pt-12 border-t border-[#E9DDCC] space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#252522]">
            {t.otherRoomsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherRooms.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigate('room-detail', other.slug)}
                className="text-start bg-white border border-[#E9DDCC] rounded-sm overflow-hidden hover:border-[#B66D4B] transition-colors"
              >
                <div className="aspect-[4/3]">
                  <SmartImage mediaId={other.imageId} lang={lang} className="w-full h-full" />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#B66D4B] tabular-nums">{other.number}</p>
                  <p className="font-editorial text-xl font-semibold text-[#252522] mt-1">
                    {other.name[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
