import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

import AuthStack from "./AuthStack"
import UserStack from "./UserStack"

import { useState, useEffect } from "react"; 
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";



const RootStack = () => {
  const [isAuth,setIsAuth]=useState(false);
  
useEffect(()=>{
const Au =onAuthStateChanged(auth,(user)=>{

if(user){
  setIsAuth(true);
}else{
  setIsAuth(false);
}

});
return Au;

},[]);
 

  return (
    
    isAuth?<UserStack/>:<AuthStack/>


  )
}

export default RootStack

const styles = StyleSheet.create({})