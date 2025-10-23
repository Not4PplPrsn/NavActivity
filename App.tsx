import React  from 'react';

import { View, Text, StyleSheet } from 'react-native';

//navigation components
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
 import { Route } from '@react-navigation/native';
// The drawer is the burger menu
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';


// calling the screen functions that we need  for the navigation
import Screen1 from './Screens/Screen1';
import Screen2 from './Screens/Screen2';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer 
    >
      <Tab.Navigator
      screenOptions = {({route}) => ({ 
      headerShown: false,
      tabBarActiveTintColor: '#56fc8dff',
      tabBarInactiveTintColor: '#5a5656ff'
    })}>
        <Tab.Screen name="Screen 1" component={Screen1}
        options={{tabBarIcon:({color,size })=>
        <Ionicons name='home-outline' size={22} color={'#131111ff'}/>
        }}
        />


        <Tab.Screen name="Screen 2" component={Screen2}
        options={{tabBarIcon:({color,size})=>
        <Ionicons name='book' size={22} color={'#fff'}
        
        />
        }}
        />


      </Tab.Navigator>
    </NavigationContainer>
  );
}