import { MediaAsset } from '../types';

/**
 * Centralized media registry for Chez Ichou.
 * To replace any editorial placeholder with official Chez Ichou property photography,
 * update the `src` path and set `isOfficialPropertyPhoto: true`.
 */
export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  heroValley: {
    id: 'heroValley',
    src: '/src/assets/images/hero_dades_valley_1796069116912.jpg',
    alt: {
      fr: 'Architecture marocaine en terre ocre surplombant les palmeraies et les falaises de la Vallée du Dadès',
      en: 'Traditional ochre earthen Moroccan guesthouse architecture overlooking palms and cliffs of Dades Valley',
      ar: 'عمارة مغربية تقليدية بلون المغرة تطل على واحة النخيل ومنحدرات وادي دادس',
    },
    caption: {
      fr: 'Vallée du Dadès — Photographie éditoriale d’ambiance (remplaçable par les photos officielles de Chez Ichou)',
      en: 'Dades Valley — Editorial atmosphere visual (replaceable with official Chez Ichou property photographs)',
      ar: 'وادي دادس — صورة تعبيرية للأجواء (قابلة للاستبدال بالصور الرسمية لدار شي إيشو)',
    },
    category: 'exterior',
    isOfficialPropertyPhoto: false,
  },
  roomTadelakt: {
    id: 'roomTadelakt',
    src: '/src/assets/images/room_suite_tadelakt_1796069117425.jpg',
    alt: {
      fr: 'Chambre marocaine avec murs en tadelakt couleur sable, linge naturel et vue sur les montagnes du Dadès',
      en: 'Moroccan boutique bedroom with sand-toned tadelakt plaster walls, natural linen and Dades mountain view',
      ar: 'غرفة ضيافة مغربية بجدران التدلاكت الرملية وكتان طبيعي وإطلالة على جبال دادس',
    },
    caption: {
      fr: 'Intérieur Tadelakt — Visuel d’ambiance chambre (remplaçable par les photos officielles)',
      en: 'Tadelakt Interior — Room atmosphere preview (replaceable with official room photos)',
      ar: 'تصميم التدلاكت — صورة تعبيرية للغرف (قابلة للاستبدال بالصور الرسمية)',
    },
    category: 'rooms',
    isOfficialPropertyPhoto: false,
  },
  terracePool: {
    id: 'terracePool',
    src: '/src/assets/images/terrace_plunge_pool_1796069118234.jpg',
    alt: {
      fr: 'Terrasse panoramique et bassin de rafraîchissement face aux falaises rouges des Gorges du Dadès',
      en: 'Panoramic terrace and plunge pool facing the red sandstone cliffs of Dades Gorges',
      ar: 'شرفة بانورامية ومسبح مطل على المنحدرات الصخرية الحمراء لمضيق دادس',
    },
    caption: {
      fr: 'Terrasse & Piscine — Photographie d’ambiance (remplaçable par les photos officielles)',
      en: 'Terrace & Pool — Editorial visual (replaceable with official property photographs)',
      ar: 'الشرفة والمسبح — صورة تعبيرية (قابلة للاستبدال بالصور الرسمية)',
    },
    category: 'pool',
    isOfficialPropertyPhoto: false,
  },
  dadesGorges: {
    id: 'dadesGorges',
    src: '/src/assets/images/dades_gorges_monkey_fingers_1796069118888.jpg',
    alt: {
      fr: 'Formations rocheuses des Pattes de Singe et route sinueuse des Gorges du Dadès au coucher du soleil',
      en: 'Monkey Fingers sandstone rock formations and winding canyon road in Dades Gorges at sunset',
      ar: 'تشكيلات صخور أصابع القرد وطريق مضيق دادس المتعرج عند غروب الشمس',
    },
    caption: {
      fr: 'Les Pattes de Singe & Gorges du Dadès — Paysage emblématique de la vallée',
      en: 'Monkey Fingers & Dades Gorges — Iconic landscape of the surrounding valley',
      ar: 'أصابع القرد ومضيق دادس — معالم طبيعية محيطة بالوادي',
    },
    category: 'valley',
    isOfficialPropertyPhoto: false,
  },
  moroccanTable: {
    id: 'moroccanTable',
    src: '/src/assets/images/moroccan_gastronomy_table_1796069119340.jpg',
    alt: {
      fr: 'Table marocaine en terrasse avec tajine traditionnel, thé à la menthe et pain maison face aux montagnes',
      en: 'Moroccan terrace table with traditional clay tagine, mint tea service and homemade bread facing the mountains',
      ar: 'مائدة مغربية على الشرفة بطاجين تقليدي وشاي بالنعناع وخبز منزلي مطلة على الجبال',
    },
    caption: {
      fr: 'Gastronomie Marocaine — Photographie culinaire d’ambiance (remplaçable par les photos du restaurant)',
      en: 'Moroccan Gastronomy — Editorial dining preview (replaceable with restaurant photographs)',
      ar: 'المطبخ المغربي — صورة تعبيرية للمطعم (قابلة للاستبدال بصور المطعم الرسمية)',
    },
    category: 'restaurant',
    isOfficialPropertyPhoto: false,
  },
  courtyardLounge: {
    id: 'courtyardLounge',
    src: '/src/assets/images/berber_courtyard_lounge_1796069119996.jpg',
    alt: {
      fr: 'Salon marocain lumineux aux arches en bois de cèdre, coussins tissés et table en laiton martelé',
      en: 'Bright Moroccan courtyard lounge with carved cedar arches, woven cushions and hammered brass tray table',
      ar: 'صالون مغربي هادئ بأقواس خشب الأرز ووسائد منسوجة وطاولة نحاسية تقليدية',
    },
    caption: {
      fr: 'Salon & Terrasse intérieure — Visuel d’ambiance (remplaçable par les photos officielles)',
      en: 'Courtyard Lounge & Terrace — Atmosphere preview (replaceable with official photographs)',
      ar: 'الصالون والفناء الداخلي — صورة تعبيرية (قابلة للاستبدال بالصور الرسمية)',
    },
    category: 'terrace',
    isOfficialPropertyPhoto: false,
  },
};
