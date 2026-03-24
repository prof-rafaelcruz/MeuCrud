import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import AddEditScreen from './src/screens/AddEditScreen';
import HomeScreen from './src/screens/HomeScreen'; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Home' }} 
        />
        <Stack.Screen 
          name="AddEdit" 
          component={AddEditScreen} 
          options={{ title: 'Add or Edit Person' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}