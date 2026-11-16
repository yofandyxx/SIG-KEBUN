import * as Location from 'expo-location';
export async function currentLocation() {
  const permission=await Location.requestForegroundPermissionsAsync();
  if(!permission.granted) throw new Error('Izin lokasi ditolak. Aktifkan izin lokasi untuk SIGKEBUN.');
  const enabled=await Location.hasServicesEnabledAsync();
  if(!enabled) throw new Error('GPS/lokasi perangkat sedang tidak aktif.');
  const result=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
  return {latitude:result.coords.latitude,longitude:result.coords.longitude};
}
