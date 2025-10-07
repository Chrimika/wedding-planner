import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useFonts } from 'expo-font';
import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import ExploreScreen from './screens/Explore';
import HomeScreen from './screens/Home';
import MessageScreen from './screens/Message';
import OnboardingScreen from './screens/OnboardingScreen';
import Profile from './screens/Profile';
import SignInOne from './SignInOne';

const Tab = createBottomTabNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    'Montserrat': require('../assets/fonts/Montserrat-VariableFont.ttf'),
  });

  if (!fontsLoaded) {
    return null; // Ou un loader si tu préfères
  }

  const onBoarding = true;

  if (onBoarding) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor="#ee336a" />
        <SafeAreaView style={{ flex: 1 }}>
          <SignInOne />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#ee336a"  />
      <SafeAreaView style={{ flex: 1 }}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;
              if (route.name === 'Home') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'message') {
                iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
              } else if (route.name === 'explore') {
                iconName = focused ? 'search' : 'search-outline';
              } else if (route.name === 'profile') {
                iconName = focused ? 'person-circle' : 'person-circle-outline';
              } else if (route.name === 'Premium') {
                iconName = focused ? 'star' : 'star-outline';
              } else {
                iconName = 'close';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#ee336a',
            tabBarInactiveTintColor: '#95A5A6',
            tabBarStyle: {
              backgroundColor: '#fff',
              borderTopWidth: 1,
              borderTopColor: '#E0E0E0',
              paddingBottom: 8,
              paddingTop: 8,
              height: 60,
              elevation: 0, // <-- enlève l'ombre Android
              shadowColor: 'transparent', // <-- enlève l'ombre iOS
              shadowOpacity: 0,
              shadowOffset: { width: 0, height: 0 },
              shadowRadius: 0,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
            headerShown: false, // Désactive le header partout
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="message" component={MessageScreen} />
          <Tab.Screen name="explore" component={ExploreScreen} />
          <Tab.Screen name="profile" component={Profile} />
        </Tab.Navigator>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
});