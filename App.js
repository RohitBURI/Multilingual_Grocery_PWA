import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './screens/SplashScreen';
import LanguageSelectionScreen from './screens/LanguageSelectionScreen';
import { LanguageProvider } from './context/LanguageContext';
import { DiscoveryProvider } from './context/DiscoveryContext'; // <-- Add this
import SelectedLanguageScreen from './screens/SelectedLanguageScreen';
import BottomTabNavigator from './navigation/BottomTabNavigator';
import ShopSelectionScreen from './screens/ShopSelectionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <LanguageProvider>
     
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
            <Stack.Screen name="SelectedLanguage" component={SelectedLanguageScreen} />
            <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
            <Stack.Screen name="ShopSelection" component={ShopSelectionScreen} />
            

          </Stack.Navigator>
        </NavigationContainer>
      
    </LanguageProvider>
  );
}
