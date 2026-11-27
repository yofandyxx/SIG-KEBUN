import React,{useCallback,useRef,useState} from 'react';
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
 const ref=useRef<{postMessage:(message:string)=>void}>(null);const [points,setPoints]=useState<Position[]>([]);const [count,setCount]=useState(0);const [ready,setReady]=useState(false);
 const refresh=useCallback(async()=>{if(!ready)return;try{const rows=await listPlantations();ref.current?.postMessage(JSON.stringify({type:'SET_PLANTATIONS',payload:rows}));setCount(rows.length);}catch(e){Alert.alert('Peta',e instanceof Error?e.message:'Gagal memuat data peta.');}},[ready]);
 React.useEffect(()=>{refresh();},[refresh]);
 const message=(e:WebViewMessageEvent)=>{try{const m=JSON.parse(e.nativeEvent.data) as MapMessage;if(m.type==='MAP_TAP'&&m.payload&&typeof m.payload==='object'){const p=m.payload as {latitude:number;longitude:number};const next:Position=[p.longitude,p.latitude];setPoints(old=>{const arr=[...old,next];ref.current?.postMessage(JSON.stringify({type:'DRAFT_ADD',payload:p}));return arr;});}}catch{Alert.alert('Peta','Pesan dari peta tidak valid.');}};
 const gps=async()=>{try{const p=await currentLocation();ref.current?.postMessage(JSON.stringify({type:'CENTER',payload:p}));}catch(e){Alert.alert('GPS',e instanceof Error?e.message:'Gagal mendapatkan lokasi');}};
 const undo=()=>{setPoints(p=>p.slice(0,-1));ref.current?.postMessage(JSON.stringify({type:'DRAFT_UNDO',payload:{}}));};
 const reset=()=>{setPoints([]);ref.current?.postMessage(JSON.stringify({type:'DRAFT_RESET',payload:{}}));};
 const measure=()=>{try{const m=measurePolygon(points);Alert.alert('Hasil pengukuran',`Luas: ${m.areaM2.toFixed(2)} m²\\nLuas: ${m.areaHa.toFixed(4)} ha\\nKeliling: ${m.perimeterM.toFixed(2)} m\\n\\nSimpan polygon melalui formulir data kebun pada pengembangan berikutnya.`);}catch(e){Alert.alert('Polygon tidak valid',e instanceof Error?e.message:'Periksa titik polygon');}};
 return <View style={s.root}><View style={s.header}><Text style={s.title}>Peta GIS</Text><Text style={s.sub}>{count} perkebunan terdaftar • Ketuk peta untuk menambah titik polygon</Text></View><WebViewCompat ref={ref} source={{html:leafletHtml}} onLoadEnd={()=>setReady(true)} onMessage={message} javaScriptEnabled domStorageEnabled style={{flex:1}}/><View style={s.actions}><Button title="Lokasi saya" onPress={gps}/><Button title={`Undo (${points.length})`} secondary onPress={undo}/><Button title="Reset titik" danger onPress={reset}/><Button title="Ukur polygon" secondary onPress={measure}/></View></View>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},header:{padding:15},title:{fontSize:23,fontWeight:'900',color:colors.text},sub:{fontSize:12,color:colors.muted,marginTop:3},actions:{padding:10,flexDirection:'row',flexWrap:'wrap',gap:7,backgroundColor:'#fff'}});
