import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
export function Button({title,onPress,secondary=false,danger=false,loading=false,style}:{title:string;onPress:()=>void;secondary?:boolean;danger?:boolean;loading?:boolean;style?:ViewStyle}) {
 return <Pressable accessibilityRole="button" disabled={loading} onPress={onPress} style={({pressed})=>[s.btn,{backgroundColor:danger?colors.danger:secondary?colors.secondary:colors.primary,opacity:pressed?.82:1},style]}>{loading?<ActivityIndicator color={secondary?colors.primary:'#fff'}/>:<Text style={[s.text,{color:secondary?colors.primary:'#fff'}]}>{title}</Text>}</Pressable>;
}
const s=StyleSheet.create({btn:{minHeight:50,paddingHorizontal:16,borderRadius:10,alignItems:'center',justifyContent:'center'},text:{fontWeight:'800',fontSize:14}});
