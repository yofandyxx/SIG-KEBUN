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
 return <Screen style={s.wrap}><View style={s.hero}><Text style={s.logo}>🌿</Text><Text style={s.title}>SIGKEBUN</Text><Text style={s.sub}>Sistem Informasi GIS Pemetaan Perkebunan</Text></View><View style={s.panel}><Text style={s.heading}>Selamat datang</Text><Text style={s.hint}>Masuk untuk mengelola data perkebunan.</Text><Field label="Username" value={username} onChangeText={setUsername} autoCapitalize="none"/><Field label="Password" value={password} onChangeText={setPassword} secureTextEntry={!show}/><Pressable onPress={()=>setShow(!show)}><Text style={s.toggle}>{show?'Sembunyikan password':'Tampilkan password'}</Text></Pressable><Button title="Masuk ke aplikasi" onPress={submit} loading={busy}/><Text style={s.demo}>Akun demo: admin / admin123  •  petugas / petugas123</Text></View></Screen>;
}
const s=StyleSheet.create({wrap:{flexGrow:1,justifyContent:'center'},hero:{alignItems:'center',paddingVertical:25},logo:{fontSize:52},title:{fontSize:30,fontWeight:'900',color:colors.primary,letterSpacing:1},sub:{color:colors.muted,textAlign:'center',marginTop:6},panel:{backgroundColor:'#fff',padding:20,borderRadius:20,gap:14,borderWidth:1,borderColor:colors.border},heading:{fontSize:22,fontWeight:'800',color:colors.text},hint:{color:colors.muted,marginTop:-10},toggle:{color:colors.primary,fontWeight:'700',textAlign:'right'},demo:{fontSize:11,color:colors.muted,textAlign:'center',marginTop:4}});
