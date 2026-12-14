import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { NavigationContainer } from '@react-navigation/native';

import LoginPage from '../src/screens/LoginPage';
import SignupPage from '../src/screens/SignupPage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack=createNativeStackNavigator();

const AuthStack = () => {
  return (
   
    <Stack.Navigator>
  <Stack.Screen name='login' component={LoginPage}>

  </Stack.Screen>

  <Stack.Screen name='Signup'component={SignupPage}>

  </Stack.Screen>
</Stack.Navigator>

   


  )
}

export default AuthStack

const styles = StyleSheet.create({})