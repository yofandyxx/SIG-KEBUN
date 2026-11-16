import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
export function StatCard({label,value,icon}:{label:string;value:string;icon:string}) {
 return <View style={s.card}><Text style={s.icon}>{icon}</Text><Text style={s.value}>{value}</Text><Text style={s.label}>{label}</Text></View>;
}
const s=StyleSheet.create({card:{backgroundColor:'#fff',borderRadius:16,padding:15,borderWidth:1,borderColor:colors.border,flex:1,minWidth:'44%'},icon:{fontSize:20},value:{fontSize:23,fontWeight:'800',color:colors.text,marginTop:8},label:{fontSize:12,color:colors.muted,marginTop:3}});
