# SIGKEBUN - Source Code Lengkap

Dokumen ini memuat seluruh source code aplikasi beserta alamat relatif setiap file.

Root: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN`

## App.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\App.tsx`

```tsx
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from './src/database';
import { getSession } from './src/services/auth/authService';
import { Session } from './src/types';
import { AuthStack } from './src/navigation/AuthStack';
import { MainTabs } from './src/navigation/MainTabs';
import { colors } from './src/theme/colors';

export default function App() {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    (async () => {
      try {
        await initDatabase();
        setSession(await getSession());
      } finally {
        setReady(true);
      }
    })();
  }, []);

  if (!ready) return <View style={{ flex:  1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}><ActivityIndicator size="large" color={colors.primary} /></View>;

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      {session
        ? <MainTabs session={session} onLogout={() => setSession(null)} />
        : <AuthStack onLogin={setSession} />}
    </NavigationContainer>
  );
}
```

## app.json

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\app.json`

```json
{
  "expo": {
    "name": "SIGKEBUN",
    "slug": "sigkebun",
    "version": "1.0.0",
    "orientation": "portrait",
    "userInterfaceStyle": "light",
    "newArchEnabled": true,
    "scheme": "sigkebun",
    "android": {
      "package": "id.ac.sigkebun.mobile",
      "permissions": ["ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION"]
    },
    "plugins": [
      "expo-sqlite",
      ["expo-location", {
        "locationWhenInUsePermission": "SIGKEBUN membutuhkan lokasi untuk menandai posisi petugas dan pemetaan kebun."
      }]
    ]
  }
}
```

## babel.config.js

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\babel.config.js`

```js
module.exports = function (api) {
  api.cache(true);
  return { presets: ['babel-preset-expo'] };
};
```

## package.json

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\package.json`

```json
{
  "name": "sigkebun",
  "version": "1.0.0",
  "private": true,
  "main": "node_modules/expo/AppEntry.js",
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "prebuild": "expo prebuild",
    "typecheck": "tsc --noEmit",
    "doctor": "expo-doctor",
    "check": "expo install --check"
  },
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "2.2.0",
    "@react-navigation/bottom-tabs": "^7.4.0",
    "@react-navigation/native": "^7.1.0",
    "@react-navigation/native-stack": "^7.3.0",
    "@turf/area": "^7.2.0",
    "@turf/helpers": "^7.2.0",
    "@turf/length": "^7.2.0",
    "expo": "~58.0.19",
    "expo-crypto": "~58.0.7",
    "expo-document-picker": "~58.0.4",
    "expo-file-system": "~58.0.13",
    "expo-location": "~58.0.19",
    "expo-print": "~58.0.7",
    "expo-sharing": "~58.0.20",
    "expo-sqlite": "~58.0.14",
    "expo-status-bar": "~58.0.4",
    "react": "19.3.0",
    "react-native": "0.88.0",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.30.1",
    "react-native-webview": "14.0.1"
  },
  "devDependencies": {
    "@types/react": "~19.3.0",
    "babel-preset-expo": "^58.0.25",
    "expo-doctor": "^1.17.0",
    "typescript": "~5.9.2"
  }
}
```

## tsconfig.json

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\tsconfig.json`

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  }
}
```

## src\components\cards\StatCard.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\components\cards\StatCard.tsx`

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
export function StatCard({label,value,icon}:{label:string;value:string;icon:string}) {
 return <View style={s.card}><Text style={s.icon}>{icon}</Text><Text style={s.value}>{value}</Text><Text style={s.label}>{label}</Text></View>;
}
const s=StyleSheet.create({card:{backgroundColor:'#fff',borderRadius:16,padding:15,borderWidth:1,borderColor:colors.border,flex:1,minWidth:'44%'},icon:{fontSize:20},value:{fontSize:23,fontWeight:'800',color:colors.text,marginTop:8},label:{fontSize:12,color:colors.muted,marginTop:3}});
```

## src\components\common\Button.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\components\common\Button.tsx`

```tsx
import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
export function Button({title,onPress,secondary=false,danger=false,loading=false,style}:{title:string;onPress:()=>void;secondary?:boolean;danger?:boolean;loading?:boolean;style?:ViewStyle}) {
 return <Pressable disabled={loading} onPress={onPress} style={[s.btn,{backgroundColor:danger?colors.danger:secondary?colors.secondary:colors.primary},style]}>{loading?<ActivityIndicator color={secondary?colors.primary:'#fff'}/>:<Text style={[s.text,{color:secondary?colors.primary:'#fff'}]}>{title}</Text>}</Pressable>;
}
const s=StyleSheet.create({btn:{padding:14,borderRadius:13,alignItems:'center',justifyContent:'center'},text:{fontWeight:'700',fontSize:14}});
```

## src\components\common\Field.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\components\common\Field.tsx`

```tsx
import React from 'react';
import { Text, TextInput, View, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../../theme/colors';
export function Field({label,...props}:TextInputProps & {label:string}) {
 return <View style={s.wrap}><Text style={s.label}>{label}</Text><TextInput placeholderTextColor={colors.muted} {...props} style={[s.input,props.multiline&&{height:86,textAlignVertical:'top'},props.style]}/></View>;
}
const s=StyleSheet.create({wrap:{gap:6},label:{fontWeight:'700',color:colors.text},input:{backgroundColor:'#fff',borderWidth:1,borderColor:colors.border,borderRadius:12,padding:12,color:colors.text,minHeight:46}});
```

## src\components\common\Screen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\components\common\Screen.tsx`

```tsx
import React from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
export function Screen({children,style}:{children:React.ReactNode;style?:ViewStyle}) {
  return <ScrollView style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},content:{padding:18,gap:14,paddingBottom:36}});
```

## src\constants\config.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\constants\config.ts`

```ts
export const APP_NAME = 'SIGKEBUN';
export const APP_VERSION = '1.0.0';
export const DEFAULT_MAP_CENTER: [number, number] = [0.5071, 101.4478]; // Pekanbaru, fallback only
```

## src\database\index.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\database\index.ts`

```ts
import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';
import { schema } from './schema';

let db: SQLite.SQLiteDatabase | null = null;
export async function database() {
  if (!db) db = await SQLite.openDatabaseAsync('sigkebun.db');
  return db;
}
export async function initDatabase() {
  const conn = await database();
  await conn.execAsync(schema);
  const count = await conn.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM users');
  if ((count?.count ?? 0) === 0) {
    const now = new Date().toISOString();
    const hash = async (password: string) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `sigkebun-demo:${password}`);
    await conn.withTransactionAsync(async () => {
      await conn.runAsync('INSERT INTO users(username,password_hash,name,role,active,created_at,updated_at) VALUES(?,?,?,?,1,?,?)', 'admin', await hash('admin123'), 'Administrator', 'ADMIN', now, now);
      await conn.runAsync('INSERT INTO users(username,password_hash,name,role,active,created_at,updated_at) VALUES(?,?,?,?,1,?,?)', 'petugas', await hash('petugas123'), 'Petugas Lapangan', 'PETUGAS', now, now);
      const crops = [
        ['Kelapa Sawit', 'Perkebunan kelapa sawit', '#16845D'],
        ['Karet', 'Perkebunan karet', '#B7791F'],
        ['Kakao', 'Perkebunan kakao', '#805AD5'],
        ['Kopi', 'Perkebunan kopi', '#9C5635']
      ];
      for (const crop of crops) await conn.runAsync('INSERT INTO crop_types(name,description,color,created_at) VALUES(?,?,?,?)', ...crop, now);
    });
  }
  const version = await conn.getFirstAsync<{ version: number }>('SELECT version FROM schema_version LIMIT 1');
  if (!version) { await conn.runAsync('INSERT INTO schema_version(version) VALUES(1)'); }
}
```

## src\database\schema.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\database\schema.ts`

```ts
export const schema = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE,
 password_hash TEXT NOT NULL, name TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('ADMIN','PETUGAS')),
 active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS crop_types (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE,
 description TEXT NOT NULL DEFAULT '', color TEXT NOT NULL DEFAULT '#16845D',
 created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS plantations (
 id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE,
 name TEXT NOT NULL, owner_name TEXT NOT NULL, manager_name TEXT NOT NULL,
 crop_type_id INTEGER NOT NULL, address TEXT NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('AKTIF','TIDAK_AKTIF')),
 latitude REAL NOT NULL, longitude REAL NOT NULL,
 area_m2 REAL NOT NULL DEFAULT 0, area_ha REAL NOT NULL DEFAULT 0,
 perimeter_m REAL NOT NULL DEFAULT 0, polygon_geojson TEXT,
 created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
 FOREIGN KEY(crop_type_id) REFERENCES crop_types(id)
);
CREATE INDEX IF NOT EXISTS idx_plantations_name ON plantations(name);
CREATE INDEX IF NOT EXISTS idx_plantations_code ON plantations(code);
CREATE INDEX IF NOT EXISTS idx_plantations_crop ON plantations(crop_type_id);
CREATE INDEX IF NOT EXISTS idx_plantations_status ON plantations(status);
CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL);
`;
```

## src\gis\leaflet\mapHtml.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\gis\leaflet\mapHtml.ts`

```ts
export const leafletHtml = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/><style>html,body,#map{height:100%;margin:0} .leaflet-popup-content{font:14px Arial}</style></head><body><div id="map"></div><script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>
const map=L.map('map').setView([0.5071,101.4478],11);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'Â© OpenStreetMap'}).addTo(map);
let layer=L.layerGroup().addTo(map);let draft=[];let draftLayer=L.layerGroup().addTo(map);
function send(type,payload){window.ReactNativeWebView.postMessage(JSON.stringify({type,payload}));}
map.on('click',e=>{send('MAP_TAP',{latitude:e.latlng.lat,longitude:e.latlng.lng});});
function receive(event){let msg;try{msg=JSON.parse(event.data)}catch(e){return}if(!msg||typeof msg.type!=='string')return;
if(msg.type==='SET_PLANTATIONS'){layer.clearLayers();(msg.payload||[]).forEach(p=>{if(p.latitude==null||p.longitude==null)return;L.marker([p.latitude,p.longitude]).bindPopup('<b>'+String(p.name).replace(/[<>]/g,'')+'</b><br>'+String(p.code).replace(/[<>]/g,'')).addTo(layer);if(p.polygon_geojson){try{const g=JSON.parse(p.polygon_geojson);L.geoJSON(g,{style:{color:p.crop_color||'#087A55',weight:3,fillOpacity:.18}}).addTo(layer)}catch(e){}}});}
if(msg.type==='CENTER'){map.setView([msg.payload.latitude,msg.payload.longitude],16);}
if(msg.type==='DRAFT_ADD'){const p=msg.payload;draft.push([p.longitude,p.latitude]);drawDraft();}
if(msg.type==='DRAFT_UNDO'){draft.pop();drawDraft();}
if(msg.type==='DRAFT_RESET'){draft=[];drawDraft();}
}
function drawDraft(){draftLayer.clearLayers();draft.forEach(c=>L.circleMarker([c[1],c[0]],{radius:5,color:'#d97706'}).addTo(draftLayer));if(draft.length>1)L.polyline(draft.map(c=>[c[1],c[0]]),{color:'#d97706'}).addTo(draftLayer);if(draft.length>=3)L.polygon(draft.map(c=>[c[1],c[0]]),{color:'#d97706',fillOpacity:.12}).addTo(draftLayer);}
document.addEventListener('message',receive);window.addEventListener('message',receive);
</script></body></html>`;
```

## src\gis\polygon\geometry.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\gis\polygon\geometry.ts`

```ts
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
```

## src\navigation\AuthStack.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\navigation\AuthStack.tsx`

```tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { Session } from '../types';
const Stack=createNativeStackNavigator();
export function AuthStack({onLogin}:{onLogin:(s:Session)=>void}) {
 return <Stack.Navigator screenOptions={{headerShown:false}}><Stack.Screen name="Login">{()=><LoginScreen onLogin={onLogin}/>}</Stack.Screen></Stack.Navigator>;
}
```

## src\navigation\MainTabs.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\navigation\MainTabs.tsx`

```tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Session } from '../types';
import { DashboardScreen } from '../screens/dashboard/DashboardScreen';
import { PlantationsScreen } from '../screens/plantations/PlantationsScreen';
import { MapScreen } from '../screens/map/MapScreen';
import { ReportsScreen } from '../screens/reports/ReportsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { colors } from '../theme/colors';
const Tab=createBottomTabNavigator();
export function MainTabs({session,onLogout}:{session:Session;onLogout:()=>void}) {
 return <Tab.Navigator screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.muted,tabBarStyle:{height:62,paddingBottom:7,paddingTop:6},tabBarIcon:({color,size})=>{const names:Record<string, keyof typeof Ionicons.glyphMap>={Dashboard:'grid-outline',Kebun:'leaf-outline',Peta:'map-outline',Laporan:'document-text-outline',Profil:'person-circle-outline'};return <Ionicons name={names[route.name]||'ellipse-outline'} color={color} size={size}/>;}})}>
 <Tab.Screen name="Dashboard">{()=><DashboardScreen session={session}/>}</Tab.Screen>
 <Tab.Screen name="Kebun">{()=><PlantationsScreen session={session}/>}</Tab.Screen>
 <Tab.Screen name="Peta">{()=><MapScreen/>}</Tab.Screen>
 <Tab.Screen name="Laporan">{()=><ReportsScreen/>}</Tab.Screen>
 <Tab.Screen name="Profil">{()=><ProfileScreen session={session} onLogout={onLogout}/>}</Tab.Screen>
 </Tab.Navigator>;
}
```

## src\screens\auth\LoginScreen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\screens\auth\LoginScreen.tsx`

```tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, Pressable } from 'react-native';
import { Screen } from '../../components/common/Screen';
import { Field } from '../../components/common/Field';
import { Button } from '../../components/common/Button';
import { login } from '../../services/auth/authService';
import { Session } from '../../types';
import { colors } from '../../theme/colors';
export function LoginScreen({onLogin}:{onLogin:(s:Session)=>void}) {
 const [username,setUsername]=useState('admin'); const [password,setPassword]=useState('admin123'); const [show,setShow]=useState(false); const [busy,setBusy]=useState(false);
 const submit=async()=>{try{setBusy(true);onLogin(await login(username,password));}catch(e){Alert.alert('Login gagal',e instanceof Error?e.message:'Terjadi kesalahan');}finally{setBusy(false);}};
 return <Screen style={s.wrap}><View style={s.hero}><Text style={s.logo}>ðŸŒ¿</Text><Text style={s.title}>SIGKEBUN</Text><Text style={s.sub}>Sistem Informasi GIS Pemetaan Perkebunan</Text></View><View style={s.panel}><Text style={s.heading}>Selamat datang</Text><Text style={s.hint}>Masuk untuk mengelola data perkebunan.</Text><Field label="Username" value={username} onChangeText={setUsername} autoCapitalize="none"/><Field label="Password" value={password} onChangeText={setPassword} secureTextEntry={!show}/><Pressable onPress={()=>setShow(!show)}><Text style={s.toggle}>{show?'Sembunyikan password':'Tampilkan password'}</Text></Pressable><Button title="Masuk ke aplikasi" onPress={submit} loading={busy}/><Text style={s.demo}>Akun demo: admin / admin123  â€¢  petugas / petugas123</Text></View></Screen>;
}
const s=StyleSheet.create({wrap:{flexGrow:1,justifyContent:'center'},hero:{alignItems:'center',paddingVertical:25},logo:{fontSize:52},title:{fontSize:30,fontWeight:'900',color:colors.primary,letterSpacing:1},sub:{color:colors.muted,textAlign:'center',marginTop:6},panel:{backgroundColor:'#fff',padding:20,borderRadius:20,gap:14,borderWidth:1,borderColor:colors.border},heading:{fontSize:22,fontWeight:'800',color:colors.text},hint:{color:colors.muted,marginTop:-10},toggle:{color:colors.primary,fontWeight:'700',textAlign:'right'},demo:{fontSize:11,color:colors.muted,textAlign:'center',marginTop:4}});
```

## src\screens\dashboard\DashboardScreen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\screens\dashboard\DashboardScreen.tsx`

```tsx
import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/common/Screen';
import { StatCard } from '../../components/cards/StatCard';
import { Button } from '../../components/common/Button';
import { dashboardStats } from '../../services/plantation/plantationService';
import { Session } from '../../types';
import { colors } from '../../theme/colors';
export function DashboardScreen({session}:{session:Session}) {
 const [data,setData]=useState<{total:number;area:number;active:number;inactive:number;crops:{name:string;count:number;color:string}[]}>({total:0,area:0,active:0,inactive:0,crops:[]}); const [refresh,setRefresh]=useState(false);
 const load=async()=>{setRefresh(true);try{setData(await dashboardStats());}finally{setRefresh(false);}};
 useFocusEffect(useCallback(()=>{load();},[]));
 return <Screen><View><Text style={s.eyebrow}>SIGKEBUN / RINGKASAN</Text><Text style={s.title}>Halo, {session.name}</Text><Text style={s.sub}>Pantau kondisi dan sebaran perkebunan Anda.</Text></View><View style={s.grid}><StatCard icon="ðŸŒ³" label="Total perkebunan" value={String(data.total)}/><StatCard icon="ðŸ“" label="Total luas (ha)" value={data.area.toFixed(2)}/><StatCard icon="âœ…" label="Kebun aktif" value={String(data.active)}/><StatCard icon="â¸ï¸" label="Tidak aktif" value={String(data.inactive)}/></View><View style={s.card}><Text style={s.heading}>Distribusi jenis tanaman</Text>{data.crops.map(c=><View key={c.name} style={s.crop}><View style={[s.dot,{backgroundColor:c.color}]}/><Text style={s.cropName}>{c.name}</Text><Text style={s.count}>{c.count} kebun</Text></View>)}{data.crops.length===0&&<Text style={s.sub}>Belum ada data perkebunan. Tambahkan data pertama Anda.</Text>}</View><Text style={s.note}>Data statistik dihitung langsung dari SQLite. Tarik untuk memperbarui.</Text></Screen>;
}
const s=StyleSheet.create({eyebrow:{fontSize:11,fontWeight:'800',color:colors.primary,letterSpacing:1},title:{fontSize:27,fontWeight:'900',color:colors.text,marginTop:4},sub:{color:colors.muted,marginTop:4},grid:{flexDirection:'row',flexWrap:'wrap',gap:10},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderColor:colors.border,borderWidth:1},heading:{fontWeight:'800',fontSize:16,color:colors.text,marginBottom:12},crop:{flexDirection:'row',alignItems:'center',paddingVertical:9,borderBottomWidth:1,borderColor:colors.border},dot:{width:10,height:10,borderRadius:5,marginRight:10},cropName:{flex:1,color:colors.text,fontWeight:'600'},count:{color:colors.muted},note:{fontSize:11,color:colors.muted}});
```

## src\screens\map\MapScreen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\screens\map\MapScreen.tsx`

```tsx
import React,{useEffect,useRef,useState} from 'react';
import {View,Text,StyleSheet,Alert} from 'react-native';
import {WebView,WebViewMessageEvent} from 'react-native-webview';
import {Screen} from '../../components/common/Screen';
import {Button} from '../../components/common/Button';
import {leafletHtml} from '../../gis/leaflet/mapHtml';
import {listPlantations} from '../../services/plantation/plantationService';
import {currentLocation} from '../../services/location/locationService';
import {measurePolygon,polygonGeoJson} from '../../gis/polygon/geometry';
import {Position} from '../../types';
import {colors} from '../../theme/colors';
type MapMessage={type:'MAP_TAP';payload:{latitude:number;longitude:number}}|{type:string;payload?:unknown};
const WebViewCompat = WebView as unknown as React.ComponentType<Record<string, unknown>>;
export function MapScreen(){
 const ref=useRef<{postMessage:(message:string)=>void}>(null);const [points,setPoints]=useState<Position[]>([]);const [count,setCount]=useState(0);
 const refresh=async()=>{const rows=await listPlantations();ref.current?.postMessage(JSON.stringify({type:'SET_PLANTATIONS',payload:rows}));setCount(rows.length);};
 useEffect(()=>{const t=setTimeout(refresh,800);return()=>clearTimeout(t);},[]);
 const message=(e:WebViewMessageEvent)=>{try{const m=JSON.parse(e.nativeEvent.data) as MapMessage;if(m.type==='MAP_TAP'&&m.payload&&typeof m.payload==='object'){const p=m.payload as {latitude:number;longitude:number};const next:Position=[p.longitude,p.latitude];setPoints(old=>{const arr=[...old,next];ref.current?.postMessage(JSON.stringify({type:'DRAFT_ADD',payload:p}));return arr;});}}catch{Alert.alert('Peta','Pesan dari peta tidak valid.');}};
 const gps=async()=>{try{const p=await currentLocation();ref.current?.postMessage(JSON.stringify({type:'CENTER',payload:p}));}catch(e){Alert.alert('GPS',e instanceof Error?e.message:'Gagal mendapatkan lokasi');}};
 const undo=()=>{setPoints(p=>p.slice(0,-1));ref.current?.postMessage(JSON.stringify({type:'DRAFT_UNDO',payload:{}}));};
 const reset=()=>{setPoints([]);ref.current?.postMessage(JSON.stringify({type:'DRAFT_RESET',payload:{}}));};
 const measure=()=>{try{const m=measurePolygon(points);Alert.alert('Hasil pengukuran',`Luas: ${m.areaM2.toFixed(2)} mÂ²\\nLuas: ${m.areaHa.toFixed(4)} ha\\nKeliling: ${m.perimeterM.toFixed(2)} m\\n\\nSimpan polygon melalui formulir data kebun pada pengembangan berikutnya.`);}catch(e){Alert.alert('Polygon tidak valid',e instanceof Error?e.message:'Periksa titik polygon');}};
 return <View style={s.root}><View style={s.header}><Text style={s.title}>Peta GIS</Text><Text style={s.sub}>{count} perkebunan terdaftar â€¢ Ketuk peta untuk menambah titik polygon</Text></View><WebViewCompat ref={ref} source={{html:leafletHtml}} onMessage={message} javaScriptEnabled domStorageEnabled style={{flex:1}}/><View style={s.actions}><Button title="Lokasi saya" onPress={gps}/><Button title={`Undo (${points.length})`} secondary onPress={undo}/><Button title="Reset titik" danger onPress={reset}/><Button title="Ukur polygon" secondary onPress={measure}/></View></View>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},header:{padding:15},title:{fontSize:23,fontWeight:'900',color:colors.text},sub:{fontSize:12,color:colors.muted,marginTop:3},actions:{padding:10,flexDirection:'row',flexWrap:'wrap',gap:7,backgroundColor:'#fff'}});
```

## src\screens\plantations\PlantationsScreen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\screens\plantations\PlantationsScreen.tsx`

```tsx
import React,{useCallback,useState} from 'react';
import {View,Text,StyleSheet,TextInput,FlatList,Alert,Modal,Pressable} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {Screen} from '../../components/common/Screen';
import {Button} from '../../components/common/Button';
import {Field} from '../../components/common/Field';
import {listPlantations,getCrops,savePlantation,deletePlantation} from '../../services/plantation/plantationService';
import {CropType,Plantation,Session} from '../../types';
import {colors} from '../../theme/colors';
import {measurePolygon,polygonGeoJson} from '../../gis/polygon/geometry';
import {currentLocation} from '../../services/location/locationService';

export function PlantationsScreen({session}:{session:Session}) {
 const [rows,setRows]=useState<Plantation[]>([]);const [search,setSearch]=useState('');const [modal,setModal]=useState(false);const [editing,setEditing]=useState<Plantation|null>(null);const [crops,setCrops]=useState<CropType[]>([]);
 const [form,setForm]=useState({code:'',name:'',owner_name:'',manager_name:'',crop_type_id:1,address:'',status:'AKTIF' as 'AKTIF'|'TIDAK_AKTIF',latitude:'0.5071',longitude:'101.4478'});
 const load=async()=>{setRows(await listPlantations(search));setCrops(await getCrops());};
 useFocusEffect(useCallback(()=>{load();},[search]));
 const open=(p?:Plantation)=>{setEditing(p||null);setForm(p?{code:p.code,name:p.name,owner_name:p.owner_name,manager_name:p.manager_name,crop_type_id:p.crop_type_id,address:p.address,status:p.status,latitude:String(p.latitude),longitude:String(p.longitude)}:{code:'',name:'',owner_name:'',manager_name:'',crop_type_id:crops[0]?.id||1,address:'',status:'AKTIF',latitude:'0.5071',longitude:'101.4478'});setModal(true);};
 const save=async()=>{try{
  if(!form.code.trim()||!form.name.trim()||!form.owner_name.trim()||!form.manager_name.trim())throw new Error('Kode, nama, pemilik, dan pengelola wajib diisi.');
  const lat=Number(form.latitude),lng=Number(form.longitude);if(!Number.isFinite(lat)||Math.abs(lat)>90||!Number.isFinite(lng)||Math.abs(lng)>180)throw new Error('Koordinat tidak valid.');
  const input={...form,latitude:lat,longitude:lng,area_m2:0,area_ha:0,perimeter_m:0,polygon_geojson:null};
  await savePlantation(input,editing?.id);setModal(false);await load();Alert.alert('Berhasil','Data perkebunan tersimpan.');
 }catch(e){Alert.alert('Tidak dapat menyimpan',e instanceof Error?e.message:'Periksa data');}};
 const remove=(p:Plantation)=>{if(session.role!=='ADMIN'){Alert.alert('Akses ditolak','Hanya ADMIN yang dapat menghapus data.');return;}Alert.alert('Hapus kebun',`Hapus ${p.name}?`,[{text:'Batal'},{text:'Hapus',style:'destructive',onPress:async()=>{await deletePlantation(p.id);load();}}]);};
 const locate=async()=>{try{const p=await currentLocation();setForm(f=>({...f,latitude:String(p.latitude),longitude:String(p.longitude)}));}catch(e){Alert.alert('GPS',e instanceof Error?e.message:'Lokasi gagal');}};
 return <View style={s.root}><View style={s.head}><Text style={s.title}>Data Perkebunan</Text><Text style={s.sub}>Kelola informasi kebun dan lokasi.</Text></View><TextInput value={search} onChangeText={setSearch} placeholder="Cari nama atau kode kebun..." placeholderTextColor={colors.muted} style={s.search}/><View style={{paddingHorizontal:16}}><Button title="+ Tambah perkebunan" onPress={()=>open()}/></View><FlatList data={rows} keyExtractor={p=>String(p.id)} contentContainerStyle={{padding:16,gap:10}} ListEmptyComponent={<Text style={s.empty}>Belum ada data. Tambahkan perkebunan pertama.</Text>} renderItem={({item})=><View style={s.item}><View style={{flex:1}}><Text style={s.code}>{item.code} â€¢ {item.status}</Text><Text style={s.name}>{item.name}</Text><Text style={s.meta}>{item.crop_name} Â· {item.area_ha.toFixed(3)} ha</Text><Text style={s.meta}>{item.address}</Text></View><View style={{gap:6}}><Pressable onPress={()=>open(item)}><Text style={s.action}>Edit</Text></Pressable><Pressable onPress={()=>remove(item)}><Text style={[s.action,{color:colors.danger}]}>Hapus</Text></Pressable></View></View>}/><Modal visible={modal} animationType="slide" onRequestClose={()=>setModal(false)}><Screen><Text style={s.title}>{editing?'Edit':'Tambah'} perkebunan</Text><Field label="Kode kebun" value={form.code} onChangeText={v=>setForm(f=>({...f,code:v.toUpperCase()}))}/><Field label="Nama kebun" value={form.name} onChangeText={v=>setForm(f=>({...f,name:v}))}/><Field label="Pemilik" value={form.owner_name} onChangeText={v=>setForm(f=>({...f,owner_name:v}))}/><Field label="Pengelola" value={form.manager_name} onChangeText={v=>setForm(f=>({...f,manager_name:v}))}/><Text style={s.label}>Jenis tanaman</Text><View style={s.chips}>{crops.map(c=><Pressable key={c.id} onPress={()=>setForm(f=>({...f,crop_type_id:c.id}))} style={[s.chip,form.crop_type_id===c.id&&s.selected]}><Text style={{color:form.crop_type_id===c.id?'#fff':colors.text}}>{c.name}</Text></Pressable>)}</View><Field label="Alamat/lokasi" value={form.address} onChangeText={v=>setForm(f=>({...f,address:v}))}/><Field label="Latitude" keyboardType="decimal-pad" value={form.latitude} onChangeText={v=>setForm(f=>({...f,latitude:v}))}/><Field label="Longitude" keyboardType="decimal-pad" value={form.longitude} onChangeText={v=>setForm(f=>({...f,longitude:v}))}/><Button title="Ambil koordinat GPS" secondary onPress={locate}/><View style={s.chips}><Button title="Aktif" secondary={form.status!=='AKTIF'} onPress={()=>setForm(f=>({...f,status:'AKTIF'}))}/><Button title="Tidak aktif" secondary={form.status!=='TIDAK_AKTIF'} onPress={()=>setForm(f=>({...f,status:'TIDAK_AKTIF'}))}/></View><Button title="Simpan data" onPress={save}/><Button title="Batal" secondary onPress={()=>setModal(false)}/></Screen></Modal></View>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},head:{padding:18,paddingBottom:10},title:{fontSize:24,fontWeight:'900',color:colors.text},sub:{color:colors.muted,marginTop:4},search:{marginHorizontal:16,marginBottom:12,backgroundColor:'#fff',borderRadius:12,padding:13,borderWidth:1,borderColor:colors.border,color:colors.text},item:{backgroundColor:'#fff',padding:15,borderRadius:15,borderWidth:1,borderColor:colors.border,flexDirection:'row',gap:10},code:{fontSize:11,color:colors.primary,fontWeight:'800'},name:{fontSize:16,color:colors.text,fontWeight:'800',marginVertical:4},meta:{fontSize:12,color:colors.muted,marginTop:2},action:{fontWeight:'800',color:colors.primary,padding:4},empty:{textAlign:'center',color:colors.muted,marginTop:50},label:{fontWeight:'700',color:colors.text},chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{padding:10,borderRadius:10,backgroundColor:'#edf2ee'},selected:{backgroundColor:colors.primary}});
```

## src\screens\profile\ProfileScreen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\screens\profile\ProfileScreen.tsx`

```tsx
import React from 'react';
import {Text,View,StyleSheet,Alert} from 'react-native';
import {Screen} from '../../components/common/Screen';
import {Button} from '../../components/common/Button';
import {logout} from '../../services/auth/authService';
import {Session} from '../../types';
import {APP_VERSION} from '../../constants/config';
import {colors} from '../../theme/colors';
export function ProfileScreen({session,onLogout}:{session:Session;onLogout:()=>void}){
 const signout=()=>Alert.alert('Keluar aplikasi','Yakin ingin mengakhiri sesi?', [{text:'Batal'},{text:'Keluar',style:'destructive',onPress:async()=>{await logout();onLogout();}}]);
 return <Screen><Text style={s.title}>Profil Pengguna</Text><View style={s.profile}><Text style={s.avatar}>ðŸ‘¤</Text><Text style={s.name}>{session.name}</Text><Text style={s.muted}>@{session.username}</Text><Text style={s.role}>{session.role}</Text></View><View style={s.card}><Text style={s.label}>Nama aplikasi</Text><Text style={s.value}>SIGKEBUN</Text><Text style={s.label}>Versi</Text><Text style={s.value}>{APP_VERSION}</Text><Text style={s.label}>Peran akses</Text><Text style={s.value}>{session.role==='ADMIN'?'Administrator â€“ akses pengelolaan':'Petugas Lapangan â€“ akses operasional'}</Text></View><Text style={s.warning}>Autentikasi dan database pada versi ini berjalan lokal di perangkat. Ini prototipe pembelajaran, bukan pengganti backend autentikasi produksi.</Text><Button title="Logout" danger onPress={signout}/></Screen>;
}
const s=StyleSheet.create({title:{fontSize:25,fontWeight:'900',color:colors.text},profile:{backgroundColor:'#fff',padding:24,borderRadius:18,alignItems:'center',borderColor:colors.border,borderWidth:1},avatar:{fontSize:42},name:{fontSize:21,fontWeight:'900',color:colors.text,marginTop:8},muted:{color:colors.muted},role:{marginTop:10,color:colors.primary,fontWeight:'900',backgroundColor:colors.secondary,paddingHorizontal:14,paddingVertical:6,borderRadius:20},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderColor:colors.border,borderWidth:1,gap:6},label:{fontSize:12,color:colors.muted,marginTop:7},value:{fontWeight:'700',color:colors.text},warning:{color:'#8A5A10',backgroundColor:'#FFF4D8',padding:13,borderRadius:12,fontSize:12}});
```

## src\screens\reports\ReportsScreen.tsx

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\screens\reports\ReportsScreen.tsx`

```tsx
import React,{useState} from 'react';
import {Text,View,StyleSheet,Alert} from 'react-native';
import {Screen} from '../../components/common/Screen';
import {Button} from '../../components/common/Button';
import {dashboardStats} from '../../services/plantation/plantationService';
import {createPdfReport} from '../../services/reports/reportService';
import {exportGeoJSON,importGeoJSON} from '../../services/geojson/geojsonService';
import {colors} from '../../theme/colors';
export function ReportsScreen(){
 const [busy,setBusy]=useState(false);
 const run=async(fn:()=>Promise<unknown>,title:string)=>{try{setBusy(true);const r=await fn();Alert.alert(title,typeof r==='number'?`${r} fitur diekspor.`:r&&typeof r==='object'&&'imported'in r?`Berhasil: ${(r as unknown as {imported:number}).imported}, dilewati: ${(r as unknown as {skipped:number}).skipped}`:'Proses selesai.');}catch(e){Alert.alert('Gagal',e instanceof Error?e.message:'Operasi gagal');}finally{setBusy(false);}};
 const [stats,setStats]=useState({total:0,area:0,active:0,inactive:0});
 React.useEffect(()=>{dashboardStats().then(setStats);},[]);
 return <Screen><Text style={s.title}>Laporan & Data Spasial</Text><Text style={s.sub}>Ringkasan kondisi perkebunan dan pertukaran data.</Text><View style={s.card}><Text style={s.heading}>Ringkasan saat ini</Text><Text style={s.metric}>{stats.total} kebun</Text><Text style={s.sub}>{stats.area.toFixed(3)} hektare total luas</Text><Text style={s.sub}>{stats.active} aktif â€¢ {stats.inactive} tidak aktif</Text></View><View style={s.card}><Text style={s.heading}>Dokumen laporan</Text><Text style={s.sub}>Buat laporan PDF berisi statistik dan daftar kebun.</Text><Button title="Buat & bagikan PDF" onPress={()=>run(createPdfReport,'PDF siap') } loading={busy}/></View><View style={s.card}><Text style={s.heading}>GeoJSON</Text><Text style={s.sub}>Ekspor polygon tersimpan atau impor FeatureCollection GeoJSON.</Text><Button title="Ekspor GeoJSON" onPress={()=>run(exportGeoJSON,'Ekspor selesai')} secondary loading={busy}/><Button title="Impor GeoJSON" onPress={()=>run(importGeoJSON,'Hasil impor')} loading={busy}/></View></Screen>;
}
const s=StyleSheet.create({title:{fontSize:25,fontWeight:'900',color:colors.text},sub:{color:colors.muted},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderWidth:1,borderColor:colors.border,gap:10},heading:{fontWeight:'800',fontSize:17,color:colors.text},metric:{fontSize:26,fontWeight:'900',color:colors.primary}});
```

## src\services\auth\authService.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\services\auth\authService.ts`

```ts
import * as Crypto from 'expo-crypto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { database } from '../../database';
import { Session, UserRole } from '../../types';

const SESSION_KEY = 'sigkebun.session.v1';
export async function login(username: string, password: string): Promise<Session> {
  if (!username.trim() || !password) throw new Error('Username dan password wajib diisi.');
  const db = await database();
  const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `sigkebun-demo:${password}`);
  const user = await db.getFirstAsync<{id:number;username:string;name:string;role:UserRole}>(
    'SELECT id,username,name,role FROM users WHERE username=? AND password_hash=? AND active=1',
    username.trim(), hash
  );
  if (!user) throw new Error('Username atau password salah.');
  const session: Session = user;
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}
export async function getSession(): Promise<Session | null> {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw) as Session; } catch { await AsyncStorage.removeItem(SESSION_KEY); return null; }
}
export async function logout() { await AsyncStorage.removeItem(SESSION_KEY); }
```

## src\services\geojson\geojsonService.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\services\geojson\geojsonService.ts`

```ts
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
        const ring=f.geometry.coordinates[0]; const points=ring.slice(0,-1);
        if (points.length < 3 || points.some((point) => !Array.isArray(point) || point.length < 2 || point.some((value) => typeof value !== 'number'))) throw new Error('Koordinat Polygon tidak valid.');
        const m=measurePolygon(points);
        const p=f.properties||{}; const code=String(p.code||'').trim();
        const name=String(p.name||'').trim(); const crop=crops.find(c=>c.name===String(p.crop_type||''))||crops[0];
        if(!code||!name||!crop) throw new Error('Atribut wajib tidak lengkap.');
        const exists=await db.getFirstAsync<{id:number}>('SELECT id FROM plantations WHERE code=?',code);
        if(exists){skipped++;continue;}
        const now=new Date().toISOString();
        await db.runAsync(`INSERT INTO plantations(code,name,owner_name,manager_name,crop_type_id,address,status,latitude,longitude,area_m2,area_ha,perimeter_m,polygon_geojson,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
          code,name,String(p.owner_name||'-'),String(p.manager_name||'-'),crop.id,'Impor GeoJSON',p.status==='TIDAK_AKTIF'?'TIDAK_AKTIF':'AKTIF',points[0][1],points[0][0],m.areaM2,m.areaHa,m.perimeterM,JSON.stringify(f.geometry),now,now);
        imported++;
      }catch{skipped++;}
    }
  });
  return {imported,skipped};
}
```

## src\services\location\locationService.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\services\location\locationService.ts`

```ts
import * as Location from 'expo-location';
export async function currentLocation() {
  const permission=await Location.requestForegroundPermissionsAsync();
  if(!permission.granted) throw new Error('Izin lokasi ditolak. Aktifkan izin lokasi untuk SIGKEBUN.');
  const enabled=await Location.hasServicesEnabledAsync();
  if(!enabled) throw new Error('GPS/lokasi perangkat sedang tidak aktif.');
  const result=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
  return {latitude:result.coords.latitude,longitude:result.coords.longitude};
}
```

## src\services\plantation\plantationService.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\services\plantation\plantationService.ts`

```ts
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
```

## src\services\reports\reportService.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\services\reports\reportService.ts`

```ts
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { dashboardStats, listPlantations } from '../plantation/plantationService';

export async function createPdfReport() {
  const [stats, rows] = await Promise.all([dashboardStats(), listPlantations()]);
  const cropRows = stats.crops.filter((crop) => crop.count > 0).map((crop) => `<tr><td>${escapeHtml(crop.name)}</td><td>${crop.count}</td></tr>`).join('');
  const plantationRows = rows.length ? rows.map((p) => `<tr><td>${escapeHtml(p.code)}</td><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.crop_name || '-')}</td><td>${escapeHtml(p.owner_name)}</td><td>${escapeHtml(p.address)}</td><td>${p.area_ha.toFixed(3)}</td><td>${p.perimeter_m.toFixed(1)}</td><td>${p.status === 'AKTIF' ? 'Aktif' : 'Tidak aktif'}</td></tr>`).join('') : '<tr><td colspan="8" class="empty">Belum ada data kebun.</td></tr>';
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>@page{margin:18mm 12mm}body{font-family:Arial,sans-serif;color:#17372a;font-size:11px}h1{color:#087a55;margin-bottom:4px}h2{color:#087a55;border-bottom:2px solid #dce7df;padding-bottom:5px;margin-top:22px}.meta,.footer{color:#66776d}.stats{display:flex;gap:8px;margin:12px 0}.stat{flex:1;background:#e8f5ed;border-radius:6px;padding:10px;text-align:center}.stat b{display:block;font-size:18px;color:#087a55;margin-bottom:3px}table{width:100%;border-collapse:collapse;font-size:9px;margin-top:8px}th,td{border:1px solid #cbded2;padding:5px;text-align:left;vertical-align:top}th{background:#e8f5ed}.empty{text-align:center;color:#66776d;padding:18px}.footer{margin-top:24px;font-size:9px}</style></head><body><h1>Laporan SIGKEBUN</h1><p class="meta">Laporan data perkebunan dan statistik spasial<br>Dibuat: ${escapeHtml(new Date().toLocaleString('id-ID'))}</p><h2>Statistik</h2><div class="stats"><div class="stat"><b>${stats.total}</b>Total kebun</div><div class="stat"><b>${stats.area.toFixed(3)}</b>Total luas (ha)</div><div class="stat"><b>${stats.active}</b>Aktif</div><div class="stat"><b>${stats.inactive}</b>Tidak aktif</div></div><table><thead><tr><th>Jenis tanaman</th><th>Jumlah kebun</th></tr></thead><tbody>${cropRows || '<tr><td colspan="2" class="empty">Belum ada statistik tanaman.</td></tr>'}</tbody></table><h2>Daftar Kebun</h2><table><thead><tr><th>Kode</th><th>Nama kebun</th><th>Tanaman</th><th>Pemilik</th><th>Alamat</th><th>Luas (ha)</th><th>Keliling (m)</th><th>Status</th></tr></thead><tbody>${plantationRows}</tbody></table><p class="footer">SIGKEBUN â€“ Sistem Informasi GIS Pemetaan Perkebunan</p></body></html>`;
  const result = await Print.printToFileAsync({ html });
  if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(result.uri, { mimeType: 'application/pdf', dialogTitle: 'Laporan SIGKEBUN' });
  return result.uri;
}

function escapeHtml(value: string) { return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character] || character)); }
```

## src\theme\colors.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\theme\colors.ts`

```ts
export const colors = {
  primary: '#087A55', primaryDark: '#075B42', secondary: '#DDF4E9',
  background: '#F4F7F5', surface: '#FFFFFF', text: '#172B24',
  muted: '#718078', border: '#E2EAE5', danger: '#C63D3D',
  warning: '#D68B18', blue: '#3478C7', pale: '#EEF7F1'
};
```

## src\theme\spacing.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\theme\spacing.ts`

```ts
export const spacing = { xs: 4, sm: 8, md: 14, lg: 20, xl: 28 };
```

## src\types\index.ts

Alamat absolut: `D:\\ADSP(android studio projec)\\Android React Native\\SIGKEBUN_Project\\SIGKEBUN\\src\types\index.ts`

```ts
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
```


File yang didokumentasikan: 30. `node_modules`, cache Expo, dan hasil build tidak disertakan karena bukan source code aplikasi.

