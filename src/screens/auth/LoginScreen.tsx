import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/common/Screen';
import { Field } from '../../components/common/Field';
import { Button } from '../../components/common/Button';
import { login } from '../../services/auth/authService';
import { Session } from '../../types';
import { colors } from '../../theme/colors';
export function LoginScreen({onLogin}:{onLogin:(s:Session)=>void}) {
 const [username,setUsername]=useState('admin'); const [password,setPassword]=useState('admin123'); const [show,setShow]=useState(false); const [busy,setBusy]=useState(false);
 const submit=async()=>{try{setBusy(true);onLogin(await login(username,password));}catch(e){Alert.alert('Login gagal',e instanceof Error?e.message:'Terjadi kesalahan');}finally{setBusy(false);}};
 return <Screen style={s.wrap}><View style={s.hero}><View style={s.mark}><Ionicons name="leaf" size={30} color="#B5E7C9"/></View><Text style={s.kicker}>SISTEM INFORMASI PERKEBUNAN</Text><Text style={s.title}>SIGKEBUN</Text><Text style={s.sub}>Pemetaan dan kendali operasional, langsung dari lapangan.</Text></View><View style={s.panel}><Text style={s.heading}>Selamat datang</Text><Text style={s.hint}>Masuk untuk mengelola data perkebunan.</Text><Field label="Username" value={username} onChangeText={setUsername} autoCapitalize="none"/><Field label="Password" value={password} onChangeText={setPassword} secureTextEntry={!show}/><Pressable accessibilityRole="button" accessibilityLabel={show?'Sembunyikan password':'Tampilkan password'} accessibilityHint="Mengubah visibilitas password" onPress={()=>setShow(!show)}><Text style={s.toggle}>{show?'Sembunyikan password':'Tampilkan password'}</Text></Pressable><Button title="Masuk ke aplikasi" onPress={submit} loading={busy}/><Text style={s.demo}>Akun demo: admin / admin123  •  petugas / petugas123</Text></View></Screen>;
}
const s=StyleSheet.create({wrap:{flexGrow:1,justifyContent:'center'},hero:{backgroundColor:colors.ink,padding:24,borderRadius:16,marginBottom:14},mark:{width:54,height:54,borderRadius:16,backgroundColor:colors.primaryDark,alignItems:'center',justifyContent:'center',marginBottom:22},kicker:{fontSize:10,fontWeight:'900',letterSpacing:1.4,color:'#B5E7C9'},title:{fontSize:31,fontWeight:'900',color:'#FFFEFA',letterSpacing:1,marginTop:7},sub:{color:'#C8D9CF',marginTop:7,lineHeight:20},panel:{backgroundColor:colors.surface,padding:20,borderRadius:14,gap:14,borderWidth:1,borderColor:colors.border},heading:{fontSize:22,fontWeight:'900',color:colors.text},hint:{color:colors.muted,marginTop:-10},toggle:{color:colors.primary,fontWeight:'800',textAlign:'right'},demo:{fontSize:11,color:colors.muted,textAlign:'center',marginTop:4}});
