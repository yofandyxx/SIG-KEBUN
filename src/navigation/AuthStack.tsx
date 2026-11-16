import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { Session } from '../types';
const Stack=createNativeStackNavigator();
export function AuthStack({onLogin}:{onLogin:(s:Session)=>void}) {
 return <Stack.Navigator screenOptions={{headerShown:false}}><Stack.Screen name="Login">{()=><LoginScreen onLogin={onLogin}/>}</Stack.Screen></Stack.Navigator>;
}
