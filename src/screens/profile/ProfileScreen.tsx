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
 return <Screen><Text style={s.title}>Profil Pengguna</Text><View style={s.profile}><Text style={s.avatar}>👤</Text><Text style={s.name}>{session.name}</Text><Text style={s.muted}>@{session.username}</Text><Text style={s.role}>{session.role}</Text></View><View style={s.card}><Text style={s.label}>Nama aplikasi</Text><Text style={s.value}>SIGKEBUN</Text><Text style={s.label}>Versi</Text><Text style={s.value}>{APP_VERSION}</Text><Text style={s.label}>Peran akses</Text><Text style={s.value}>{session.role==='ADMIN'?'Administrator – akses pengelolaan':'Petugas Lapangan – akses operasional'}</Text></View><Text style={s.warning}>Autentikasi dan database pada versi ini berjalan lokal di perangkat. Ini prototipe pembelajaran, bukan pengganti backend autentikasi produksi.</Text><Button title="Logout" danger onPress={signout}/></Screen>;
}
const s=StyleSheet.create({title:{fontSize:25,fontWeight:'900',color:colors.text},profile:{backgroundColor:'#fff',padding:24,borderRadius:18,alignItems:'center',borderColor:colors.border,borderWidth:1},avatar:{fontSize:42},name:{fontSize:21,fontWeight:'900',color:colors.text,marginTop:8},muted:{color:colors.muted},role:{marginTop:10,color:colors.primary,fontWeight:'900',backgroundColor:colors.secondary,paddingHorizontal:14,paddingVertical:6,borderRadius:20},card:{backgroundColor:'#fff',padding:17,borderRadius:16,borderColor:colors.border,borderWidth:1,gap:6},label:{fontSize:12,color:colors.muted,marginTop:7},value:{fontWeight:'700',color:colors.text},warning:{color:'#8A5A10',backgroundColor:'#FFF4D8',padding:13,borderRadius:12,fontSize:12}});
