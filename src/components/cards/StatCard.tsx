import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
export function StatCard({label,value,icon}:{label:string;value:string;icon:keyof typeof Ionicons.glyphMap}) {
 return <View accessible accessibilityLabel={`${label}: ${value}`} style={s.card}><View style={s.iconWrap}><Ionicons name={icon} size={17} color={colors.primary}/></View><Text style={s.value} adjustsFontSizeToFit numberOfLines={1}>{value}</Text><Text style={s.label}>{label}</Text></View>;
}
const s=StyleSheet.create({card:{backgroundColor:colors.surface,borderRadius:12,padding:15,borderWidth:1,borderColor:colors.border,flex:1,minWidth:'44%',shadowColor:'#12352B',shadowOpacity:.04,shadowRadius:8,shadowOffset:{width:0,height:3},elevation:1},iconWrap:{width:32,height:32,borderRadius:9,backgroundColor:colors.pale,alignItems:'center',justifyContent:'center'},value:{fontSize:25,fontWeight:'900',color:colors.text,marginTop:12},label:{fontSize:12,color:colors.muted,marginTop:3}});
