import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { database } from '../../database';
import { measurePolygon } from '../../gis/polygon/geometry';
import { Position } from '../../types';

type FeatureRecord = { type:'Feature'; properties: Record<string,unknown>; geometry:{type:'Polygon';coordinates:Position[][]} };
export async function exportGeoJSON() {
  const db=await database();
  const rows=await db.getAllAsync<Record<string,unknown>>(`SELECT p.*,c.name crop_name FROM plantations p JOIN crop_types c ON c.id=p.crop_type_id`);
  const features: FeatureRecord[] = rows.filter(r=>typeof r.polygon_geojson==='string').flatMap(r=>{
    try {
      const geometry = JSON.parse(String(r.polygon_geojson));
      if (geometry?.type !== 'Polygon' || !Array.isArray(geometry.coordinates)) return [];
      return [{type:'Feature',properties:{id:r.id,code:r.code,name:r.name,crop_type:r.crop_name,owner_name:r.owner_name,manager_name:r.manager_name,status:r.status,area_m2:r.area_m2,area_ha:r.area_ha,perimeter_m:r.perimeter_m},geometry} as FeatureRecord];
    } catch { return []; }
  });
  const payload=JSON.stringify({type:'FeatureCollection',features},null,2);
  const file = new File(Paths.cache, `sigkebun-export-${Date.now()}.geojson`);
  file.write(payload);
  if(await Sharing.isAvailableAsync()) await Sharing.shareAsync(file.uri,{mimeType:'application/geo+json',dialogTitle:'Ekspor GeoJSON SIGKEBUN'});
  return features.length;
}
export async function importGeoJSON() {
  const picked=await DocumentPicker.getDocumentAsync({type:['application/geo+json','application/json'],copyToCacheDirectory:true});
  if(picked.canceled) return {imported:0, skipped:0};
  const raw=new File(picked.assets[0].uri).textSync();
  const parsed=JSON.parse(raw) as {type:string;features:FeatureRecord[]};
  if(parsed.type!=='FeatureCollection'||!Array.isArray(parsed.features)) throw new Error('File bukan GeoJSON FeatureCollection.');
  const db=await database(); const crops=await db.getAllAsync<{id:number;name:string}>('SELECT id,name FROM crop_types');
  let imported=0, skipped=0;
  await db.withTransactionAsync(async()=>{
    for(const f of parsed.features){
      try{
        if(f.geometry?.type!=='Polygon'||!Array.isArray(f.geometry.coordinates?.[0])) throw new Error('Geometri bukan Polygon.');
        const ring=f.geometry.coordinates[0].map((point) => [Number(point[0]), Number(point[1])] as Position);
        if (ring.length < 3 || ring.some((point) => !Number.isFinite(point[0]) || !Number.isFinite(point[1]) || point[0] < -180 || point[0] > 180 || point[1] < -90 || point[1] > 90)) throw new Error('Koordinat Polygon tidak valid.');
        const first=ring[0], last=ring[ring.length-1];
        const points = first[0]===last[0] && first[1]===last[1] ? ring.slice(0,-1) : ring;
        if (points.length < 3) throw new Error('Polygon membutuhkan minimal tiga titik.');
        const closed=[...points, points[0]];
        const m=measurePolygon(points);
        const p=f.properties||{}; const code=String(p.code||'').trim();
        const name=String(p.name||'').trim(); const crop=crops.find(c=>c.name===String(p.crop_type||''))||crops[0];
        if(!code||!name||!crop) throw new Error('Atribut wajib tidak lengkap.');
        const exists=await db.getFirstAsync<{id:number}>('SELECT id FROM plantations WHERE code=?',code);
        if(exists){skipped++;continue;}
        const now=new Date().toISOString();
        await db.runAsync(`INSERT INTO plantations(code,name,owner_name,manager_name,crop_type_id,address,status,latitude,longitude,area_m2,area_ha,perimeter_m,polygon_geojson,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
          code,name,String(p.owner_name||'-'),String(p.manager_name||'-'),crop.id,'Impor GeoJSON',p.status==='TIDAK_AKTIF'?'TIDAK_AKTIF':'AKTIF',points[0][1],points[0][0],m.areaM2,m.areaHa,m.perimeterM,JSON.stringify({...f.geometry,coordinates:[closed]}),now,now);
        imported++;
      }catch{skipped++;}
    }
  });
  return {imported,skipped};
}
