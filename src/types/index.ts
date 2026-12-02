export type Language = 'fr' | 'en' | 'ar';

export type PageRoute =
  | 'home'
  | 'about'
  | 'rooms'
  | 'room-detail'
  | 'restaurant'
  | 'experiences'
  | 'gallery'
  | 'reviews'
  | 'contact';

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export interface MediaAsset {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  category: GalleryCategory;
  isOfficialPropertyPhoto: boolean;
}

export type GalleryCategory =
  | 'all'
  | 'rooms'
  | 'exterior'
  | 'restaurant'
  | 'pool'
  | 'terrace'
  | 'valley'
  | 'experiences';

export type RoomFeatureId = 'ac' | 'wifi' | 'shower' | 'towels' | 'balcony' | 'breakfast';

export interface RoomFeature {
  id: RoomFeatureId;
  label: LocalizedText;
}

export interface RoomData {
  id: string;
  slug: string;
  number: string;
  /** Editable by property owner when official room names are assigned */
  name: LocalizedText;
  /** Editable placeholder category label */
  category: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  /** Editable placeholders until confirmed by owner */
  occupancyPlaceholder: LocalizedText;
  bedConfigurationPlaceholder: LocalizedText;
  sizePlaceholder: LocalizedText;
  ratePlaceholder: LocalizedText;
  viewAndBalconyStatus: LocalizedText;
  confirmedAmenities: {
    privateBathroom: true;
    airConditioning: true;
    heating: true;
    wifi: true;
  };
  additionalAmenitiesPlaceholder: LocalizedText[];
  /** Confirmed per-room features (from the property's official listing) */
  features: RoomFeature[];
  imageId: string;
  galleryImageIds: string[];
}

export interface MenuItemSlot {
  id: string;
  /** Editable placeholder until owner enters exact dish name */
  title: LocalizedText;
  description: LocalizedText;
  /** Editable placeholder until owner sets exact price */
  pricePlaceholder: LocalizedText;
  isEditablePlaceholder: boolean;
}

export interface MenuCategory {
  id: 'breakfast' | 'lunch' | 'dinner' | 'culinary';
  title: LocalizedText;
  subtitle: LocalizedText;
  serviceWindow: LocalizedText;
  items: MenuItemSlot[];
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  imageId: string;
}

export interface ReviewPlatformLink {
  id: string;
  name: string;
  url: string;
  label: LocalizedText;
}

export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
}
