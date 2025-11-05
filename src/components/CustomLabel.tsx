import { View,Button, Text, StyleSheet } from 'react-native'
import React from 'react'

const CustomLabel = (props:any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{props.children}</Text>
      <Text style={styles.hello}>Hello</Text>
            <Text style={styles.subText}>React Native </Text>
            <Button title="Send"/>
    </View>
  )
}
const styles = StyleSheet.create({
    text:{
        fontSize:40,
        color:'yellow',
        fontWeight:'500'
    },
    hello:{
    fontSize:40,
    color:'red',
    marginLeft:10,
    marginTop:10
  },
  subText:{
     fontSize:20,
    color:'green',
    marginLeft:20,
    marginBottom:10
  },
  container:{
    alignItems:'center'
  }
})

export default CustomLabel