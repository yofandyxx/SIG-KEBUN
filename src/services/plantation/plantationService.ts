import { database } from '../../database';
import { Plantation } from '../../types';

export type PlantationInput = Omit<Plantation, 'id'|'created_at'|'updated_at'|'crop_name'|'crop_color'>;
export async function listPlantations(search = ''): Promise<Plantation[]> {
  const db = await database();
  return db.getAllAsync<Plantation>(
    `SELECT p.*, c.name AS crop_name, c.color AS crop_color FROM plantations p
     JOIN crop_types c ON c.id=p.crop_type_id
     WHERE p.name LIKE ? OR p.code LIKE ? ORDER BY p.updated_at DESC LIMIT 200`,
    `%${search}%`, `%${search}%`
  );
}
export async function getCrops() {
  const db = await database();
  return db.getAllAsync<{id:number;name:string;color:string;description:string}>('SELECT * FROM crop_types ORDER BY name');
}
export async function savePlantation(input: PlantationInput, id?: number) {
  const db = await database();
  const now = new Date().toISOString();
  if (id) {
    await db.runAsync(`UPDATE plantations SET code=?,name=?,owner_name=?,manager_name=?,crop_type_id=?,address=?,status=?,latitude=?,longitude=?,area_m2=?,area_ha=?,perimeter_m=?,polygon_geojson=?,updated_at=? WHERE id=?`,
      input.code,input.name,input.owner_name,input.manager_name,input.crop_type_id,input.address,input.status,input.latitude,input.longitude,input.area_m2,input.area_ha,input.perimeter_m,input.polygon_geojson,now,id);
  } else {
    await db.runAsync(`INSERT INTO plantations(code,name,owner_name,manager_name,crop_type_id,address,status,latitude,longitude,area_m2,area_ha,perimeter_m,polygon_geojson,created_at,updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      input.code,input.name,input.owner_name,input.manager_name,input.crop_type_id,input.address,input.status,input.latitude,input.longitude,input.area_m2,input.area_ha,input.perimeter_m,input.polygon_geojson,now,now);
  }
}
export async function deletePlantation(id:number) {
  const db = await database(); await db.runAsync('DELETE FROM plantations WHERE id=?', id);
}
export async function dashboardStats() {
  const db = await database();
  const totals = await db.getFirstAsync<{total:number;area:number;active:number;inactive:number}>(
    `SELECT COUNT(*) total, COALESCE(SUM(area_ha),0) area,
    SUM(CASE WHEN status='AKTIF' THEN 1 ELSE 0 END) active,
    SUM(CASE WHEN status='TIDAK_AKTIF' THEN 1 ELSE 0 END) inactive FROM plantations`);
  const crops = await db.getAllAsync<{name:string;count:number;color:string}>(
    `SELECT c.name, COUNT(p.id) count, c.color FROM crop_types c LEFT JOIN plantations p ON p.crop_type_id=c.id GROUP BY c.id ORDER BY count DESC`);
  return { total: totals?.total ?? 0, area: totals?.area ?? 0, active: totals?.active ?? 0, inactive: totals?.inactive ?? 0, crops };
}
