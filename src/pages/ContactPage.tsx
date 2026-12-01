import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { GoogleMapsLocation } from '../components/GoogleMapsLocation';
import { PageHero } from '../components/PageHero';
import { Reveal, SplitReveal } from '../components/motion/primitives';
import { toast } from '../components/motion/Toast';
import { PROPERTY_INFO } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface ContactPageProps {
  lang: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError(t.errorMessage);
      toast(t.errorMessage, 'error');
      return;
    }
    setSubmitted(true);
    toast(t.successTitle, 'success');
  };

  const whatsappDirectUrl = `${PROPERTY_INFO.whatsappHref}?text=${encodeURIComponent(
    [
      `Bonjour Chez Ichou (${name || 'Guest'})`,
      arrival ? `Arrival: ${arrival}` : '',
      departure ? `Departure: ${departure}` : '',
      phone ? `Phone: ${phone}` : '',
      message ? `Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  const mailtoUrl = `mailto:${PROPERTY_INFO.email}?subject=${encodeURIComponent(
    `Chez Ichou Inquiry – ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nArrival: ${arrival}\nDeparture: ${departure}\n\n${message}`
  )}`;

  return (
    <div className="bg-[#F8F5EF]">
      <PageHero lang={lang} mediaId="terracePool" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal><div className="bg-white border border-[#E9DDCC] rounded-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B66D4B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#252522]/60">{t.addressLabel}</p>
                  <p className="text-sm font-medium text-[#252522] mt-0.5">
                    {PROPERTY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#B66D4B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#252522]/60">{t.phoneLabel}</p>
                  <a
                    href={PROPERTY_INFO.phoneHref}
                    dir="ltr"
                    className="text-sm font-medium text-[#252522] hover:text-[#B66D4B] mt-0.5 inline-block tabular-nums"
                  >
                    {PROPERTY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#B66D4B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#252522]/60">{t.emailLabel}</p>
                  <a
                    href={`mailto:${PROPERTY_INFO.email}`}
                    className="text-sm font-medium text-[#252522] hover:text-[#B66D4B] mt-0.5 inline-block"
                  >
                    {PROPERTY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Globe className="w-5 h-5 text-[#B66D4B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#252522]/60">{t.officialSiteLabel}</p>
                  <a
                    href={PROPERTY_INFO.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#252522] hover:text-[#B66D4B] mt-0.5"
                  >
                    <span>www.chezichou.com</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={PROPERTY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark w-full justify-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsappButton}</span>
                </a>
              </div>
            </div></Reveal>

            {/* Official Directions & Coordinates from chezichou.com/contact */}
            <div className="bg-white border border-[#E9DDCC] rounded-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#B66D4B]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
                  {t.directionsTitle}
                </h2>
              </div>
              <ol className="space-y-2 text-sm text-[#252522]/80 list-decimal list-inside">
                {PROPERTY_INFO.directions[lang].map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
              <div className="pt-3 border-t border-[#E9DDCC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#252522]/60 block">{t.gpsLabel}</span>
                  <span dir="ltr" className="font-medium text-[#252522] tabular-nums">
                    {PROPERTY_INFO.gps.display}
                  </span>
                </div>
                <div>
                  <span className="text-[#252522]/60 block">{t.plusCodeLabel}</span>
                  <span dir="ltr" className="font-medium text-[#252522]">
                    {PROPERTY_INFO.plusCode}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
                {t.mapTitle}
              </h2>
              <GoogleMapsLocation lang={lang} heightClassName="h-[340px]" />
            </div>
          </div>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7"><div className="bg-white border border-[#E9DDCC] rounded-sm p-6 sm:p-10 space-y-8">
            <div>
              <h2 className="display-md">
                {t.formTitle}
              </h2>
              <p className="text-sm text-[#252522]/75 mt-1">{t.formSubtitle}</p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-name" className="eyebrow !text-[#252522]/60">
                      {t.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="eyebrow !text-[#252522]/60">
                      {t.emailInputLabel} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="eyebrow !text-[#252522]/60">
                      {t.phoneInputLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-arrival" className="eyebrow !text-[#252522]/60">
                      {t.arrivalLabel}
                    </label>
                    <input
                      id="contact-arrival"
                      type="date"
                      value={arrival}
                      onChange={(e) => setArrival(e.target.value)}
                      className="field tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-departure" className="eyebrow !text-[#252522]/60">
                      {t.departureLabel}
                    </label>
                    <input
                      id="contact-departure"
                      type="date"
                      min={arrival || undefined}
                      value={departure}
                      onChange={(e) => setDeparture(e.target.value)}
                      className="field tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="eyebrow !text-[#252522]/60">
                    {t.messageLabel} *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="field resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#9E3A24] bg-[#9E3A24]/10 p-3 rounded-sm">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn btn-primary">
                  {t.submitButton}
                  <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start gap-3 p-5 bg-[#424B37]/10 border border-[#424B37]/25 rounded-sm">
                  <CheckCircle2 className="w-6 h-6 text-[#424B37] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#252522]">
                      {t.successTitle}
                    </h3>
                    <p className="text-sm text-[#252522]/80 mt-1">{t.successMessage}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.whatsappButton}</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="btn btn-primary"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{PROPERTY_INFO.email}</span>
                  </a>
                </div>
              </div>
            )}
          </div></Reveal>
        </div>
      </section>
    </div>
  );
};
