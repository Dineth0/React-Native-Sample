import React from "react";
import { View,  StyleSheet} from "react-native";
import CustomLabel from "./src/components/CustomLabel";

function App() {

  return (
    <View style={styles.container}>
     
      <CustomLabel> Welcome</CustomLabel>
    </View>
  );
} 

const styles = StyleSheet.create({
  container:{
    alignItems:'center'
  }
  
})



  




export default App;
