import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Session } from '../types';
import { DashboardScreen } from '../screens/dashboard/DashboardScreen';
import { PlantationsScreen } from '../screens/plantations/PlantationsScreen';
import { MapScreen } from '../screens/map/MapScreen';
import { ReportsScreen } from '../screens/reports/ReportsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { colors } from '../theme/colors';
const Tab=createBottomTabNavigator();
export function MainTabs({session,onLogout}:{session:Session;onLogout:()=>void}) {
 return <Tab.Navigator screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.muted,tabBarStyle:{height:62,paddingBottom:7,paddingTop:6},tabBarIcon:({color,size})=>{const names:Record<string, keyof typeof Ionicons.glyphMap>={Dashboard:'grid-outline',Kebun:'leaf-outline',Peta:'map-outline',Laporan:'document-text-outline',Profil:'person-circle-outline'};return <Ionicons name={names[route.name]||'ellipse-outline'} color={color} size={size}/>;}})}>
 <Tab.Screen name="Dashboard">{()=><DashboardScreen session={session}/>}</Tab.Screen>
 <Tab.Screen name="Kebun">{()=><PlantationsScreen session={session}/>}</Tab.Screen>
 <Tab.Screen name="Peta">{()=><MapScreen/>}</Tab.Screen>
 <Tab.Screen name="Laporan">{()=><ReportsScreen/>}</Tab.Screen>
 <Tab.Screen name="Profil">{()=><ProfileScreen session={session} onLogout={onLogout}/>}</Tab.Screen>
 </Tab.Navigator>;
}
