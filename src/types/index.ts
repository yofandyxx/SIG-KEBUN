export type UserRole = 'ADMIN' | 'PETUGAS';
export type PlantationStatus = 'AKTIF' | 'TIDAK_AKTIF';
export type CropType = { id: number; name: string; description: string; color: string };
export type Position = [number, number]; // GeoJSON order: [longitude, latitude]
export type Plantation = {
  id: number; code: string; name: string; owner_name: string; manager_name: string;
  crop_type_id: number; crop_name?: string; crop_color?: string; address: string;
  status: PlantationStatus; latitude: number; longitude: number;
  area_m2: number; area_ha: number; perimeter_m: number;
  polygon_geojson: string | null; created_at: string; updated_at: string;
};
export type Session = { id: number; username: string; name: string; role: UserRole };
