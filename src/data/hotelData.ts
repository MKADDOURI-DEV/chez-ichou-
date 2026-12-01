import {
  ExperienceItem,
  GalleryCategory,
  MenuCategory,
  ReviewPlatformLink,
  RoomData,
} from '../types';

export const PROPERTY_INFO = {
  name: 'Chez Ichou',
  tagline: {
    fr: 'Maison d’hôtes dans les Gorges du Dadès',
    en: 'Guesthouse in Dades Gorges',
    ar: 'دار ضيافة في مضيق دادس',
  },
  officialWebsite: 'https://www.chezichou.com/',
  address: 'Ait Oudinar, 23 Km de Boumalne Dades, Dades Gorge 45150, Morocco',
  phoneDisplay: '+212 6 73 42 94 63',
  phoneHref: 'tel:+212673429463',
  whatsappHref: 'https://wa.me/212673429463',
  email: 'info@chezichou.com',
  totalRooms: 10,
  gps: {
    lat: 31.49441,
    lng: -5.950759,
    display: '31.494410, -5.950759',
  },
  plusCode: 'F2VX+QM4 Aït Aïssi, Morocco',
  directions: {
    fr: [
      'Suivre la N10 jusqu’aux Gorges du Dadès / R704 à Boumalne Dadès',
      'Au rond-point, sortir vers les Gorges du Dadès / R704',
      'Parcourir 22,9 km',
      'Chez Ichou se trouve sur votre droite',
    ],
    en: [
      'Follow N10 to Gorges du Dadès / R704 in Boumalne Dadès',
      'At the roundabout, exit onto Gorges du Dadès / R704',
      'Drive 22.9 km',
      'Chez Ichou is on your right',
    ],
    ar: [
      'اتبع الطريق الوطنية N10 نحو مضيق دادس / R704 في بومالن دادس',
      'عند المدار، اسلك المخرج نحو مضيق دادس / R704',
      'واصل السير لمسافة 22.9 كلم',
      'ستجد دار شي إيشو على يمينك',
    ],
  },
};

export const OFFICIAL_AMENITIES_AND_SERVICES = [
  {
    id: 'wifi',
    label: {
      fr: 'Wi-Fi inclus',
      en: 'Wi-Fi included',
      ar: 'واي فاي مجاني مشمول',
    },
  },
  {
    id: 'breakfast',
    label: {
      fr: 'Petit-déjeuner inclus',
      en: 'Breakfast included',
      ar: 'الإفطار مشمول',
    },
  },
  {
    id: 'restaurant',
    label: {
      fr: 'Restaurant sur place',
      en: 'On-site restaurant',
      ar: 'مطعم في الدار',
    },
  },
  {
    id: 'terrace',
    label: {
      fr: 'Terrasse sur le toit avec vue panoramique',
      en: 'Roof terrace with panoramic views',
      ar: 'شرفة على السطح بإطلالة بانورامية',
    },
  },
  {
    id: 'pool',
    label: {
      fr: 'Bassin / Piscine de rafraîchissement',
      en: 'Plunge pool',
      ar: 'مسبح للاستجمام',
    },
  },
  {
    id: 'fireplace',
    label: {
      fr: 'Cheminée intérieure',
      en: 'Fireplace',
      ar: 'مدفأة داخلية',
    },
  },
  {
    id: 'guides',
    label: {
      fr: 'Guides, activités et transport disponibles',
      en: 'Guides, activities & transport available',
      ar: 'مرشدون وأنشطة وخدمات نقل متوفرة',
    },
  },
];

/**
 * 10 Guest Rooms — Structured CMS template.
 * Names, prices, room sizes, occupancy, and view/balcony confirmations use
 * editable placeholders so the owner can populate exact confirmed specifications
 * without fabricated data.
 */
const ROOM_IMAGE_CYCLE = ['roomTadelakt', 'courtyardLounge', 'terracePool'];

export const ROOMS_DATA: RoomData[] = Array.from({ length: 10 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const primaryImage = ROOM_IMAGE_CYCLE[idx % ROOM_IMAGE_CYCLE.length];
  return {
    id: `room-${num}`,
    slug: `room-${num}`,
    number: num,
    name: {
      fr: `Chambre ${num} — [Nom à définir]`,
      en: `Room ${num} — [Room Name Placeholder]`,
      ar: `غرفة ${num} — [اسم الغرفة قابل للتعديل]`,
    },
    category: {
      fr: 'Catégorie à confirmer par l’établissement',
      en: 'Category to be confirmed by property',
      ar: 'الفئة تُحدد من قِبل الإدارة',
    },
    shortDescription: {
      fr: 'Chambre paisible décorée dans l’esprit authentique de la Vallée du Dadès, équipée d’une salle de bain privée, de la climatisation et du chauffage.',
      en: 'Peaceful guest room crafted in the authentic atmosphere of Dades Valley, equipped with private bathroom, air conditioning, and heating.',
      ar: 'غرفة هادئة مصممة بأجواء وادي دادس الأصيلة، مجهزة بحمام خاص وتكييف وتدفئة.',
    },
    fullDescription: {
      fr: `La Chambre ${num} offre un refuge calme au cœur d'Ait Oudinar. Cet espace est prêt à accueillir le descriptif officiel, les dimensions exactes et les photographies propres à cette chambre.`,
      en: `Room ${num} offers a tranquil retreat in the heart of Ait Oudinar. This layout is prepared for the property's confirmed room description, exact measurements, and dedicated room photography.`,
      ar: `توفر الغرفة ${num} ملاذاً هادئاً في قلب أيت أودينار. هذه الصفحة جاهزة لإضافة الوصف الرسمي والمساحة الدقيقة والصور الخاصة بهذه الغرفة.`,
    },
    occupancyPlaceholder: {
      fr: '[Capacité max. à confirmer]',
      en: '[Max occupancy to be confirmed]',
      ar: '[السعة القصوى قيد التأكيد]',
    },
    bedConfigurationPlaceholder: {
      fr: '[Configuration des lits à confirmer]',
      en: '[Bed configuration to be confirmed]',
      ar: '[ترتيب الأسرّة قيد التأكيد]',
    },
    sizePlaceholder: {
      fr: '[Surface m² à renseigner]',
      en: '[Room size to be specified]',
      ar: '[المساحة بالمتر المربع قيد التحديد]',
    },
    ratePlaceholder: {
      fr: 'Tarif sur demande (à définir)',
      en: 'Rate upon request (editable)',
      ar: 'السعر عند الطلب (قابل للتعديل)',
    },
    viewAndBalconyStatus: {
      fr: '[Vue et balcon à confirmer pour cette chambre]',
      en: '[View & balcony details to be confirmed]',
      ar: '[تفاصيل الإطلالة والشرفة قيد التأكيد]',
    },
    confirmedAmenities: {
      privateBathroom: true,
      airConditioning: true,
      heating: true,
      wifi: true,
    },
    additionalAmenitiesPlaceholder: [
      {
        fr: '[Équipement complémentaire à confirmer]',
        en: '[Additional amenity placeholder]',
        ar: '[مرفق إضافي قيد التأكيد]',
      },
      {
        fr: '[Options literie / terrasse à préciser]',
        en: '[Bedding / terrace note placeholder]',
        ar: '[ملاحظات إضافية قيد التحديد]',
      },
    ],
    imageId: primaryImage,
    galleryImageIds: ['roomTadelakt', 'courtyardLounge', 'heroValley'],
  };
});

/**
 * Restaurant Menu Template — Editable dishes and prices.
 * No invented dishes or fake prices are displayed.
 */
export const RESTAURANT_MENU_SECTIONS: MenuCategory[] = [
  {
    id: 'breakfast',
    title: {
      fr: 'Petit-déjeuner traditionnel',
      en: 'Traditional Breakfast',
      ar: 'الإفطار المغربي التقليدي',
    },
    subtitle: {
      fr: 'Servi chaque matin dans l’atmosphère paisible de la maison d’hôtes.',
      en: 'Served daily in the peaceful atmosphere of the guesthouse.',
      ar: 'يُقدّم يومياً في أجواء دار الضيافة الهادئة.',
    },
    serviceWindow: {
      fr: 'Service du matin · Horaires à confirmer sur place',
      en: 'Morning service · Hours confirmed on arrival',
      ar: 'خدمة الصباح · المواعيد تُؤكد عند الوصول',
    },
    items: [
      {
        id: 'bf-1',
        title: {
          fr: '[Assortiment petit-déjeuner marocain — intitulé modifiable]',
          en: '[Traditional Moroccan Breakfast Spread — editable item]',
          ar: '[تشكيلة الإفطار المغربي التقليدي — عنصر قابل للتعديل]',
        },
        description: {
          fr: 'Emplacement réservé pour détailler les pains maison, accompagnements, boissons chaudes et produits locaux servis au petit-déjeuner.',
          en: 'Reserved slot for detailing homemade breads, accompaniments, warm beverages, and local morning specialties.',
          ar: 'مساحة مخصصة لإضافة تفاصيل الخبز المنزلي والمقبلات والمشروبات الساخنة والمنتجات المحلية.',
        },
        pricePlaceholder: {
          fr: '[Tarif ou inclus selon séjour]',
          en: '[Price / Stay inclusion editable]',
          ar: '[السعر أو مشمول في الإقامة]',
        },
        isEditablePlaceholder: true,
      },
      {
        id: 'bf-2',
        title: {
          fr: '[Spécialité matinale complémentaire — à définir]',
          en: '[Seasonal Morning Addition — editable item]',
          ar: '[إضافة صباحية موسمية — قيد التحديد]',
        },
        description: {
          fr: 'Ligne prête pour les préparations complémentaires proposées selon la saison et l’arrivée des voyageurs.',
          en: 'Editable line for seasonal morning options prepared according to guest preferences.',
          ar: 'سطر مخصص للخيارات الصباحية الموسمية حسب رغبة الضيوف.',
        },
        pricePlaceholder: {
          fr: '[Tarif à définir]',
          en: '[Price to be set]',
          ar: '[السعر يحدد لاحقاً]',
        },
        isEditablePlaceholder: true,
      },
    ],
  },
  {
    id: 'lunch',
    title: {
      fr: 'Déjeuner en vallée',
      en: 'Valley Lunch',
      ar: 'غداء في رحاب الوادي',
    },
    subtitle: {
      fr: 'Une cuisine marocaine fraîche préparée sur commande entre deux excursions.',
      en: 'Fresh Moroccan home cooking prepared between mountain excursions.',
      ar: 'مأكولات مغربية طازجة تُحضّر بين الجولات الجبلية.',
    },
    serviceWindow: {
      fr: 'Service du midi · Sur place ou sur demande',
      en: 'Midday service · Dining room or terrace',
      ar: 'خدمة الظهيرة · في المطعم أو على الشرفة',
    },
    items: [
      {
        id: 'ln-1',
        title: {
          fr: '[Entrée / Salade marocaine — plat à définir]',
          en: '[Moroccan Starter / Salad — editable dish]',
          ar: '[مقبلات / سلطة مغربية — طبق قابل للتعديل]',
        },
        description: {
          fr: 'Espace prévu pour les entrées fraîches du jour et produits de saison de la Vallée du Dadès.',
          en: 'Reserved for daily fresh starters and seasonal Dades Valley produce.',
          ar: 'مساحة مخصصة للمقبلات الطازجة اليومية ومنتجات وادي دادس الموسمية.',
        },
        pricePlaceholder: {
          fr: '[Tarif à définir]',
          en: '[Price to be set]',
          ar: '[السعر يحدد لاحقاً]',
        },
        isEditablePlaceholder: true,
      },
      {
        id: 'ln-2',
        title: {
          fr: '[Plat principal du midi — plat à définir]',
          en: '[Midday Main Course — editable dish]',
          ar: '[الطبق الرئيسي للغداء — طبق قابل للتعديل]',
        },
        description: {
          fr: 'Espace prévu pour les tajines, grillades ou plats du jour préparés par la cuisine de Chez Ichou.',
          en: 'Reserved for slow-cooked tagines or daily kitchen specials prepared at Chez Ichou.',
          ar: 'مساحة مخصصة للطواجن أو أطباق اليوم المحضّرة في مطبخ دار شي إيشو.',
        },
        pricePlaceholder: {
          fr: '[Tarif à définir]',
          en: '[Price to be set]',
          ar: '[السعر يحدد لاحقاً]',
        },
        isEditablePlaceholder: true,
      },
    ],
  },
  {
    id: 'dinner',
    title: {
      fr: 'Dîner marocain',
      en: 'Moroccan Dinner',
      ar: 'عشاء مغربي أصيل',
    },
    subtitle: {
      fr: 'Dîner convivial préparé avec soin après le coucher du soleil dans les Gorges.',
      en: 'Thoughtfully prepared evening dining after sunset in the Gorges.',
      ar: 'عشاء دافئ مُعدّ بعناية بعد غروب الشمس في المضيق.',
    },
    serviceWindow: {
      fr: 'Service du soir · Sur réservation préalable',
      en: 'Evening service · Recommended to reserve ahead',
      ar: 'خدمة المساء · يُنصح بالحجز المسبق',
    },
    items: [
      {
        id: 'dn-1',
        title: {
          fr: '[Menu Dîner complet — composition modifiable]',
          en: '[Evening Dinner Menu — editable selection]',
          ar: '[قائمة العشاء الكاملة — قابلة للتعديل]',
        },
        description: {
          fr: 'Emplacement destiné au menu du soir (entrée, plat traditionnel marocain et dessert) avec options végétariennes sur demande.',
          en: 'Placeholder for the evening set menu (starter, traditional Moroccan main, and dessert) with vegetarian requests welcomed.',
          ar: 'مساحة مخصصة لقائمة العشاء المسائية (مقبلات، طبق رئيسي تقليدي، وحلوى) مع توفر خيارات نباتية عند الطلب.',
        },
        pricePlaceholder: {
          fr: '[Tarif à définir]',
          en: '[Price to be set]',
          ar: '[السعر يحدد لاحقاً]',
        },
        isEditablePlaceholder: true,
      },
      {
        id: 'dn-2',
        title: {
          fr: '[Option diététique / Plat sur mesure — à définir]',
          en: '[Dietary Option / Custom Dish — editable item]',
          ar: '[خيار غذائي خاص / طبق حسب الطلب — قابل للتعديل]',
        },
        description: {
          fr: 'Espace pour préciser les adaptations végétariennes, sans gluten ou préférences signalées à l’avance.',
          en: 'Editable note for vegetarian, gluten-free, or custom dietary preparations arranged in advance.',
          ar: 'ملاحظة مخصصة للوجبات النباتية أو الخالية من الغلوتين المُنسّقة مسبقاً.',
        },
        pricePlaceholder: {
          fr: '[Tarif à définir]',
          en: '[Price to be set]',
          ar: '[السعر يحدد لاحقاً]',
        },
        isEditablePlaceholder: true,
      },
    ],
  },
  {
    id: 'culinary',
    title: {
      fr: 'Expériences culinaires locales',
      en: 'Local Culinary Experiences',
      ar: 'تجارب الطبخ المحلي',
    },
    subtitle: {
      fr: 'Découverte des saveurs régionales et moments de partage autour du thé.',
      en: 'Regional flavor discovery and warm hospitality over Moroccan tea.',
      ar: 'اكتشاف النكهات المحلية ولحظات الضيافة حول الشاي المغربي.',
    },
    serviceWindow: {
      fr: 'Sur demande auprès de l’accueil',
      en: 'Arranged on request with the house',
      ar: 'يُنظّم عند الطلب مع إدارة الدار',
    },
    items: [
      {
        id: 'cl-1',
        title: {
          fr: '[Accueil thé marocain & collations locales — à définir]',
          en: '[Moroccan Tea & Local Refreshments — editable item]',
          ar: '[ضيافة الشاي المغربي ومقبلات محلية — قابل للتعديل]',
        },
        description: {
          fr: 'Emplacement pour présenter la cérémonie du thé à la menthe en terrasse et les douceurs régionales.',
          en: 'Space for presenting terrace mint tea service and regional seasonal treats.',
          ar: 'مساحة لتقديم خدمة الشاي بالنعناع على الشرفة والحلويات الموسمية.',
        },
        pricePlaceholder: {
          fr: '[Tarif à définir]',
          en: '[Price to be set]',
          ar: '[السعر يحدد لاحقاً]',
        },
        isEditablePlaceholder: true,
      },
      {
        id: 'cl-2',
        title: {
          fr: '[Expérience culinaire sur demande — à confirmer]',
          en: '[Culinary Discovery Activity — to be confirmed]',
          ar: '[نشاط طهي تقليدي — قيد التأكيد]',
        },
        description: {
          fr: 'Emplacement configurable par l’établissement pour d’éventuels ateliers ou repas thématiques.',
          en: 'Owner-editable slot for optional culinary workshops or special dinner arrangements.',
          ar: 'مساحة قابلة للتعديل من المالك لورش الطبخ أو الوجبات الخاصة عند توفرها.',
        },
        pricePlaceholder: {
          fr: '[Sur demande]',
          en: '[Upon request]',
          ar: '[عند الطلب]',
        },
        isEditablePlaceholder: true,
      },
    ],
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'dades-gorges',
    number: '01',
    title: {
      fr: 'Exploration des Gorges du Dadès',
      en: 'Dades Gorges Exploration',
      ar: 'استكشاف مضيق دادس',
    },
    subtitle: {
      fr: 'Canyons sculptés & routes panoramiques',
      en: 'Sculpted canyons & scenic mountain passes',
      ar: 'الأخاديد الصخرية والممرات الجبلية',
    },
    description: {
      fr: 'Parcourez les parois rocheuses spectaculaires des Gorges du Dadès et admirez la rencontre entre falaises ocre, rivière et jardins en terrasses.',
      en: 'Journey through the dramatic rock walls of Dades Gorges, where sculpted ochre cliffs meet the winding river and terraced oasis gardens.',
      ar: 'تجول عبر المنحدرات الصخرية المهيبة لمضيق دادس حيث تلتقي الجبال الحمراء بمجرى النهر والبساتين.',
    },
    highlights: [
      { fr: 'Points de vue sur la vallée', en: 'Panoramic valley viewpoints', ar: 'إطلالات بانورامية على الوادي' },
      { fr: 'Itinéraires adaptés à votre rythme', en: 'Flexible pacing from the guesthouse', ar: 'مسارات مرنة انطلاقاً من الدار' },
    ],
    imageId: 'dadesGorges',
  },
  {
    id: 'monkey-fingers',
    number: '02',
    title: {
      fr: 'Les Pattes de Singe (Monkey Fingers)',
      en: 'Monkey Fingers Rock Formations',
      ar: 'تشكيلات صخور أصابع القرد',
    },
    subtitle: {
      fr: 'Site géologique emblématique d’Ait Oudinar',
      en: 'Iconic geological formations of Ait Oudinar',
      ar: 'تكوينات صخرية فريدة في أيت أودينار',
    },
    description: {
      fr: 'Observez les formations gréseuses sculptées par l’érosion, particulièrement lumineuses aux premières heures du matin et au coucher du soleil.',
      en: 'Discover the wind-carved sandstone formations famous across Dades Valley, glowing in warm amber light at sunrise and sunset.',
      ar: 'اكتشف التكوينات الرملية المنحوتة طبيعياً التي تشتهر بها المنطقة وتتلألأ بألوان دافئة عند الشروق والغروب.',
    },
    highlights: [
      { fr: 'Sentiers pédestres naturels', en: 'Scenic walking trails', ar: 'مسارات مشي طبيعية' },
      { fr: 'Lumière dorée idéale en fin de journée', en: 'Golden-hour canyon light', ar: 'إضاءة ذهبية ساحرة آخر النهار' },
    ],
    imageId: 'heroValley',
  },
  {
    id: 'mountain-hiking',
    number: '03',
    title: {
      fr: 'Randonnée et Trekking en Montagne',
      en: 'Mountain Hiking & Trekking',
      ar: 'المشي الجبلي والرحلات الطبيعية',
    },
    subtitle: {
      fr: 'Sentiers du Haut Atlas & oueds verdoyants',
      en: 'High Atlas trails & verdant riverbeds',
      ar: 'مسارات الأطلس الكبير وضفاف النهر',
    },
    description: {
      fr: 'Partez marcher à travers les sentiers de montagne, entre palmeraies, figuiers et crêtes rocheuses, pour une immersion calme loin de l’agitation.',
      en: 'Walk tranquil mountain trails weaving between palm groves, fig orchards, and canyon ridges, immersed in the stillness of the valley.',
      ar: 'استمتع بالمشي في مسارات جبلية هادئة بين واحات النخيل وبساتين التين والهضاب الصخرية.',
    },
    highlights: [
      { fr: 'Balades douces ou randonnées soutenues', en: 'Gentle walks or full-day treks', ar: 'جولات خفيفة أو مسارات ليوم كامل' },
      { fr: 'Conseils d’itinéraires sur place', en: 'Local trail orientation at reception', ar: 'إرشادات للمسارات عند الاستقبال' },
    ],
    imageId: 'terracePool',
  },
  {
    id: 'berber-villages',
    number: '04',
    title: {
      fr: 'Villages Amazighs Traditionnels',
      en: 'Traditional Berber Villages',
      ar: 'القرى الأمازيغية التقليدية',
    },
    subtitle: {
      fr: 'Architecture en pisé & vie locale',
      en: 'Earthen kasbahs & local heritage',
      ar: 'العمارة الطينية والحياة المحلية',
    },
    description: {
      fr: 'Découvrez les villages traditionnels construits en terre crue le long du Dadès, témoins d’un savoir-faire architectural adapté au climat des montagnes.',
      en: 'Explore traditional earthen villages along the Dades river, showcasing timeless architecture shaped for the mountain climate.',
      ar: 'تعرّف على القرى التقليدية المبنية بالطين على ضفاف نهر دادس والتي تعكس هندسة متناغمة مع طبيعة الجبال.',
    },
    highlights: [
      { fr: 'Rencontre avec les habitants', en: 'Authentic local encounters', ar: 'لقاءات ودية مع السكان المحليين' },
      { fr: 'Architecture en terre préservée', en: 'Preserved earthen heritage', ar: 'تراث معماري طيني أصيل' },
    ],
    imageId: 'courtyardLounge',
  },
  {
    id: 'cultural-discovery',
    number: '05',
    title: {
      fr: 'Découverte Culturelle & Artisanat',
      en: 'Local Cultural Discovery',
      ar: 'الاكتشاف الثقافي والتقليدي',
    },
    subtitle: {
      fr: 'Hospitalité marocaine & traditions vivantes',
      en: 'Moroccan hospitality & living traditions',
      ar: 'الضيافة المغربية والتقاليد الحية',
    },
    description: {
      fr: 'Prenez le temps d’échanger autour d’un thé à la menthe, de découvrir les saveurs culinaires régionales et d’apprécier le rythme serein de la vallée.',
      en: 'Slow down over Moroccan mint tea, engage with regional culinary traditions, and experience the unhurried rhythm of valley life.',
      ar: 'تذوق الشاي المغربي بالنعناع وتعرّف على فنون الطبخ المحلي وإيقاع الحياة الهادئ في الوادي.',
    },
    highlights: [
      { fr: 'Gastronomie familiale marocaine', en: 'Traditional Moroccan home cooking', ar: 'مأكولات مغربية تقليدية' },
      { fr: 'Atmosphère calme et accueillante', en: 'Warm, unhurried atmosphere', ar: 'أجواء دافئة وهادئة' },
    ],
    imageId: 'moroccanTable',
  },
  {
    id: 'guided-excursions',
    number: '06',
    title: {
      fr: 'Excursions Guidées & Photographie Nature',
      en: 'Guided Excursions & Nature Photography',
      ar: 'الجولات المصحوبة بمرشد وتصوير الطبيعة',
    },
    subtitle: {
      fr: 'Accompagnement local & lumière du Dadès',
      en: 'Local coordination & Dades Valley light',
      ar: 'تنسيق محلي وأجمل إضاءة في دادس',
    },
    description: {
      fr: 'Coordonnez vos sorties avec des guides locaux selon vos centres d’intérêt : panoramas géologiques, flore des oasis ou photographie de paysage.',
      en: 'Coordinate guided outings tailored to your interests, from geological canyons and oasis flora to landscape photography at golden hour.',
      ar: 'نسّق جولاتك مع مرشدين محليين حسب اهتماماتك، من استكشاف الأخاديد إلى تصوير المناظر الطبيعية.',
    },
    highlights: [
      { fr: 'Mise en relation avec guides locaux', en: 'Coordination with local guides', ar: 'تنسيق مباشر مع مرشدين محليين' },
      { fr: 'Arrêts photographiques sélectionnés', en: 'Curated scenic viewpoints', ar: 'نقاط توقف مختارة للتصوير' },
    ],
    imageId: 'roomTadelakt',
  },
];

export const GALLERY_ITEMS: Array<{
  id: string;
  mediaId: string;
  category: Exclude<GalleryCategory, 'all'>;
}> = [
  { id: 'gal-1', mediaId: 'heroValley', category: 'exterior' },
  { id: 'gal-2', mediaId: 'roomTadelakt', category: 'rooms' },
  { id: 'gal-3', mediaId: 'terracePool', category: 'pool' },
  { id: 'gal-4', mediaId: 'courtyardLounge', category: 'terrace' },
  { id: 'gal-5', mediaId: 'moroccanTable', category: 'restaurant' },
  { id: 'gal-6', mediaId: 'dadesGorges', category: 'valley' },
  { id: 'gal-7', mediaId: 'dadesGorges', category: 'experiences' },
  { id: 'gal-8', mediaId: 'terracePool', category: 'terrace' },
];

export const OFFICIAL_REVIEW_PLATFORMS: ReviewPlatformLink[] = [
  {
    id: 'google',
    name: 'Google Reviews',
    url: 'https://www.google.com/search?q=Chez+Ichou+Ait+Oudinar+Boumalne+Dades+reviews',
    label: {
      fr: 'Consulter les avis sur Google',
      en: 'Read verified reviews on Google',
      ar: 'اطّلع على التقييمات عبر Google',
    },
  },
  {
    id: 'tripadvisor',
    name: 'TripAdvisor',
    url: 'https://www.tripadvisor.com/Search?q=Chez+Ichou+Dades',
    label: {
      fr: 'Voir la fiche sur TripAdvisor',
      en: 'View traveler feedback on TripAdvisor',
      ar: 'شاهد آراء المسافرين على TripAdvisor',
    },
  },
  {
    id: 'booking',
    name: 'Booking.com',
    url: 'https://www.booking.com/searchresults.html?ss=Chez+Ichou+Boumalne+Dades',
    label: {
      fr: 'Consulter les avis sur Booking.com',
      en: 'Read guest feedback on Booking.com',
      ar: 'اقرأ تعليقات النزلاء على Booking.com',
    },
  },
];
