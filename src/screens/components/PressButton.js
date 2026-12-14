import { StyleSheet, Text, View,Pressable } from 'react-native'
import React,{useRef} from 'react'
import { Animated } from 'react-native'
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const PressButton = (props) => {

  const scale=useRef(new Animated.Value(1)).current;
   const pressIn = () => {
        Animated.spring(scale, {
            toValue: 0.94,
            useNativeDriver: true
        
        }).start();
    };
     const pressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true
        }).start();
    };
  return (

    <AnimatedPressable
 
 onPressIn={pressIn}
    onPressOut={pressOut}
style={[props.style, {transform: [{scale}]}]} onPress={props.handleOnPress}>
    <Text style={props.TextStyle}>{props.title}</Text>
    

</AnimatedPressable>
  )
}

export default PressButton

const styles = StyleSheet.create({})