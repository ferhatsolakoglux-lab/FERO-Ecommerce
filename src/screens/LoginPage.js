import { StyleSheet, Text, View,Image} from 'react-native'
import React,{use, useState} from 'react'

import Input from './components/Input'
import PressButton from './components/PressButton'

import { signInWithEmailAndPassword } from 'firebase/auth'
import {auth } from '../../firebaseConfig'



const LoginPage = ({navigation}) => {
const [mail,setMail]=useState("")
const [password,setPassword]=useState("")

const LogIn=async()=>{

    try{
        const sonuc=await signInWithEmailAndPassword(
            auth,mail,password
        )
    }catch(error){
    console.log("login failed",error.message)
    }
}

  return ( 
    <View style={styles.main}>

<View style={styles.UpperCont}>
 <Image style={{height:200,width:200}} source={require("../../assets/images/soloLeaf.png")}></Image>
 <Text style={{fontSize:30,fontWeight:"bold",}}>FERO</Text>
 <Text style={{fontSize:13,fontWeight:"bold",}}>Find your style...</Text>

</View>

<View style={styles.midCont}>
    <Text>Email:</Text>
 <Input handleOnChange={setMail} placeholder="Enter your email" style={{borderWidth:1,height:50,width:"100%",borderRadius:10,backgroundColor:"#FFFFFF"}}></Input>
 <Text>Password:</Text>
      <Input handleOnChange={setPassword} placeholder="Enter your password" secureTextEntry={true} style={{borderWidth:1,height:50,width:"100%",borderRadius:10,backgroundColor:"#FFFFFF"}}></Input>
                                                 <Text style={{alignSelf:"flex-end"}}>Forgot Password?</Text>
     


</View>

<View style={styles.downCont}>

     <PressButton handleOnPress={LogIn} title="Log In" style={{height:45,width:"100%",backgroundColor:"#263D36",borderRadius:18,}}TextStyle={{color:"white",fontSize:24,alignSelf:"center",fontWeight: "600"}}></PressButton>

     <View style={styles.regist}>
 <Text>Don't have an account?</Text> 
 <PressButton handleOnPress={()=>navigation.navigate("Signup")}  title="Sign Up"></PressButton>
     </View>
    
</View>
     
     

    </View>
  )
}

export default LoginPage

const styles = StyleSheet.create({

main:{
    flex:1,
    justifyContent:"flex-start",
    alignItems:"center",
    gap: 25,
    paddingTop:25,
    backgroundColor:"#DCE9DF"
    
},
UpperCont:{
    alignItems:"center"

},
midCont:{
     width: "85%",
    gap:10,
    alignItems:"stretch"
    

},downCont:{
    width: "85%",
    gap:15,
    alignItems:"flex-end"

},regist:{
    flexDirection:"row",gap:10
}

})