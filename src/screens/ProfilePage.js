import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import { auth } from '../../firebaseConfig'
import { signOut } from 'firebase/auth'
import PressButton from './components/PressButton'


const ProfilePage = () => {
  const user = auth.currentUser;

  

const logout = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.log(error.message);
    }
};
  return (
   <View style={styles.main}>

    <View style={styles.profileCont}>

        <Image
            source={require("../../assets/images/profile_icon.png")}
            style={styles.profileImage}
        />

        <Text style={styles.title}>Welcome to FERO</Text>

        <Text style={styles.email}>{user?.email}</Text>

    </View>
    <View style={styles.lastcont}>
    
<PressButton handleOnPress={logout} style={{backgroundColor:"red",height:50,width:'100%', alignItems: "center",
        justifyContent: "center",borderRadius:15}}TextStyle={{fontSize:16,color:"white",fontWeight:600}}  title="Log Out"></PressButton>
    </View>

    <View style={{marginTop: "auto",alignItems: "center",marginBottom: 30}}><Text>Version:1.0.0</Text></View>

</View> 
  )
}

export default ProfilePage

const styles = StyleSheet.create({

    main: {
        flex: 1,
        backgroundColor: "#F4F6F3",
        padding: 20
    },

    profileCont: {
        alignItems: "center",
        paddingVertical: 30,
        gap: 12
    },

    profileImage: {
        height: 100,
        width: 100,
        borderRadius: 50
    },

    title: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#245548"
    },

    email: {
        fontSize: 15,
        color: "#858585"
    },
    lastcont:{
      width:"100%",
     alignItems: "stretch",
      
    }

})