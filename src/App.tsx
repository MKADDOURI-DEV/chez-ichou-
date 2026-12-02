import { useCallback, useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Loader } from './components/motion/Loader';
import { PageTransition } from './components/motion/PageTransition';
import { ScrollProgress } from './components/motion/primitives';
import { CustomCursor } from './components/motion/CustomCursor';
import { Toaster } from './components/motion/Toast';
import { FloatingActions } from './components/FloatingActions';
import { TRANSLATIONS } from './data/translations';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { RestaurantPage } from './pages/RestaurantPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { RoomsPage } from './pages/RoomsPage';
import { BookingDraft, Language, PageRoute } from './types';

interface ParsedLocation {
  lang: Language;
  route: PageRoute;
  roomSlug: string;
}

const ROUTE_SLUGS: Record<Language, Record<Exclude<PageRoute, 'room-detail'>, string>> = {
  fr: {
    home: '',
    about: 'a-propos',
    rooms: 'chambres',
    restaurant: 'restaurant',
    experiences: 'experiences',
    gallery: 'galerie',
    reviews: 'avis',
    contact: 'contact',
  },
  en: {
    home: '',
    about: 'about',
    rooms: 'rooms',
    restaurant: 'restaurant',
    experiences: 'experiences',
    gallery: 'gallery',
    reviews: 'reviews',
    contact: 'contact',
  },
  ar: {
    home: '',
    about: 'about',
    rooms: 'rooms',
    restaurant: 'restaurant',
    experiences: 'experiences',
    gallery: 'gallery',
    reviews: 'reviews',
    contact: 'contact',
  },
};

function parsePathname(pathname: string): ParsedLocation {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (!clean) {
    return { lang: 'fr', route: 'home', roomSlug: 'balcony-room' };
  }

  const segments = clean.split('/');
  let lang: Language = 'fr';
  let rest = segments;

  if (segments[0] === 'fr' || segments[0] === 'en' || segments[0] === 'ar') {
    lang = segments[0];
    rest = segments.slice(1);
  }

  const first = rest[0] ?? '';
  const second = rest[1] ?? '';

  if (!first) return { lang, route: 'home', roomSlug: 'balcony-room' };
  if (first === 'a-propos' || first === 'about') {
    return { lang, route: 'about', roomSlug: 'balcony-room' };
  }
  if (first === 'chambres' || first === 'rooms') {
    if (second) return { lang, route: 'room-detail', roomSlug: second };
    return { lang, route: 'rooms', roomSlug: 'balcony-room' };
  }
  if (first === 'restaurant') return { lang, route: 'restaurant', roomSlug: 'balcony-room' };
  if (first === 'experiences') return { lang, route: 'experiences', roomSlug: 'balcony-room' };
  if (first === 'galerie' || first === 'gallery') {
    return { lang, route: 'gallery', roomSlug: 'balcony-room' };
  }
  if (first === 'avis' || first === 'reviews') {
    return { lang, route: 'reviews', roomSlug: 'balcony-room' };
  }
  if (first === 'contact') return { lang, route: 'contact', roomSlug: 'balcony-room' };

  return { lang, route: 'home', roomSlug: 'balcony-room' };
}

function buildPath(lang: Language, route: PageRoute, roomSlug?: string): string {
  if (route === 'room-detail') {
    const roomsPrefix = ROUTE_SLUGS[lang].rooms;
    return `/${lang}/${roomsPrefix}/${roomSlug || 'balcony-room'}`;
  }
  const slug = ROUTE_SLUGS[lang][route];
  if (!slug) {
    return lang === 'fr' ? '/' : `/${lang}`;
  }
  return `/${lang}/${slug}`;
}

export default function App() {
  const initial = parsePathname(window.location.pathname);
  const [lang, setLang] = useState<Language>(initial.lang);
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [roomSlug, setRoomSlug] = useState<string>(initial.roomSlug);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    checkIn: '',
    checkOut: '',
    guests: 2,
    roomId: 'any',
  });

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const parsed = parsePathname(window.location.pathname);
      setLang(parsed.lang);
      setRoute(parsed.route);
      setRoomSlug(parsed.roomSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Google Maps Platform Demo Key Quota Listener (per compliance guidelines)
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Update HTML lang, RTL dir, page SEO title, meta description, OpenGraph, and hreflang links
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const seo = TRANSLATIONS[lang].seo[route];
    document.title = seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);

    // Manage multilingual hreflang and canonical links dynamically
    const origin = window.location.origin;
    document
      .querySelectorAll('link[data-dynamic-seo="true"]')
      .forEach((node) => node.remove());

    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${origin}${buildPath(lang, route, roomSlug)}`;
    canonical.setAttribute('data-dynamic-seo', 'true');
    document.head.appendChild(canonical);

    (['fr', 'en', 'ar'] as Language[]).forEach((code) => {
      const alt = document.createElement('link');
      alt.rel = 'alternate';
      alt.hreflang = code;
      alt.href = `${origin}${buildPath(code, route, roomSlug)}`;
      alt.setAttribute('data-dynamic-seo', 'true');
      document.head.appendChild(alt);
    });
  }, [lang, route, roomSlug]);

  const navigate = useCallback(
    (nextRoute: PageRoute, nextRoomSlug?: string) => {
      const targetSlug = nextRoomSlug || roomSlug;
      const nextUrl = buildPath(lang, nextRoute, targetSlug);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setRoute(nextRoute);
      if (nextRoomSlug) setRoomSlug(nextRoomSlug);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [lang, roomSlug]
  );

  const handleLanguageChange = useCallback(
    (nextLang: Language) => {
      const nextUrl = buildPath(nextLang, route, roomSlug);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setLang(nextLang);
    },
    [route, roomSlug]
  );

  const handleOpenBooking = useCallback((roomId?: string) => {
    if (roomId) {
      setBookingDraft((prev) => ({ ...prev, roomId }));
    }
    setBookingModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#252522]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Loader />
      <ScrollProgress />
      <CustomCursor lang={lang} />
      <Toaster />
      <FloatingActions lang={lang} />

      <Navbar
        lang={lang}
        currentRoute={route}
        onNavigate={(r) => navigate(r)}
        onLanguageChange={handleLanguageChange}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        <PageTransition routeKey={route === 'room-detail' ? `room-${roomSlug}` : route}>
        {route === 'home' && (
          <HomePage
            lang={lang}
            bookingDraft={bookingDraft}
            onChangeBookingDraft={setBookingDraft}
            onOpenBooking={handleOpenBooking}
            onNavigate={navigate}
          />
        )}
        {route === 'about' && <AboutPage lang={lang} onNavigate={(r) => navigate(r)} />}
        {route === 'rooms' && (
          <RoomsPage
            lang={lang}
            onNavigate={navigate}
            onBookRoom={(id) => handleOpenBooking(id)}
          />
        )}
        {route === 'room-detail' && (
          <RoomDetailPage
            lang={lang}
            roomSlug={roomSlug}
            onNavigate={navigate}
            onBookRoom={(id) => handleOpenBooking(id)}
          />
        )}
        {route === 'restaurant' && (
          <RestaurantPage lang={lang} onOpenBooking={() => handleOpenBooking()} />
        )}
        {route === 'experiences' && (
          <ExperiencesPage lang={lang} onNavigate={(r) => navigate(r)} />
        )}
        {route === 'gallery' && <GalleryPage lang={lang} />}
        {route === 'reviews' && <ReviewsPage lang={lang} />}
        {route === 'contact' && <ContactPage lang={lang} />}
        </PageTransition>
      </main>

      <Footer
        lang={lang}
        onNavigate={(r) => navigate(r)}
        onLanguageChange={handleLanguageChange}
        onOpenBooking={() => handleOpenBooking()}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        lang={lang}
        draft={bookingDraft}
        onChangeDraft={setBookingDraft}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
