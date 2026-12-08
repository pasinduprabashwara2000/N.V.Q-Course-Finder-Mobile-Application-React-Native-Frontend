import React from 'react';
import { View, ActivityIndicator,StyleSheet,} from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import useAuth from '../hooks/useAuth';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ProfileScreen from '../screens/auth/ProfileScreen';

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

export type AppStackParamList = {
  Profile: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#176B4A" />
      </View>
    );
  }

  return isAuthenticated ? (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen name="Profile" component={ProfileScreen} />
    </AppStack.Navigator>
  ) : (
    <AuthStack.Navigator initialRouteName='Login' screenOptions={{headerShown : false,}} >
    <AuthStack.Screen name='Login' component={LoginScreen} /> 
    <AuthStack.Screen name='SignUp' component={SignUpScreen} />
    </AuthStack.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7F6',
  },
});
