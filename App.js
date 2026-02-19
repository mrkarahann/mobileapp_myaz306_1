/**
 * Meme Sağlığım - Ana giriş noktası
 * Navigasyon (React Navigation) ve AuthContext ile tüm ekranları yönetir.
 */
import React, { useRef, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';

import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import FeelTodayFormScreen from './src/screens/FeelTodayFormScreen';
import DailyTipScreen from './src/screens/DailyTipScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import FormsScalesScreen from './src/screens/FormsScalesScreen';
import EducationScreen from './src/screens/EducationScreen';
import AboutScreen from './src/screens/AboutScreen';
import ReferencesScreen from './src/screens/ReferencesScreen';

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: '#AD1457' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: '700', fontSize: 18 },
  headerShadowVisible: false,
};

function HeaderLogoutButton() {
  const { logout } = useAuth();
  return (
    <TouchableOpacity onPress={logout} style={headerStyles.btn} activeOpacity={0.7}>
      <Text style={headerStyles.text}>Çıkış</Text>
    </TouchableOpacity>
  );
}

const headerStyles = StyleSheet.create({
  btn: { marginRight: 12, paddingVertical: 6, paddingHorizontal: 10 },
  text: { color: '#fff', fontSize: 15, fontWeight: '600' },
});

export default function App() {
  const navigationRef = useRef(null);
  const handleLogout = useCallback(() => {
    navigationRef.current?.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });
  }, []);

  return (
    <AuthProvider onLogout={handleLogout}>
      <NavigationContainer ref={navigationRef}>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={screenOptions}>
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: 'MEMESAĞLIĞIM',
              headerLeft: () => null,
              headerRight: () => <HeaderLogoutButton />,
            }}
          />
          <Stack.Screen
            name="FeelTodayForm"
            component={FeelTodayFormScreen}
            options={{ title: 'Bugün Nasıl Hissediyorum?' }}
          />
          <Stack.Screen
            name="DailyTip"
            component={DailyTipScreen}
            options={{ title: 'Günlük İpucu' }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ title: 'Bilgilerim' }}
          />
          <Stack.Screen
            name="FormsScales"
            component={FormsScalesScreen}
            options={{ title: 'Formlar ve Ölçekler' }}
          />
          <Stack.Screen
            name="Education"
            component={EducationScreen}
            options={{ title: 'Eğitimler' }}
          />
          <Stack.Screen
            name="About"
            component={AboutScreen}
            options={{ title: 'Hakkımızda' }}
          />
          <Stack.Screen
            name="References"
            component={ReferencesScreen}
            options={{ title: 'Kaynakça' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
