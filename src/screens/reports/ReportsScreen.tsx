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
 return <Screen><Text style={s.title}>Laporan & Data Spasial</Text><Text style={s.sub}>Ringkasan kondisi perkebunan dan pertukaran data.</Text><View style={s.card}><Text style={s.heading}>Ringkasan saat ini</Text><Text style={s.metric}>{stats.total} kebun</Text><Text style={s.sub}>{stats.area.toFixed(3)} hektare total luas</Text><Text style={s.sub}>{stats.active} aktif • {stats.inactive} tidak aktif</Text></View><View style={s.card}><Text style={s.heading}>Dokumen laporan</Text><Text style={s.sub}>Buat laporan PDF berisi statistik dan daftar kebun.</Text><Button title="Buat & bagikan PDF" onPress={()=>run(createPdfReport,'PDF siap') } loading={busy}/></View><View style={s.card}><Text style={s.heading}>GeoJSON</Text><Text style={s.sub}>Ekspor polygon tersimpan atau impor FeatureCollection GeoJSON.</Text><Button title="Ekspor GeoJSON" onPress={()=>run(exportGeoJSON,'Ekspor selesai')} secondary loading={busy}/><Button title="Impor GeoJSON" onPress={()=>run(importGeoJSON,'Hasil impor')} loading={busy}/></View></Screen>;
}
const s=StyleSheet.create({title:{fontSize:25,fontWeight:'900',color:colors.text},sub:{color:colors.muted},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderWidth:1,borderColor:colors.border,gap:10},heading:{fontWeight:'800',fontSize:17,color:colors.text},metric:{fontSize:26,fontWeight:'900',color:colors.primary}});
