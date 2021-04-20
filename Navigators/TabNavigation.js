import * as React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import MeetStudio from '../Components/MeetStudio';
import ShopPage from '../Components/ShopPage';
import Book from '../Components/Book';
import Profile from '../Components/Profile';
import Setting from '../Components/Setting';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    // <NavigationContainer>2F095E
      <Tab.Navigator  tabBarOptions={{ showLabel: false, activeTintColor:'#2F095E',  
      //  tabStyle:{ borderTopWidth: 2, borderTopColor: 'red',},
   
    
      }} >
        <Tab.Screen name="Home" component={ShopPage} options={{ 
          tabBarLabel: 'Shop',
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="shoppingcart" color={color} size={size} />
          ),
        }} />

        <Tab.Screen name="Book" component={Book} options={{ 
          tabBarLabel: 'Notes',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="notebook-outline" color={color} size={size} />
          ),
        }} />

        <Tab.Screen name="Profile" component={Profile} options={{ 
          tabBarLabel: 'Users',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),
        }} />

        <Tab.Screen name="Setting" component={Setting} options={{ 
          tabBarLabel: 'menu',
          tabBarIcon: ({ color, size }) => (
            <Entypo name="dots-three-horizontal" color={color} size={size} />
          ),
        }} />

        
      </Tab.Navigator>
      
    // </NavigationContainer>
  );
}