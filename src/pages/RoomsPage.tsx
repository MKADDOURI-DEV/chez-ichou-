import React from 'react';
import { Bath, Check, Flame, Snowflake, Sparkles, Wifi } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { OFFICIAL_AMENITIES_AND_SERVICES, ROOMS_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface RoomsPageProps {
  lang: Language;
  onNavigate: (route: PageRoute, roomSlug?: string) => void;
  onBookRoom: (roomId: string) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({
  lang,
  onNavigate,
  onBookRoom,
}) => {
  const t = TRANSLATIONS[lang].rooms;

  return (
    <div className="pt-20 md:pt-24 bg-[#F8F5EF]">
      {/* Page Header */}
      <section className="py-14 md:py-20 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.kicker}</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#252522] text-balance">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-[#252522]/80 max-w-2xl">{t.subtitle}</p>
          <div className="p-4 bg-[#E9DDCC]/45 border border-[#E9DDCC] rounded-sm text-xs text-[#252522]/80 max-w-3xl space-y-1">
            <p className="font-medium text-[#252522]">{t.directBookNotice}</p>
            <p>{t.editableNotice}</p>
          </div>
        </div>
      </section>

      {/* Official Property Amenities & Services (from chezichou.com/amenities) */}
      <section className="py-10 bg-[#E9DDCC]/30 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
            {t.amenitiesSectionTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-[#252522]/85">
            {OFFICIAL_AMENITIES_AND_SERVICES.map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B66D4B] shrink-0" />
                <span>{item.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Rooms Grid */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          {ROOMS_DATA.map((room) => (
            <article
              key={room.id}
              className="bg-white border border-[#E9DDCC] rounded-sm overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => onNavigate('room-detail', room.slug)}
                className="aspect-[4/3] w-full overflow-hidden block text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B]"
              >
                <SmartImage
                  mediaId={room.imageId}
                  lang={lang}
                  showEditorialNote
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </button>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#252522]/65">
                    <span className="font-semibold text-[#B66D4B] tabular-nums">
                      {room.number} / 10
                    </span>
                    <span>{room.ratePlaceholder[lang]}</span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#252522]">
                    {room.name[lang]}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#252522]/80">
                    {room.shortDescription[lang]}
                  </p>

                  {/* Editable Specifications */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E9DDCC] text-xs">
                    <div>
                      <dt className="text-[#252522]/60">{t.occupancyLabel}</dt>
                      <dd className="font-medium text-[#252522] mt-0.5">
                        {room.occupancyPlaceholder[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#252522]/60">{t.bedLabel}</dt>
                      <dd className="font-medium text-[#252522] mt-0.5">
                        {room.bedConfigurationPlaceholder[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#252522]/60">{t.sizeLabel}</dt>
                      <dd className="font-medium text-[#252522] mt-0.5">
                        {room.sizePlaceholder[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#252522]/60">{t.viewLabel}</dt>
                      <dd className="font-medium text-[#252522] mt-0.5">
                        {room.viewAndBalconyStatus[lang]}
                      </dd>
                    </div>
                  </dl>

                  {/* Confirmed Amenities */}
                  <div className="pt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#424B37]">
                    <span className="inline-flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5" />
                      <span>{t.amenityBath}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Snowflake className="w-3.5 h-3.5" />
                      <span>{t.amenityAc}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{t.amenityHeating}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Wifi className="w-3.5 h-3.5" />
                      <span>{t.amenityWifi}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.amenityLinens}</span>
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9DDCC] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('room-detail', room.slug)}
                    className="text-sm font-medium text-[#252522] hover:text-[#B66D4B] transition-colors"
                  >
                    {t.discoverRoom}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookRoom(room.id)}
                    className="px-5 py-2.5 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
                  >
                    {t.bookThisRoom}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
