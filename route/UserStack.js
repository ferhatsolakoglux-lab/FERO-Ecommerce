import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import Cart from '../src/screens/Cart'
import HomePage from '../src/screens/HomePage'
import ProfilePage from '../src/screens/ProfilePage'
import DetailPage from '../src/screens/DetailPage'

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack=createNativeStackNavigator();
const UserStack = () => {
  return (
   <Stack.Navigator>
<Stack.Screen name='home'component={HomePage}>

  </Stack.Screen>

  <Stack.Screen name='cart'component={Cart}>

  </Stack.Screen>

<Stack.Screen name='detail'component={DetailPage}>

  </Stack.Screen>
   

   <Stack.Screen name='Profile'component={ProfilePage}>

  </Stack.Screen>
  


   </Stack.Navigator>

  )
}

export default UserStack

const styles = StyleSheet.create({})