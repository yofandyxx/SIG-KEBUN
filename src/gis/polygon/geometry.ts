import area from '@turf/area';
import length from '@turf/length';
import { feature, polygon } from '@turf/helpers';
import { Position } from '../../types';

export type Measurements = { areaM2: number; areaHa: number; perimeterM: number };
export function validatePolygon(points: Position[]): string | null {
  if (points.length < 3) return 'Polygon minimal memiliki tiga titik.';
  const unique = new Set(points.map(p => `${p[0].toFixed(7)},${p[1].toFixed(7)}`));
  if (unique.size < 3) return 'Polygon harus memiliki minimal tiga titik unik.';
  if (points.some(([lng,lat]) => !Number.isFinite(lng) || !Number.isFinite(lat) || Math.abs(lng)>180 || Math.abs(lat)>90)) return 'Koordinat tidak valid.';
  const ring = [...points, points[0]];
  const poly = polygon([ring]);
  const a = area(feature(poly.geometry));
  if (!Number.isFinite(a) || a <= 0) return 'Luas polygon harus lebih besar dari nol.';
  // Reject self-intersections with segment orientation in longitude/latitude plane.
  const orient = (a:Position,b:Position,c:Position) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  for (let i=0;i<ring.length-1;i++) for (let j=i+1;j<ring.length-1;j++) {
    if (Math.abs(i-j)<=1 || (i===0 && j===ring.length-2)) continue;
    const a1=ring[i],a2=ring[i+1],b1=ring[j],b2=ring[j+1];
    if (orient(a1,a2,b1)*orient(a1,a2,b2)<0 && orient(b1,b2,a1)*orient(b1,b2,a2)<0) return 'Garis polygon saling berpotongan.';
  }
  return null;
}
export function measurePolygon(points: Position[]): Measurements {
  const error = validatePolygon(points); if (error) throw new Error(error);
  const ring = [...points, points[0]];
  const geom = polygon([ring]);
  const areaM2 = area(geom);
  const perimeterM = length(geom, { units: 'kilometers' }) * 1000;
  return { areaM2, areaHa: areaM2 / 10000, perimeterM };
}
export function polygonGeoJson(points: Position[]) {
  return JSON.stringify({ type:'Polygon', coordinates:[[...points, points[0]]] });
}
