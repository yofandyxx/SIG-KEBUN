import React,{useCallback,useState} from 'react';
import {Text,View,StyleSheet,Alert} from 'react-native';
import {Screen} from '../../components/common/Screen';
import {Button} from '../../components/common/Button';
import {dashboardStats} from '../../services/plantation/plantationService';
import {createPdfReport} from '../../services/reports/reportService';
import {exportGeoJSON,importGeoJSON} from '../../services/geojson/geojsonService';
import {colors} from '../../theme/colors';
import {useFocusEffect} from '@react-navigation/native';
export function ReportsScreen(){
 const [busy,setBusy]=useState(false); const [error,setError]=useState<string|null>(null);
 const run=async(fn:()=>Promise<unknown>,title:string)=>{try{setBusy(true);const r=await fn();await load();const result=r as {imported?:number;skipped?:number};Alert.alert(title,typeof r==='number'?`${r} fitur diekspor.`:r&&typeof r==='object'&&typeof result.imported==='number'?`Berhasil: ${result.imported}, dilewati: ${result.skipped ?? 0}`:'Proses selesai.');}catch(e){setError(e instanceof Error?e.message:'Operasi gagal.');Alert.alert('Gagal',e instanceof Error?e.message:'Operasi gagal');}finally{setBusy(false);}};
 const [stats,setStats]=useState({total:0,area:0,active:0,inactive:0});
 const load=useCallback(async()=>{try{setError(null);setStats(await dashboardStats());}catch(e){const message=e instanceof Error?e.message:'Gagal memuat laporan.';setError(message);Alert.alert('Gagal memuat laporan',message);}},[]);
 useFocusEffect(useCallback(()=>{load();},[load]));
 if(error) return <Screen><Text style={s.title}>Laporan & Data Spasial</Text><Text style={{color:colors.danger}}>{error}</Text><Button title="Coba lagi" onPress={load} /></Screen>;
 return <Screen><Text style={s.title}>Laporan & Data Spasial</Text><Text style={s.sub}>Ringkasan kondisi perkebunan dan pertukaran data.</Text><View style={s.card}><Text style={s.heading}>Ringkasan saat ini</Text><Text style={s.metric}>{stats.total} kebun</Text><Text style={s.sub}>{stats.area.toFixed(3)} hektare total luas</Text><Text style={s.sub}>{stats.active} aktif • {stats.inactive} tidak aktif</Text></View><View style={s.card}><Text style={s.heading}>Dokumen laporan</Text><Text style={s.sub}>Buat laporan PDF berisi statistik dan daftar kebun.</Text><Button title="Buat & bagikan PDF" onPress={()=>run(createPdfReport,'PDF siap') } loading={busy}/></View><View style={s.card}><Text style={s.heading}>GeoJSON</Text><Text style={s.sub}>Ekspor polygon tersimpan atau impor FeatureCollection GeoJSON.</Text><Button title="Ekspor GeoJSON" onPress={()=>run(exportGeoJSON,'Ekspor selesai')} secondary loading={busy}/><Button title="Impor GeoJSON" onPress={()=>run(importGeoJSON,'Hasil impor')} loading={busy}/></View></Screen>;
}
const s=StyleSheet.create({title:{fontSize:25,fontWeight:'900',color:colors.text},sub:{color:colors.muted},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderWidth:1,borderColor:colors.border,gap:10},heading:{fontWeight:'800',fontSize:17,color:colors.text},metric:{fontSize:26,fontWeight:'900',color:colors.primary}});
