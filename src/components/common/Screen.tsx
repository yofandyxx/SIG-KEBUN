import React from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
export function Screen({children,style}:{children:React.ReactNode;style?:ViewStyle}) {
  return <ScrollView style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},content:{padding:18,gap:14,paddingBottom:36}});
