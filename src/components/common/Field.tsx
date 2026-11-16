import React from 'react';
import { Text, TextInput, View, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../../theme/colors';
export function Field({label,...props}:TextInputProps & {label:string}) {
 return <View style={s.wrap}><Text style={s.label}>{label}</Text><TextInput placeholderTextColor={colors.muted} {...props} style={[s.input,props.multiline&&{height:86,textAlignVertical:'top'},props.style]}/></View>;
}
const s=StyleSheet.create({wrap:{gap:6},label:{fontWeight:'700',color:colors.text},input:{backgroundColor:'#fff',borderWidth:1,borderColor:colors.border,borderRadius:12,padding:12,color:colors.text,minHeight:46}});
