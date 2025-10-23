import * as React from 'react';

//navigation components
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// calling the screen functions that we need  for the navigation
import Screen1 from './Screens/Screen1';
import Screen2 from './Screens/Screen2';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Screen 1" component={Screen1} />
        <Tab.Screen name="Screen 2" component={Screen2} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}