import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
export function Button({title,onPress,secondary=false,danger=false,loading=false,style}:{title:string;onPress:()=>void;secondary?:boolean;danger?:boolean;loading?:boolean;style?:ViewStyle}) {
 return <Pressable disabled={loading} onPress={onPress} style={[s.btn,{backgroundColor:danger?colors.danger:secondary?colors.secondary:colors.primary},style]}>{loading?<ActivityIndicator color={secondary?colors.primary:'#fff'}/>:<Text style={[s.text,{color:secondary?colors.primary:'#fff'}]}>{title}</Text>}</Pressable>;
}
const s=StyleSheet.create({btn:{padding:14,borderRadius:13,alignItems:'center',justifyContent:'center'},text:{fontWeight:'700',fontSize:14}});
