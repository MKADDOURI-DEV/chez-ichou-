import { GalleryCategory, Language, PageRoute } from '../types';

export interface RouteSeoMeta {
  title: string;
  description: string;
}

export interface TranslationDictionary {
  nav: {
    about: string;
    rooms: string;
    restaurant: string;
    experiences: string;
    gallery: string;
    reviews: string;
    contact: string;
    home: string;
    bookNow: string;
    menu: string;
    close: string;
  };
  seo: Record<PageRoute, RouteSeoMeta>;
  hero: {
    locationLine: string;
    headline: string;
    subtitle: string;
    ctaRooms: string;
    ctaBook: string;
    scrollHint: string;
  };
  bookingBar: {
    checkIn: string;
    checkOut: string;
    guests: string;
    guestSingular: string;
    guestPlural: string;
    roomSelect: string;
    anyRoom: string;
    submit: string;
    pmsReadyNote: string;
  };
  bookingModal: {
    title: string;
    subtitle: string;
    pmsBannerTitle: string;
    pmsBannerDesc: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    specialRequests: string;
    confirmRequest: string;
    whatsappDirect: string;
    emailDirect: string;
    successTitle: string;
    successBody: string;
    sendViaWhatsapp: string;
    newRequest: string;
    validationDateError: string;
    validationContactError: string;
  };
  home: {
    introKicker: string;
    introTitle: string;
    introBody1: string;
    introBody2: string;
    introLink: string;
    roomsKicker: string;
    roomsTitle: string;
    roomsSubtitle: string;
    viewAllRooms: string;
    diningKicker: string;
    diningTitle: string;
    diningBody: string;
    diningCta: string;
    expKicker: string;
    expTitle: string;
    expSubtitle: string;
    expCta: string;
    galleryKicker: string;
    galleryTitle: string;
    galleryCta: string;
    reviewsKicker: string;
    reviewsTitle: string;
    reviewsBody: string;
    reviewsCta: string;
    locationKicker: string;
    locationTitle: string;
    locationBody: string;
    locationCta: string;
    footerCtaKicker: string;
    footerCtaTitle: string;
    footerCtaBody: string;
    footerCtaButton: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    pillars: Array<{ number: string; title: string; body: string }>;
    landscapeTitle: string;
    landscapeBody: string;
    ctaRooms: string;
    ctaContact: string;
  };
  rooms: {
    kicker: string;
    title: string;
    subtitle: string;
    editableNotice: string;
    confirmedLabel: string;
    amenityBath: string;
    amenityAc: string;
    amenityHeating: string;
    amenityWifi: string;
    amenityLinens: string;
    amenitiesSectionTitle: string;
    directBookNotice: string;
    occupancyLabel: string;
    bedLabel: string;
    sizeLabel: string;
    viewLabel: string;
    rateLabel: string;
    discoverRoom: string;
    bookThisRoom: string;
    backToRooms: string;
    allAmenitiesTitle: string;
    otherRoomsTitle: string;
  };
  restaurant: {
    kicker: string;
    title: string;
    subtitle: string;
    highlights: Array<{ number: string; title: string; body: string }>;
    menuKicker: string;
    menuTitle: string;
    menuEditableNotice: string;
    reserveTableCta: string;
  };
  experiences: {
    kicker: string;
    title: string;
    subtitle: string;
    inquiryCta: string;
    arrivalTipTitle: string;
    arrivalTipBody: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    replaceableNotice: string;
    categories: Record<GalleryCategory, string>;
    closeLightbox: string;
    previous: string;
    next: string;
  };
  reviews: {
    kicker: string;
    title: string;
    subtitle: string;
    integrityTitle: string;
    integrityBody: string;
    platformsTitle: string;
    openPlatform: string;
    ownerSlotTitle: string;
    ownerSlotNote: string;
    formTitle: string;
    formSubtitle: string;
    formName: string;
    formStayDate: string;
    formMessage: string;
    formSubmit: string;
    formSuccess: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappButton: string;
    officialSiteLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    emailInputLabel: string;
    phoneInputLabel: string;
    arrivalLabel: string;
    departureLabel: string;
    messageLabel: string;
    submitButton: string;
    successTitle: string;
    successMessage: string;
    errorMessage: string;
    mapTitle: string;
    openInGoogleMaps: string;
    directionsTitle: string;
    gpsLabel: string;
    plusCodeLabel: string;
  };
  footer: {
    tagline: string;
    exploreTitle: string;
    contactTitle: string;
    stayTitle: string;
    bookDirect: string;
    copyright: string;
    officialLink: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      rooms: 'Chambres',
      restaurant: 'Restaurant',
      experiences: 'Expériences',
      gallery: 'Galerie',
      reviews: 'Avis',
      contact: 'Contact',
      bookNow: 'Réserver',
      menu: 'Menu',
      close: 'Fermer',
    },
    seo: {
      home: {
        title: "Chez Ichou – Maison d'hôtes Gorges du Dadès | Boumalne Dadès",
        description:
          "Séjournez à Chez Ichou à Ait Oudinar, maison d'hôtes au cœur de la Vallée du Dadès. 10 chambres paisibles, restaurant marocain, terrasse et piscine.",
      },
      about: {
        title: "À propos de Chez Ichou – Hospitalité dans la Vallée du Dadès",
        description:
          "Découvrez l'atmosphère authentique, l'hospitalité marocaine et le cadre naturel paisible de Chez Ichou à Ait Oudinar, Boumalne Dadès.",
      },
      rooms: {
        title: "Nos 10 Chambres – Chez Ichou | Hébergement Boumalne Dadès",
        description:
          "Explorez les 10 chambres de Chez Ichou dans les Gorges du Dadès : salle de bain privée, climatisation, chauffage et sérénité au cœur du Maroc.",
      },
      'room-detail': {
        title: "Détail de la Chambre – Chez Ichou | Vallée du Dadès",
        description:
          "Informations détaillées, équipements et demande de réservation directe pour votre séjour à Chez Ichou, Ait Oudinar.",
      },
      restaurant: {
        title: "Restaurant & Gastronomie Marocaine – Chez Ichou Dadès",
        description:
          "Savourez une cuisine marocaine authentique à Chez Ichou : petit-déjeuner traditionnel, déjeuner et dîner face aux montagnes du Dadès.",
      },
      experiences: {
        title: "Expériences & Gorges du Dadès – Chez Ichou Ait Oudinar",
        description:
          "Explorez les Gorges du Dadès, les Pattes de Singe, les randonnées en montagne et les villages amazighs depuis Chez Ichou.",
      },
      gallery: {
        title: "Galerie Photos – Chez Ichou | Vallée & Gorges du Dadès",
        description:
          "Parcourez notre galerie : chambres, extérieurs, restaurant, piscine, terrasse et paysages spectaculaires de la Vallée du Dadès.",
      },
      reviews: {
        title: "Avis Voyageurs – Chez Ichou | Maison d'hôtes Dadès Maroc",
        description:
          "Consultez les avis authentiques des voyageurs sur Google, TripAdvisor et Booking.com à propos de leur séjour à Chez Ichou.",
      },
      contact: {
        title: "Contact & Accès – Chez Ichou | Ait Oudinar, Boumalne Dadès",
        description:
          "Contactez Chez Ichou à Ait Oudinar, Boumalne Dadès 45150 : téléphone, email, WhatsApp, carte Google Maps et demande de réservation.",
      },
    },
    hero: {
      locationLine: 'Ait Oudinar · Boumalne Dadès · Maroc',
      headline: 'Une Évasion Authentique au Cœur de la Vallée du Dadès',
      subtitle:
        'Découvrez la beauté du Maroc à travers une hospitalité authentique, un hébergement paisible et des expériences de montagne inoubliables.',
      ctaRooms: 'Découvrir Nos Chambres',
      ctaBook: 'Réserver Votre Séjour',
      scrollHint: 'Explorer la maison',
    },
    bookingBar: {
      checkIn: 'Arrivée',
      checkOut: 'Départ',
      guests: 'Voyageurs',
      guestSingular: 'voyageur',
      guestPlural: 'voyageurs',
      roomSelect: 'Chambre souhaitée',
      anyRoom: 'Toute chambre disponible',
      submit: 'Demander une réservation',
      pmsReadyNote: 'Réservation directe sans intermédiaire · Confirmation par l’établissement',
    },
    bookingModal: {
      title: 'Demande de Réservation Directe',
      subtitle: 'Indiquez vos dates souhaitées pour recevoir une confirmation personnalisée de Chez Ichou.',
      pmsBannerTitle: 'Moteur de réservation prêt pour connexion PMS',
      pmsBannerDesc:
        'En l’absence de moteur de disponibilité en temps réel connecté, votre demande est transmise directement à l’établissement sans aucune disponibilité simulée.',
      guestName: 'Nom complet',
      guestEmail: 'Adresse e-mail',
      guestPhone: 'Téléphone / WhatsApp',
      specialRequests: 'Précisions (heure d’arrivée, régime alimentaire, chambre)',
      confirmRequest: 'Préparer ma demande',
      whatsappDirect: 'Envoyer via WhatsApp',
      emailDirect: 'Envoyer par E-mail',
      successTitle: 'Votre demande est prête à être envoyée',
      successBody:
        'Choisissez votre canal préféré ci-dessous pour transmettre immédiatement vos dates à la réception de Chez Ichou.',
      sendViaWhatsapp: 'Finaliser sur WhatsApp (+212 6 73 42 94 63)',
      newRequest: 'Modifier la demande',
      validationDateError: 'Veuillez sélectionner une date de départ postérieure à la date d’arrivée.',
      validationContactError: 'Veuillez renseigner votre nom complet et un moyen de contact valide.',
    },
    home: {
      introKicker: 'Bienvenue à Ait Oudinar',
      introTitle: 'Une maison d’hôtes paisible face aux falaises du Dadès',
      introBody1:
        'Nichée à Ait Oudinar au cœur des Gorges du Dadès, Chez Ichou invite à ralentir le rythme. Loin de l’agitation urbaine, la maison offre un refuge calme où l’architecture marocaine dialogue avec la lumière changeante des montagnes.',
      introBody2:
        'Avec 10 chambres confortables, une table généreuse et des terrasses ouvertes sur la vallée, chaque séjour s’articule autour d’un accueil chaleureux et sincère.',
      introLink: 'Découvrir l’esprit de Chez Ichou',
      roomsKicker: 'Hébergement · 10 Chambres',
      roomsTitle: 'Sérénité & Confort en Montagne',
      roomsSubtitle:
        'Chaque chambre associe atmosphère traditionnelle et équipements essentiels : salle de bain privée, climatisation et chauffage.',
      viewAllRooms: 'Voir les 10 chambres',
      diningKicker: 'Table d’hôtes & Restaurant',
      diningTitle: 'La Cuisine Marocaine dans Toute son Authenticité',
      diningBody:
        'Du petit-déjeuner servi face à la vallée jusqu’au dîner préparé avec soin après votre journée d’exploration, notre restaurant met à l’honneur les saveurs locales du Maroc.',
      diningCta: 'Découvrir le restaurant',
      expKicker: 'Vallée & Gorges du Dadès',
      expTitle: 'Des Expériences Sculptées par la Nature',
      expSubtitle:
        'Depuis Ait Oudinar, explorez les formations rocheuses des Pattes de Singe, les sentiers du Haut Atlas et les villages amazighs.',
      expCta: 'Toutes les expériences',
      galleryKicker: 'Atmosphère & Paysages',
      galleryTitle: 'Regards sur le Dadès',
      galleryCta: 'Ouvrir la galerie complète',
      reviewsKicker: 'Paroles de Voyageurs',
      reviewsTitle: 'Avis Vérifiés sur les Plateformes Officielles',
      reviewsBody:
        'Par souci d’authenticité, nous publions uniquement les retours réels de nos hôtes et vous invitons à consulter les avis vérifiés directement sur les plateformes officielles.',
      reviewsCta: 'Voir les plateformes d’avis',
      locationKicker: 'Localisation & Accès',
      locationTitle: 'Ait Oudinar, Boumalne Dadès',
      locationBody:
        'Située dans la Vallée du Dadès (code postal 45150), notre maison d’hôtes est facilement joignable par téléphone ou WhatsApp pour organiser votre arrivée.',
      locationCta: 'Page contact complète',
      footerCtaKicker: 'Séjour Direct',
      footerCtaTitle: 'Préparez Votre Parenthèse dans les Gorges du Dadès',
      footerCtaBody:
        'Échangez directement avec notre équipe pour confirmer vos dates, votre chambre et vos repas à votre arrivée.',
      footerCtaButton: 'Réserver Votre Séjour',
    },
    about: {
      kicker: 'Notre Esprit',
      title: 'L’Art de l’Accueil au Cœur du Dadès',
      lead: 'Chez Ichou est une maison d’hôtes pensée pour les voyageurs en quête de calme, de nature préservée et de rencontres sincères au Maroc.',
      pillars: [
        {
          number: '01',
          title: 'Hospitalité Marocaine Authentique',
          body: 'Chaque voyageur est accueilli avec attention et bienveillance, dans une atmosphère familiale et respectueuse du rythme de chacun.',
        },
        {
          number: '02',
          title: 'Cadre Naturel d’Exception',
          body: 'Entourée par les formations rocheuses et les jardins verdoyants de la Vallée du Dadès, la propriété offre un contact direct avec la montagne.',
        },
        {
          number: '03',
          title: 'Repos & Sérénité',
          body: 'Avec seulement 10 chambres, l’échelle intimiste de Chez Ichou garantit calme, intimité et confort tout au long de l’année.',
        },
      ],
      landscapeTitle: 'Ait Oudinar & la Beauté des Gorges du Dadès',
      landscapeBody:
        'La lumière du matin sur les falaises ocre, la fraîcheur des terrasses et la cuisine maison composent une expérience simple et vraie, fidèle à l’identité de la région de Boumalne Dadès.',
      ctaRooms: 'Explorer nos chambres',
      ctaContact: 'Nous contacter',
    },
    rooms: {
      kicker: '10 Chambres de Charme',
      title: 'Hébergement à Chez Ichou',
      subtitle:
        'Dix chambres paisibles équipées de tout le confort essentiel pour se reposer après la découverte des Gorges du Dadès.',
      editableNotice:
        'Structure prête pour la gestion hôtelière : les noms exacts, superficies, capacités et tarifs sont présentés sous forme de champs modifiables en attente de confirmation par la direction.',
      confirmedLabel: 'Équipements confirmés',
      amenityBath: 'Salle de bain privée',
      amenityAc: 'Climatisation',
      amenityHeating: 'Chauffage',
      amenityWifi: 'Wi-Fi inclus',
      amenityLinens: 'Linge en coton égyptien',
      amenitiesSectionTitle: 'Équipements & Services de la Maison',
      directBookNotice: 'Pour réserver, veuillez nous contacter directement · info@chezichou.com',
      occupancyLabel: 'Capacité maximale',
      bedLabel: 'Configuration des lits',
      sizeLabel: 'Surface',
      viewLabel: 'Vue & Balcon',
      rateLabel: 'Tarif indicatif',
      discoverRoom: 'Voir la chambre',
      bookThisRoom: 'Réserver cette chambre',
      backToRooms: 'Retour aux chambres',
      allAmenitiesTitle: 'Détails & Équipements',
      otherRoomsTitle: 'Découvrir d’autres chambres',
    },
    restaurant: {
      kicker: 'Gastronomie Marocaine',
      title: 'La Table de Chez Ichou',
      subtitle:
        'Une cuisine marocaine généreuse et authentique, servie du petit-déjeuner au dîner dans le calme de la vallée.',
      highlights: [
        {
          number: '01',
          title: 'Petit-déjeuner Traditionnel',
          body: 'Servi chaque matin pour bien débuter votre journée dans les Gorges du Dadès.',
        },
        {
          number: '02',
          title: 'Déjeuner & Dîner Marocains',
          body: 'Plats mijotés, tajines et recettes maison préparés avec des produits frais de la région.',
        },
        {
          number: '03',
          title: 'Expériences Culinaires',
          body: 'Moments de convivialité autour du thé à la menthe et des saveurs locales sur la terrasse.',
        },
      ],
      menuKicker: 'Carte Modifiable',
      menuTitle: 'Structure de la Carte du Restaurant',
      menuEditableNotice:
        'Conformément à notre charte d’exactitude, aucun plat ni tarif fictif n’est affiché : les lignes ci-dessous servent de gabarit prêt à être complété par le chef et la direction.',
      reserveTableCta: 'Réserver une table ou demi-pension',
    },
    experiences: {
      kicker: 'Découvertes Locales',
      title: 'Expériences dans la Vallée du Dadès',
      subtitle:
        'Explorez la géologie spectaculaire, les sentiers de montagne et la culture vivante autour d’Ait Oudinar.',
      inquiryCta: 'Organiser une expérience avec la maison',
      arrivalTipTitle: 'Conseil de séjour',
      arrivalTipBody:
        'Les routes sinueuses des Gorges du Dadès révèlent leurs plus belles couleurs en journée : nous vous recommandons de planifier votre arrivée avant le coucher du soleil et de nous prévenir en cas d’arrivée tardive.',
    },
    gallery: {
      kicker: 'Portfolio Visuel',
      title: 'Galerie de Chez Ichou & du Dadès',
      subtitle:
        'Découvrez les espaces de vie, l’architecture et les panoramas de la Vallée du Dadès par thématique.',
      replaceableNotice:
        'Visuels éditoriaux d’ambiance : chaque emplacement est conçu pour être remplacé directement par les photographies officielles de Chez Ichou.',
      categories: {
        all: 'Tout voir',
        rooms: 'Chambres',
        exterior: 'Extérieurs',
        restaurant: 'Restaurant',
        pool: 'Piscine',
        terrace: 'Terrasse',
        valley: 'Vallée du Dadès',
        experiences: 'Expériences',
      },
      closeLightbox: 'Fermer l’aperçu',
      previous: 'Image précédente',
      next: 'Image suivante',
    },
    reviews: {
      kicker: 'Confiance & Transparence',
      title: 'Avis de Nos Voyageurs',
      subtitle:
        'Lisez uniquement des retours authentiques vérifiés sur les plateformes officielles de voyage.',
      integrityTitle: 'Politique Zéro Avis Fabriqué',
      integrityBody:
        'Chez Ichou ne publie aucune fausse note ni citation inventée. Vous pouvez consulter les évaluations réelles et récentes des voyageurs directement sur nos pages officielles ci-dessous.',
      platformsTitle: 'Plateformes d’Avis Officielles',
      openPlatform: 'Ouvrir les avis vérifiés',
      ownerSlotTitle: 'Espace Témoignages Certifiés (Prêt pour publication)',
      ownerSlotNote:
        'Cette zone éditoriale est prête à accueillir des citations de voyageurs dûment vérifiées et approuvées par la direction de Chez Ichou.',
      formTitle: 'Partager Votre Retour de Séjour',
      formSubtitle: 'Vous avez séjourné à Chez Ichou ? Transmettez votre témoignage à l’établissement.',
      formName: 'Votre nom',
      formStayDate: 'Période du séjour',
      formMessage: 'Votre message',
      formSubmit: 'Envoyer mon témoignage',
      formSuccess: 'Merci pour votre retour. Il a bien été préparé pour la direction de Chez Ichou.',
    },
    contact: {
      kicker: 'Nous Joindre',
      title: 'Contact & Localisation',
      subtitle:
        'Notre équipe à Ait Oudinar reste à votre écoute pour organiser votre séjour, vos repas ou vos excursions.',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone',
      emailLabel: 'E-mail',
      whatsappButton: 'Contacter sur WhatsApp',
      officialSiteLabel: 'Site officiel',
      formTitle: 'Envoyer un Message ou une Demande de Séjour',
      formSubtitle: 'Remplissez les informations ci-dessous pour nous écrire directement.',
      nameLabel: 'Nom complet',
      emailInputLabel: 'E-mail',
      phoneInputLabel: 'Téléphone',
      arrivalLabel: 'Date d’arrivée',
      departureLabel: 'Date de départ',
      messageLabel: 'Votre message',
      submitButton: 'Envoyer le message',
      successTitle: 'Message prêt et enregistré',
      successMessage:
        'Merci pour votre message. Vous pouvez également ouvrir votre messagerie ou WhatsApp ci-dessous pour une réponse prioritaire.',
      errorMessage: 'Veuillez vérifier votre nom, votre adresse e-mail et votre message.',
      mapTitle: 'Localisation à Ait Oudinar, Gorges du Dadès',
      openInGoogleMaps: 'Ouvrir dans Google Maps',
      directionsTitle: 'Itinéraire depuis Boumalne Dadès',
      gpsLabel: 'Coordonnées GPS',
      plusCodeLabel: 'Plus Code',
    },
    footer: {
      tagline: 'Maison d’hôtes authentique au cœur d’Ait Oudinar et de la Vallée du Dadès, Maroc.',
      exploreTitle: 'Découvrir',
      contactTitle: 'Coordonnées',
      stayTitle: 'Séjour Direct',
      bookDirect: 'Réserver en direct',
      copyright: '© Chez Ichou — Ait Oudinar, Boumalne Dadès, Maroc.',
      officialLink: 'Site officiel : www.chezichou.com',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      rooms: 'Rooms',
      restaurant: 'Restaurant',
      experiences: 'Experiences',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      bookNow: 'Book Stay',
      menu: 'Menu',
      close: 'Close',
    },
    seo: {
      home: {
        title: 'Chez Ichou – Boutique Guesthouse in Dades Valley | Morocco',
        description:
          'An authentic escape in the heart of Dades Valley. Stay at Chez Ichou in Ait Oudinar, Boumalne Dades: 10 peaceful rooms, Moroccan restaurant, terrace and pool.',
      },
      about: {
        title: 'About Chez Ichou – Authentic Hospitality in Dades Valley',
        description:
          'Discover Moroccan hospitality, peaceful atmosphere, and the breathtaking natural surroundings of Chez Ichou in Ait Oudinar, Dades Gorge.',
      },
      rooms: {
        title: '10 Guest Rooms – Chez Ichou | Accommodation in Boumalne Dades',
        description:
          'Explore all 10 guest rooms at Chez Ichou in Dades Valley, featuring private bathrooms, air conditioning, heating, and serene mountain character.',
      },
      'room-detail': {
        title: 'Room Details – Chez Ichou | Dades Gorge Guesthouse',
        description:
          'View room details, confirmed amenities, and direct booking inquiry for your stay at Chez Ichou in Ait Oudinar, Morocco.',
      },
      restaurant: {
        title: 'Moroccan Restaurant – Chez Ichou | Dades Valley Dining',
        description:
          'Experience authentic Moroccan cuisine at Chez Ichou: traditional daily breakfast, valley lunch, and warm evening dinners in Dades Gorge.',
      },
      experiences: {
        title: 'Dades Valley Experiences – Chez Ichou | Monkey Fingers & Hiking',
        description:
          'Explore Dades Gorges, Monkey Fingers rock formations, mountain trekking, and Berber villages from Chez Ichou in Ait Oudinar.',
      },
      gallery: {
        title: 'Photo Gallery – Chez Ichou | Dades Valley Guesthouse',
        description:
          'Explore visual highlights across rooms, exterior architecture, restaurant, swimming pool, panoramic terrace, and Dades Valley landscapes.',
      },
      reviews: {
        title: 'Guest Reviews – Chez Ichou | Verified Feedback Dades Valley',
        description:
          'Read genuine guest feedback for Chez Ichou directly on verified travel platforms including Google, TripAdvisor, and Booking.com.',
      },
      contact: {
        title: 'Contact & Location – Chez Ichou | Ait Oudinar, Boumalne Dades',
        description:
          'Reach Chez Ichou at Ait Oudinar, Boumalne Dadès 45150, Morocco. View our Google Map, WhatsApp contact, phone, email, and stay inquiry form.',
      },
    },
    hero: {
      locationLine: 'Ait Oudinar · Boumalne Dadès · Morocco',
      headline: 'An Authentic Escape in the Heart of Dades Valley',
      subtitle:
        'Discover the beauty of Morocco through authentic hospitality, peaceful accommodation and unforgettable mountain experiences.',
      ctaRooms: 'Discover Our Rooms',
      ctaBook: 'Book Your Stay',
      scrollHint: 'Explore the house',
    },
    bookingBar: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      guests: 'Guests',
      guestSingular: 'guest',
      guestPlural: 'guests',
      roomSelect: 'Room preference',
      anyRoom: 'Any available room',
      submit: 'Request Stay',
      pmsReadyNote: 'Direct booking inquiry · Confirmed directly by the guesthouse',
    },
    bookingModal: {
      title: 'Direct Booking Request',
      subtitle: 'Share your preferred dates to receive direct confirmation from Chez Ichou.',
      pmsBannerTitle: 'Booking Engine Integration Ready',
      pmsBannerDesc:
        'Until live PMS credentials are connected, your dates are sent directly to the guesthouse without simulating real-time room inventory.',
      guestName: 'Full Name',
      guestEmail: 'Email Address',
      guestPhone: 'Phone / WhatsApp',
      specialRequests: 'Notes (estimated arrival time, dietary needs, room preference)',
      confirmRequest: 'Prepare Booking Request',
      whatsappDirect: 'Send via WhatsApp',
      emailDirect: 'Send via Email',
      successTitle: 'Your booking inquiry is ready',
      successBody:
        'Select your preferred channel below to send your stay details directly to the Chez Ichou reception.',
      sendViaWhatsapp: 'Complete on WhatsApp (+212 6 73 42 94 63)',
      newRequest: 'Edit Request',
      validationDateError: 'Please choose a departure date after your arrival date.',
      validationContactError: 'Please provide your full name and valid contact details.',
    },
    home: {
      introKicker: 'Welcome to Ait Oudinar',
      introTitle: 'A tranquil guesthouse framed by the cliffs of Dades Gorge',
      introBody1:
        'Set in Ait Oudinar in the heart of Dades Valley, Chez Ichou is a calm mountain retreat shaped by warm Moroccan hospitality and unhurried days.',
      introBody2:
        'With 10 peaceful rooms, home-cooked Moroccan dining, and panoramic terraces overlooking the valley, every stay centers on genuine care and quiet comfort.',
      introLink: 'Read our story',
      roomsKicker: 'Accommodation · 10 Rooms',
      roomsTitle: 'Peaceful Mountain Sanctuary',
      roomsSubtitle:
        'All ten rooms feature private bathrooms, air conditioning, heating, and serene natural tones.',
      viewAllRooms: 'Explore all 10 rooms',
      diningKicker: 'Moroccan Gastronomy',
      diningTitle: 'Fresh Flavors of the Valley',
      diningBody:
        'From morning breakfast overlooking the canyon to comforting Moroccan dinners after your excursions, our kitchen honors regional ingredients and hospitality.',
      diningCta: 'Explore the restaurant',
      expKicker: 'Dades Valley & Gorges',
      expTitle: 'Experiences Shaped by Landscape',
      expSubtitle:
        'Step out from Ait Oudinar to explore Monkey Fingers formations, mountain trails, and traditional Berber villages.',
      expCta: 'See all experiences',
      galleryKicker: 'Visual Journal',
      galleryTitle: 'Moments in Dades Valley',
      galleryCta: 'View full gallery',
      reviewsKicker: 'Verified Voices',
      reviewsTitle: 'Genuine Guest Feedback Only',
      reviewsBody:
        'We never fabricate ratings or quotes. Explore real traveler reviews directly on trusted external platforms.',
      reviewsCta: 'Visit official review platforms',
      locationKicker: 'Location & Contact',
      locationTitle: 'Ait Oudinar, Boumalne Dadès',
      locationBody:
        'Located in Dades Valley (45150, Morocco). Reach us directly by phone, email, or WhatsApp to coordinate your stay.',
      locationCta: 'Open contact & map',
      footerCtaKicker: 'Direct Reservations',
      footerCtaTitle: 'Plan Your Stay in Dades Valley',
      footerCtaBody:
        'Connect directly with Chez Ichou to arrange your room, evening dinner, and valley arrival.',
      footerCtaButton: 'Book Your Stay',
    },
    about: {
      kicker: 'Our Philosophy',
      title: 'Authentic Moroccan Hospitality in Dades Valley',
      lead: 'Chez Ichou is an intimate mountain guesthouse designed for travelers seeking stillness, natural beauty, and warm personal welcome in Morocco.',
      pillars: [
        {
          number: '01',
          title: 'Moroccan Hospitality',
          body: 'Attentive, sincere care from arrival to departure, honoring the warmth of traditional Moroccan hosting.',
        },
        {
          number: '02',
          title: 'Natural Surroundings',
          body: 'Positioned amid the dramatic red rock formations and green river valley of Ait Oudinar.',
        },
        {
          number: '03',
          title: 'Peaceful Accommodation',
          body: 'An intimate 10-room scale that preserves quiet mornings, starry nights, and restorative rest.',
        },
      ],
      landscapeTitle: 'The Timeless Beauty of Dades Valley',
      landscapeBody:
        'Morning light across the canyon walls, quiet terrace afternoons, and nourishing local meals define the atmosphere of Chez Ichou.',
      ctaRooms: 'Discover our rooms',
      ctaContact: 'Get in touch',
    },
    rooms: {
      kicker: '10 Guest Rooms',
      title: 'Rooms & Accommodation',
      subtitle:
        'Ten tranquil rooms designed for restful nights in Dades Gorge, each equipped with private bathroom, air conditioning, and heating.',
      editableNotice:
        'Owner-editable catalog: exact room names, room sizes, occupancy limits, and seasonal rates use editable placeholders until confirmed by the property.',
      confirmedLabel: 'Confirmed Amenities',
      amenityBath: 'Private En-suite Bathroom',
      amenityAc: 'Air Conditioning',
      amenityHeating: 'Heating',
      amenityWifi: 'Wi-Fi Included',
      amenityLinens: 'Egyptian Cotton Linens',
      amenitiesSectionTitle: 'Property Amenities & Services',
      directBookNotice: 'To book please contact us directly · info@chezichou.com',
      occupancyLabel: 'Max Occupancy',
      bedLabel: 'Bed Configuration',
      sizeLabel: 'Room Size',
      viewLabel: 'View & Balcony',
      rateLabel: 'Nightly Rate',
      discoverRoom: 'Room details',
      bookThisRoom: 'Book This Room',
      backToRooms: 'Back to all rooms',
      allAmenitiesTitle: 'Specifications & Amenities',
      otherRoomsTitle: 'Explore other rooms',
    },
    restaurant: {
      kicker: 'Culinary Table',
      title: 'Restaurant & Moroccan Gastronomy',
      subtitle:
        'Authentic Moroccan home cooking prepared fresh daily for breakfast, lunch, and evening dinner.',
      highlights: [
        {
          number: '01',
          title: 'Traditional Breakfast',
          body: 'Served daily to start your morning gently in the valley.',
        },
        {
          number: '02',
          title: 'Valley Lunch & Dinner',
          body: 'Wholesome Moroccan dishes crafted with regional seasonal produce.',
        },
        {
          number: '03',
          title: 'Culinary Hospitality',
          body: 'Warm mint tea moments and local food traditions shared on the terrace.',
        },
      ],
      menuKicker: 'Editable Menu',
      menuTitle: 'Menu Structure & Placeholders',
      menuEditableNotice:
        'To maintain strict accuracy, no dishes or prices are invented. Each line below is an editable placeholder ready for the property’s confirmed menu.',
      reserveTableCta: 'Inquire about dining & half-board',
    },
    experiences: {
      kicker: 'Around Ait Oudinar',
      title: 'Experiences & Activities',
      subtitle:
        'Immerse yourself in the geology, mountain trails, and cultural heritage of Dades Valley and Dades Gorges.',
      inquiryCta: 'Coordinate an excursion',
      arrivalTipTitle: 'Arrival Guidance',
      arrivalTipBody:
        'Mountain roads through Dades Gorge are best experienced in daylight. We recommend arriving before sunset and sharing your estimated arrival time with our team.',
    },
    gallery: {
      kicker: 'Photography',
      title: 'Chez Ichou & Dades Valley Gallery',
      subtitle:
        'Browse views across our rooms, architecture, restaurant, swimming pool, terrace, and surrounding gorges.',
      replaceableNotice:
        'Atmosphere & destination visuals: every frame is structured for effortless replacement with official Chez Ichou property photography.',
      categories: {
        all: 'All Photos',
        rooms: 'Rooms',
        exterior: 'Exterior',
        restaurant: 'Restaurant',
        pool: 'Swimming Pool',
        terrace: 'Terrace',
        valley: 'Dades Valley',
        experiences: 'Experiences',
      },
      closeLightbox: 'Close preview',
      previous: 'Previous photo',
      next: 'Next photo',
    },
    reviews: {
      kicker: 'Guest Voices',
      title: 'Verified Reviews & Feedback',
      subtitle:
        'Authentic impressions from travelers who stayed at Chez Ichou, linked directly to official review platforms.',
      integrityTitle: 'Verified Authenticity Standard',
      integrityBody:
        'We never fabricate guest quotes or star ratings. Follow the official links below to read genuine, unedited traveler feedback across independent platforms.',
      platformsTitle: 'Official Review Platforms',
      openPlatform: 'Read reviews on platform',
      ownerSlotTitle: 'Curated Guest Testimonials (Owner-Editable Slot)',
      ownerSlotNote:
        'Ready for verified guest quotes approved directly by the property owner.',
      formTitle: 'Share Your Stay Experience',
      formSubtitle: 'Stayed with us recently? Send your personal feedback directly to Chez Ichou.',
      formName: 'Your Name',
      formStayDate: 'Dates of Stay',
      formMessage: 'Your Experience',
      formSubmit: 'Submit Feedback',
      formSuccess: 'Thank you. Your feedback message has been prepared for the Chez Ichou team.',
    },
    contact: {
      kicker: 'Direct Contact',
      title: 'Contact & Location',
      subtitle:
        'Reach our team in Ait Oudinar for room inquiries, arrival coordination, or valley guidance.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      whatsappButton: 'Message on WhatsApp',
      officialSiteLabel: 'Official Website',
      formTitle: 'Send an Inquiry',
      formSubtitle: 'Complete the form below with your travel dates and message.',
      nameLabel: 'Full Name',
      emailInputLabel: 'Email',
      phoneInputLabel: 'Phone',
      arrivalLabel: 'Arrival Date',
      departureLabel: 'Departure Date',
      messageLabel: 'Message',
      submitButton: 'Send Inquiry',
      successTitle: 'Inquiry prepared successfully',
      successMessage:
        'Thank you for reaching out to Chez Ichou. You can also send this inquiry instantly via WhatsApp or your email app below.',
      errorMessage: 'Please check your full name, email address, and message.',
      mapTitle: 'Map — Ait Oudinar, Boumalne Dadès',
      openInGoogleMaps: 'Open in Google Maps',
      directionsTitle: 'Directions from Boumalne Dadès',
      gpsLabel: 'GPS Coordinates',
      plusCodeLabel: 'Plus Code',
    },
    footer: {
      tagline: 'Boutique Moroccan guesthouse nestled in Ait Oudinar, Dades Valley & Dades Gorges.',
      exploreTitle: 'Explore',
      contactTitle: 'Contact',
      stayTitle: 'Direct Booking',
      bookDirect: 'Request a Stay',
      copyright: '© Chez Ichou — Ait Oudinar, Boumalne Dadès 45150, Morocco.',
      officialLink: 'Official site: www.chezichou.com',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      rooms: 'الغرف',
      restaurant: 'المطعم',
      experiences: 'التجارب',
      gallery: 'المعرض',
      reviews: 'الآراء',
      contact: 'اتصل بنا',
      bookNow: 'احجز الآن',
      menu: 'القائمة',
      close: 'إغلاق',
    },
    seo: {
      home: {
        title: 'دار شي إيشو – دار ضيافة فاخرة في وادي دادس | المغرب',
        description:
          'ملاذ أصيل في قلب وادي دادس بأيت أودينار، بومالن دادس. 10 غرف هادئة، مطعم مغربي أصيل، شرفة بانورامية ومسبح.',
      },
      about: {
        title: 'عن دار شي إيشو – الضيافة المغربية في وادي دادس',
        description:
          'تعرّف على أجواء الضيافة المغربية الأصيلة والطبيعة الخلابة والهدوء في دار شي إيشو بأيت أودينار.',
      },
      rooms: {
        title: 'الغرف والإقامة – دار شي إيشو | بومالن دادس',
        description:
          'استكشف الغرف العشر في دار شي إيشو بمضيق دادس: حمام خاص، تكييف، تدفئة وراحة هادئة.',
      },
      'room-detail': {
        title: 'تفاصيل الغرفة – دار شي إيشو | وادي دادس',
        description: 'مواصفات الغرفة والمرافق المؤكدة وطلب الحجز المباشر لإقامتك في دار شي إيشو.',
      },
      restaurant: {
        title: 'المطعم والمطبخ المغربي – دار شي إيشو دادس',
        description:
          'استمتع بالمأكولات المغربية الأصيلة في دار شي إيشو: إفطار تقليدي، غداء وعشاء بإطلالة على جبال دادس.',
      },
      experiences: {
        title: 'تجارب وأنشطة وادي دادس – دار شي إيشو',
        description:
          'اكتشف مضيق دادس، صخور أصابع القرد، مسارات المشي الجبلي والقرى الأمازيغية انطلاقاً من دار شي إيشو.',
      },
      gallery: {
        title: 'معرض الصور – دار شي إيشو | وادي دادس',
        description: 'شاهد صور الغرف، المرافق الخارجية، المطعم، المسبح، الشرفة ومناظر وادي دادس.',
      },
      reviews: {
        title: 'آراء الضيوف – دار شي إيشو | وادي دادس',
        description: 'اطّلع على التقييمات الحقيقية للنزلاء عبر المنصات الرسمية لدار شي إيشو.',
      },
      contact: {
        title: 'التواصل والموقع – دار شي إيشو | أيت أودينار، بومالن دادس',
        description:
          'تواصل مع دار شي إيشو في أيت أودينار، بومالن دادس 45150 عبر الهاتف أو واتساب أو البريد الإلكتروني وخريطة Google Maps.',
      },
    },
    hero: {
      locationLine: 'أيت أودينار · بومالن دادس · المغرب',
      headline: 'ملاذ أصيل في قلب وادي دادس',
      subtitle:
        'اكتشف جمال المغرب من خلال الضيافة الأصيلة والإقامة الهادئة وتجارب الجبال التي لا تُنسى.',
      ctaRooms: 'اكتشف غرفنا',
      ctaBook: 'احجز إقامتك',
      scrollHint: 'استكشف الدار',
    },
    bookingBar: {
      checkIn: 'تاريخ الوصول',
      checkOut: 'تاريخ المغادرة',
      guests: 'الضيوف',
      guestSingular: 'ضيف',
      guestPlural: 'ضيوف',
      roomSelect: 'الغرفة المفضلة',
      anyRoom: 'أي غرفة متاحة',
      submit: 'طلب الحجز',
      pmsReadyNote: 'حجز مباشر مع الدار · تأكيد شخصي من الإدارة',
    },
    bookingModal: {
      title: 'طلب حجز مباشر',
      subtitle: 'أدخل تواريخ إقامتك المفضلة للحصول على تأكيد مباشر من دار شي إيشو.',
      pmsBannerTitle: 'جاهز للربط مع نظام الحجز الفندقي (PMS)',
      pmsBannerDesc:
        'عند عدم ربط نظام التوفر الفوري، يُرسل طلبك مباشرة إلى إدارة الدار دون محاكاة أي توفر وهمي.',
      guestName: 'الاسم الكامل',
      guestEmail: 'البريد الإلكتروني',
      guestPhone: 'رقم الهاتف / واتساب',
      specialRequests: 'ملاحظات (وقت الوصول، تفضيلات الطعام أو الغرفة)',
      confirmRequest: 'تجهيز طلب الحجز',
      whatsappDirect: 'إرسال عبر واتساب',
      emailDirect: 'إرسال عبر البريد',
      successTitle: 'طلب الحجز جاهز للإرسال',
      successBody: 'اختر وسيلة التواصل المناسبة أدناه لإرسال تفاصيل إقامتك مباشرة إلى استقبال دار شي إيشو.',
      sendViaWhatsapp: 'إتمام الطلب عبر واتساب (+212 6 73 42 94 63)',
      newRequest: 'تعديل الطلب',
      validationDateError: 'يرجى اختيار تاريخ مغادرة بعد تاريخ الوصول.',
      validationContactError: 'يرجى إدخال الاسم الكامل وبيانات تواصل صحيحة.',
    },
    home: {
      introKicker: 'مرحباً بكم في أيت أودينار',
      introTitle: 'دار ضيافة هادئة تحتضنها منحدرات مضيق دادس',
      introBody1:
        'تقع دار شي إيشو في أيت أودينار بقلب وادي دادس، وتمنح ضيوفها ملاذاً جبلياً يجمع بين دفء الضيافة المغربية وسكينة الطبيعة.',
      introBody2:
        'بـ 10 غرف مريحة ومطعم يقدم نكهات مغربية أصيلة وشرفات مطلة على الوادي، صُممت كل إقامة لتكون تجربة مريحة وصادقة.',
      introLink: 'اكتشف قصة الدار',
      roomsKicker: 'الإقامة · 10 غرف',
      roomsTitle: 'سكينة وراحة في أحضان الجبال',
      roomsSubtitle: 'جميع الغرف العشر مزودة بحمام خاص وتكييف وتدفئة بتصميم هادئ وأصيل.',
      viewAllRooms: 'عرض جميع الغرف العشر',
      diningKicker: 'المطعم والضيافة',
      diningTitle: 'المطبخ المغربي بأصالته الكاملة',
      diningBody:
        'من الإفطار الصباحي بإطلالة الوادي إلى وجبات الغداء والعشاء المغربية الدافئة، يحتفي مطبخنا بالمكونات المحلية الطازجة.',
      diningCta: 'استكشف المطعم',
      expKicker: 'وادي ومضيق دادس',
      expTitle: 'تجارب تنسجها طبيعة الوادي',
      expSubtitle:
        'انطلق من أيت أودينار لاستكشاف صخور أصابع القرد، ومسارات الأطلس الكبير، والقرى الأمازيغية.',
      expCta: 'عرض جميع التجارب',
      galleryKicker: 'عدسة دادس',
      galleryTitle: 'لمحات من المكان والطبيعة',
      galleryCta: 'فتح المعرض الكامل',
      reviewsKicker: 'آراء حقيقية',
      reviewsTitle: 'تقييمات موثوقة عبر المنصات الرسمية',
      reviewsBody:
        'حرصاً على المصداقية، لا نعرض أي تقييمات مصطنعة، وندعوكم لقراءة آراء المسافرين الحقيقية عبر المنصات الرسمية.',
      reviewsCta: 'زيارة منصات التقييم',
      locationKicker: 'الموقع والتواصل',
      locationTitle: 'أيت أودينار، بومالن دادس',
      locationBody:
        'نرحب بكم في وادي دادس (الرمز البريدي 45150، المغرب). تواصلوا معنا عبر الهاتف أو واتساب لتنسيق وصولكم.',
      locationCta: 'صفحة التواصل والخريطة',
      footerCtaKicker: 'حجز مباشر',
      footerCtaTitle: 'خطط لإقامتك القادمة في وادي دادس',
      footerCtaBody: 'تواصل مباشرة مع فريق دار شي إيشو لتأكيد التواريخ والغرفة ووجبة العشاء.',
      footerCtaButton: 'احجز إقامتك',
    },
    about: {
      kicker: 'هويتنا',
      title: 'فن الضيافة المغربية في قلب دادس',
      lead: 'دار شي إيشو دار ضيافة هادئة صُممت للمسافرين الباحثين عن السكينة وجمال الطبيعة والترحيب الصادق في المغرب.',
      pillars: [
        {
          number: '01',
          title: 'ضيافة مغربية أصيلة',
          body: 'ترحيب صادق وعناية شخصية بكل ضيف منذ لحظة الوصول وحتى المغادرة.',
        },
        {
          number: '02',
          title: 'محيط طبيعي فريد',
          body: 'موقع استثنائي وسط التكوينات الصخرية الحمراء وبساتين النخيل في أيت أودينار.',
        },
        {
          number: '03',
          title: 'إقامة هادئة ومريحة',
          body: 'طاقة استيعابية حميمية من 10 غرف تضمن الهدوء والخصوصية والراحة التامة.',
        },
      ],
      landscapeTitle: 'سحر أيت أودينار ومضيق دادس',
      landscapeBody:
        'ضوء الصباح على المنحدرات الصخرية، وجلسات الشرفة الهادئة، والمأكولات المنزلية الطازجة تصنع تجربة إقامة متكاملة.',
      ctaRooms: 'تصفح الغرف',
      ctaContact: 'تواصل معنا',
    },
    rooms: {
      kicker: '10 غرف ضيافة',
      title: 'الغرف والإقامة',
      subtitle: 'عشر غرف هادئة في مضيق دادس، مجهزة بحمام خاص وتكييف وتدفئة لراحة تامة في كل الفصول.',
      editableNotice:
        'نموذج قابل للتعديل من المالك: الأسماء الدقيقة والمساحات والسعات والأسعار موضوعة كخانات قابلة للتحديث فور تأكيدها من الإدارة.',
      confirmedLabel: 'المرافق المؤكدة',
      amenityBath: 'حمام خاص',
      amenityAc: 'تكييف هواء',
      amenityHeating: 'تدفئة',
      amenityWifi: 'واي فاي مجاني',
      amenityLinens: 'أغطية من القطن المصري',
      amenitiesSectionTitle: 'المرافق والخدمات المتوفرة',
      directBookNotice: 'للحجز يرجى التواصل معنا مباشرة · info@chezichou.com',
      occupancyLabel: 'السعة القصوى',
      bedLabel: 'ترتيب الأسرّة',
      sizeLabel: 'المساحة',
      viewLabel: 'الإطلالة والشرفة',
      rateLabel: 'السعر التقديري',
      discoverRoom: 'تفاصيل الغرفة',
      bookThisRoom: 'احجز هذه الغرفة',
      backToRooms: 'العودة إلى الغرف',
      allAmenitiesTitle: 'المواصفات والمرافق',
      otherRoomsTitle: 'اكتشف غرفاً أخرى',
    },
    restaurant: {
      kicker: 'المطبخ المغربي',
      title: 'مطعم دار شي إيشو',
      subtitle: 'مأكولات مغربية منزلية أصيلة تُحضّر يومياً لوجبات الإفطار والغداء والعشاء.',
      highlights: [
        {
          number: '01',
          title: 'إفطار تقليدي',
          body: 'يُقدّم كل صباح في أجواء هادئة قبل انطلاق رحلتك في الوادي.',
        },
        {
          number: '02',
          title: 'غداء وعشاء مغربي',
          body: 'أطباق تقليدية وطواجن محضّرة بعناية من منتجات المنطقة.',
        },
        {
          number: '03',
          title: 'تجارب الطهي المحلي',
          body: 'لحظات ضيافة دافئة حول الشاي بالنعناع والنكهات المحلية.',
        },
      ],
      menuKicker: 'قائمة قابلة للتعديل',
      menuTitle: 'هيكلة قائمة المطعم',
      menuEditableNotice:
        'التزاماً بالدقة الكاملة، لا يتم عرض أطباق أو أسعار مفبركة؛ هذه الخانات مهيأة لإدراج القائمة الرسمية والأسعار من قِبل الإدارة.',
      reserveTableCta: 'استفسر عن الوجبات وحجز الطاولة',
    },
    experiences: {
      kicker: 'حول أيت أودينار',
      title: 'التجارب والأنشطة',
      subtitle: 'اكتشف روعة التكوينات الصخرية، ومسارات الجبال، والتراث الأمازيغي في وادي دادس.',
      inquiryCta: 'نسّق جولة مع الدار',
      arrivalTipTitle: 'نصيحة للوصول',
      arrivalTipBody:
        'تتميز طرق مضيق دادس بمناظرها الخلابة نهاراً؛ ننصح بالوصول قبل غروب الشمس وإبلاغنا بموعد وصولكم المتوقع.',
    },
    gallery: {
      kicker: 'معرض الصور',
      title: 'صور دار شي إيشو ووادي دادس',
      subtitle: 'استعرض أجواء الغرف والمرافق والمطعم والمسبح والشرفة والمناظر الجبلية.',
      replaceableNotice:
        'صور تعبيرية للأجواء: كل موضع مُهيّأ للاستبدال المباشر بالصور الفوتوغرافية الرسمية لدار شي إيشو.',
      categories: {
        all: 'الكل',
        rooms: 'الغرف',
        exterior: 'المظهر الخارجي',
        restaurant: 'المطعم',
        pool: 'المسبح',
        terrace: 'الشرفة',
        valley: 'وادي دادس',
        experiences: 'التجارب',
      },
      closeLightbox: 'إغلاق العرض',
      previous: 'الصورة السابقة',
      next: 'الصورة التالية',
    },
    reviews: {
      kicker: 'شفافية تامة',
      title: 'آراء وتقييمات النزلاء',
      subtitle: 'نلتزم بعرض روابط التقييمات الحقيقية والموثقة على المنصات السياحية الرسمية فقط.',
      integrityTitle: 'ميثاق المصداقية',
      integrityBody:
        'لا نضيف أي تقييمات أو تعليقات مختلقة. يمكنكم الاطلاع على التقييمات الحقيقية للنزلاء مباشرة عبر الروابط الرسمية أدناه.',
      platformsTitle: 'منصات التقييم الرسمية',
      openPlatform: 'عرض التقييمات على المنصة',
      ownerSlotTitle: 'مساحة شهادات الضيوف المعتمدة (قابلة للتعديل)',
      ownerSlotNote: 'مخصصة لإضافة اقتباسات حقيقية وموثقة يعتمدها مالك الدار.',
      formTitle: 'شاركنا تجربتك',
      formSubtitle: 'هل أقمت في دار شي إيشو؟ يسعدنا تلقي انطباعك وملاحظاتك.',
      formName: 'الاسم',
      formStayDate: 'تاريخ الإقامة',
      formMessage: 'تجربتك',
      formSubmit: 'إرسال الانطباع',
      formSuccess: 'شكراً لك، تم تجهيز رسالتك لإرسالها إلى إدارة دار شي إيشو.',
    },
    contact: {
      kicker: 'تواصل معنا',
      title: 'الموقع ومعلومات التواصل',
      subtitle: 'فريقنا في أيت أودينار رهن إشارتكم لتنظيم إقامتكم أو الإجابة عن استفساراتكم.',
      addressLabel: 'العنوان',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      whatsappButton: 'تواصل عبر واتساب',
      officialSiteLabel: 'الموقع الرسمي',
      formTitle: 'أرسل استفساراً أو طلب إقامة',
      formSubtitle: 'املأ النموذج التالي بتواريخ السفر ورسالتك.',
      nameLabel: 'الاسم الكامل',
      emailInputLabel: 'البريد الإلكتروني',
      phoneInputLabel: 'الهاتف',
      arrivalLabel: 'تاريخ الوصول',
      departureLabel: 'تاريخ المغادرة',
      messageLabel: 'الرسالة',
      submitButton: 'إرسال الرسالة',
      successTitle: 'تم تجهيز رسالتك بنجاح',
      successMessage: 'شكراً لتواصلك مع دار شي إيشو. يمكنك أيضاً إرسالها فوراً عبر واتساب أو البريد الإلكتروني أدناه.',
      errorMessage: 'يرجى التحقق من الاسم والبريد الإلكتروني والرسالة.',
      mapTitle: 'الخريطة — أيت أودينار، بومالن دادس',
      openInGoogleMaps: 'فتح في خرائط Google',
      directionsTitle: 'مسار الوصول من بومالن دادس',
      gpsLabel: 'إحداثيات GPS',
      plusCodeLabel: 'رمز Plus Code',
    },
    footer: {
      tagline: 'دار ضيافة مغربية أصيلة في أيت أودينار، وادي ومضيق دادس، المغرب.',
      exploreTitle: 'استكشف',
      contactTitle: 'التواصل',
      stayTitle: 'الحجز المباشر',
      bookDirect: 'طلب حجز',
      copyright: '© دار شي إيشو — أيت أودينار، بومالن دادس 45150، المغرب.',
      officialLink: 'الموقع الرسمي: www.chezichou.com',
    },
  },
};
