import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import ExploreFeed from '../screens/ExploreFeed';
import MapViewScreen from '../screens/MapViewScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#121212',
            borderTopColor: '#333',
          },
          tabBarActiveTintColor: '#00d4ff', // Cyan active state
          tabBarInactiveTintColor: '#666',
        }}
      >
        <Tab.Screen 
          name="Explore" 
          component={ExploreFeed} 
          options={{ tabBarIcon: () => null }} // Replace with actual icons later
        />
        <Tab.Screen 
          name="Map" 
          component={MapViewScreen} 
          options={{ tabBarIcon: () => null }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
