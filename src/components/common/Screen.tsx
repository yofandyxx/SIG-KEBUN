import React from 'react';
import { ScrollView, StyleSheet, ViewStyle, RefreshControlProps } from 'react-native';
import { colors } from '../../theme/colors';
export function Screen({children,style,refreshControl}:{children:React.ReactNode;style?:ViewStyle;refreshControl?:React.ReactElement<RefreshControlProps>}) {
  return <ScrollView style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} refreshControl={refreshControl}>{children}</ScrollView>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},content:{padding:20,gap:16,paddingBottom:40}});
