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
 return <Screen><View><Text style={s.eyebrow}>SIGKEBUN / RINGKASAN</Text><Text style={s.title}>Halo, {session.name}</Text><Text style={s.sub}>Pantau kondisi dan sebaran perkebunan Anda.</Text></View><View style={s.grid}><StatCard icon="🌳" label="Total perkebunan" value={String(data.total)}/><StatCard icon="📐" label="Total luas (ha)" value={data.area.toFixed(2)}/><StatCard icon="✅" label="Kebun aktif" value={String(data.active)}/><StatCard icon="⏸️" label="Tidak aktif" value={String(data.inactive)}/></View><View style={s.card}><Text style={s.heading}>Distribusi jenis tanaman</Text>{data.crops.map(c=><View key={c.name} style={s.crop}><View style={[s.dot,{backgroundColor:c.color}]}/><Text style={s.cropName}>{c.name}</Text><Text style={s.count}>{c.count} kebun</Text></View>)}{data.crops.length===0&&<Text style={s.sub}>Belum ada data perkebunan. Tambahkan data pertama Anda.</Text>}</View><Text style={s.note}>Data statistik dihitung langsung dari SQLite. Tarik untuk memperbarui.</Text></Screen>;
}
const s=StyleSheet.create({eyebrow:{fontSize:11,fontWeight:'800',color:colors.primary,letterSpacing:1},title:{fontSize:27,fontWeight:'900',color:colors.text,marginTop:4},sub:{color:colors.muted,marginTop:4},grid:{flexDirection:'row',flexWrap:'wrap',gap:10},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderColor:colors.border,borderWidth:1},heading:{fontWeight:'800',fontSize:16,color:colors.text,marginBottom:12},crop:{flexDirection:'row',alignItems:'center',paddingVertical:9,borderBottomWidth:1,borderColor:colors.border},dot:{width:10,height:10,borderRadius:5,marginRight:10},cropName:{flex:1,color:colors.text,fontWeight:'600'},count:{color:colors.muted},note:{fontSize:11,color:colors.muted}});
