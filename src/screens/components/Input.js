import { StyleSheet, Text, View,TextInput } from 'react-native'
import React from 'react'

const Input = (props) => {
  return (
    <TextInput placeholder={props.placeholder} style={props.style} onChangeText={props.handleOnChange} secureTextEntry={props.secureTextEntry}>

    </TextInput>
  )
}

export default Input

const styles = StyleSheet.create({})