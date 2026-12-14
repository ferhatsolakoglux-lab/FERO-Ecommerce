  import { StyleSheet, Text, View ,Image} from 'react-native'
  import React,{useState} from 'react'
  import Input from './components/Input'
  import PressButton from './components/PressButton'
  import Alert from 'react-native'

  import { createUserWithEmailAndPassword } from "firebase/auth";
  import { auth } from "../../firebaseConfig";

  const SignupPage = ({navigation}) => {

  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");

  const Signup =async()=>{

  if(password!==passwordAgain){
    Alert.alert("Error", "Passwords do not match.");
    return;
  }try{
    const sig=await createUserWithEmailAndPassword(auth,mail,password);
  }catch(error){
    console.log(error.message);
  }

  }

    return (
      <View style={styles.main}>
      
  <View style={styles.UpperCont}>
  <Image style={{height:200,width:200}} source={require("../../assets/images/signupp.png")}></Image>
  <Text style={{fontSize:30,fontWeight:"bold",}}>Register</Text>

  </View>

  <View style={styles.midCont}>
      <Text>Email:</Text>
  <Input handleOnChange={setMail} placeholder="Enter your email" style={{borderWidth:1,height:50,width:"100%",borderRadius:10,backgroundColor:"#FFFFFF"}}></Input>
  <Text>Password:</Text>
        <Input handleOnChange={setPassword} placeholder="Enter your password" secureTextEntry={true} style={{borderWidth:1,height:50,width:"100%",borderRadius:10,backgroundColor:"#FFFFFF"}}></Input>
        <Text>Password again:</Text>
        <Input handleOnChange={setPasswordAgain}  placeholder="Enter your password again" secureTextEntry={true} style={{borderWidth:1,height:50,width:"100%",borderRadius:10,backgroundColor:"#FFFFFF"}}></Input>
                                                  
      
  <PressButton  handleOnPress={Signup} title="Create Account" style={{height:45,width:"100%",backgroundColor:"#263D36",borderRadius:18,alignSelf:"flex-end"}}TextStyle={{color:"white",fontSize:24,alignSelf:"center",fontWeight: "600"}}></PressButton>
  
  <Text style={{alignSelf:"flex-end"}}>Already have an account?</Text>


  <PressButton handleOnPress={()=> navigation.navigate("login")} style={{alignSelf:"flex-end"}} title="Sign In">  </PressButton>



  </View>


      </View>
    )
  }

  export default SignupPage

  const styles = StyleSheet.create({
    main:{
      flex:1,
  backgroundColor:"#DCE9DF"
    },

  UpperCont:{
    alignItems:"center"
  },midCont:{
    width:"85%",
    alignSelf: "center",
    gap:7
    
  }


  })