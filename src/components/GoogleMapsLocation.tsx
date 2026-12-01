import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROPERTY_INFO } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface GoogleMapsLocationProps {
  lang: Language;
  heightClassName?: string;
}

interface LatLngCoords {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  name: string;
  address: string;
  location: LatLngCoords;
  mapsUri?: string;
}

// Verified official GPS coordinates from https://www.chezichou.com/contact
const OFFICIAL_CHEZ_ICHOU_COORDS: LatLngCoords = {
  lat: PROPERTY_INFO.gps.lat,
  lng: PROPERTY_INFO.gps.lng,
};

const ChezIchouPlaceController: React.FC<{
  onPlaceResolved: (place: ResolvedPlace) => void;
}> = ({ onPlaceResolved }) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  useEffect(() => {
    if (!placesLib || !map) return;
    let active = true;

    const locateProperty = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: 'Chez Ichou Ait Oudinar Boumalne Dades Morocco',
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
        });

        if (!active || !places || places.length === 0) return;
        const first = places[0];
        if (!first.location) return;

        const loc = {
          lat: first.location.lat(),
          lng: first.location.lng(),
        };

        map.panTo(loc);
        map.setZoom(14);

        onPlaceResolved({
          name: first.displayName || PROPERTY_INFO.name,
          address: first.formattedAddress || PROPERTY_INFO.address,
          location: loc,
          mapsUri: first.googleMapsURI ?? undefined,
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('Quota') ||
          message.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void locateProperty();

    return () => {
      active = false;
    };
  }, [placesLib, map, onPlaceResolved]);

  return null;
};

export const GoogleMapsLocation: React.FC<GoogleMapsLocationProps> = ({
  lang,
  heightClassName = 'h-[400px] md:h-[460px]',
}) => {
  const t = TRANSLATIONS[lang].contact;
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace>({
    name: PROPERTY_INFO.name,
    address: PROPERTY_INFO.address,
    location: OFFICIAL_CHEZ_ICHOU_COORDS,
  });
  const [infoOpen, setInfoOpen] = useState(true);

  const fallbackMapsUrl =
    resolvedPlace.mapsUri ||
    `https://www.google.com/maps/search/?api=1&query=${PROPERTY_INFO.gps.lat},${PROPERTY_INFO.gps.lng}`;

  if (!apiKey) {
    return (
      <div
        className={`w-full ${heightClassName} bg-[#E9DDCC]/40 border border-[#E9DDCC] rounded-sm flex flex-col items-center justify-center p-8 text-center`}
      >
        <MapPin className="w-8 h-8 text-[#B66D4B] mb-3" />
        <h3 className="font-editorial text-2xl font-semibold text-[#252522]">
          {PROPERTY_INFO.name}
        </h3>
        <p className="text-sm text-[#252522]/75 mt-1">{PROPERTY_INFO.address}</p>
        <p className="text-xs text-[#252522]/60 mt-1 mb-5 tabular-nums">
          GPS: {PROPERTY_INFO.gps.display} · {PROPERTY_INFO.plusCode}
        </p>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#252522] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#B66D4B] transition-colors"
        >
          <span>{t.openInGoogleMaps}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`w-full ${heightClassName} relative rounded-sm overflow-hidden border border-[#E9DDCC]`}
      >
        <APIProvider
          apiKey={apiKey}
          language={lang}
          region="MA"
          libraries={['places', 'marker']}
        >
          <GoogleMap
            defaultCenter={OFFICIAL_CHEZ_ICHOU_COORDS}
            defaultZoom={14}
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            gestureHandling="cooperative"
            className="w-full h-full"
          >
            <ChezIchouPlaceController onPlaceResolved={setResolvedPlace} />
            <AdvancedMarker
              position={resolvedPlace.location}
              title={resolvedPlace.name}
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <Pin
                background="#B66D4B"
                borderColor="#252522"
                glyphColor="#F8F5EF"
              />
            </AdvancedMarker>
            {infoOpen && (
              <InfoWindow
                position={resolvedPlace.location}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="p-1 text-[#252522] max-w-[240px]">
                  <p className="font-semibold text-sm">{resolvedPlace.name}</p>
                  <p className="text-xs text-[#252522]/75 mt-0.5">
                    {resolvedPlace.address}
                  </p>
                  <p className="text-[11px] text-[#252522]/60 mt-1 tabular-nums">
                    GPS: {PROPERTY_INFO.gps.display}
                  </p>
                  <a
                    href={fallbackMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B66D4B] underline mt-2"
                  >
                    <span>{t.openInGoogleMaps}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </APIProvider>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#252522]/75">
        <span className="tabular-nums">
          {resolvedPlace.address} · GPS: {PROPERTY_INFO.gps.display}
        </span>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#B66D4B] hover:underline"
        >
          <span>{t.openInGoogleMaps}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
