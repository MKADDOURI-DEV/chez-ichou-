import { Coffee, Layers, Mountain, ShowerHead, Snowflake, Wifi, type LucideIcon } from 'lucide-react';
import { RoomFeatureId } from '../types';

export const FEATURE_ICONS: Record<RoomFeatureId, LucideIcon> = {
  ac: Snowflake,
  wifi: Wifi,
  shower: ShowerHead,
  towels: Layers,
  balcony: Mountain,
  breakfast: Coffee,
};
