import { StatusBar } from 'expo-status-bar';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <ImageBackground 
    source = {{uri: 'https://jp.pinterest.com/pin/563018698998489/'}}
style = {styles.background}
>    
    
    <View style={styles.container}>
      <Text style = {styles.text}>BOB'S ID APP</Text>
      <Text style = {styles.text}>ID holders name: Bandile Mthabela</Text>
      <Text style = {styles.text}>Student Number: ST10480829</Text>
      <Text style = {styles.text}>Qualification: Higher Certificate in Mobile App and Website Development(course code: HCMAWD)</Text>
      <Text style = {styles.text}>About Bob: Bob is a young man working to get indpendence. He is working on becoming an admarable person, a man that gives respect to everyone. 
        in due time he will get to his ultimate goal of assembling the greatest team of individuals to do wonders in this world.</Text>

      <Image>
      source = {{uri: 'https://i.pinimg.com/736x/a5/3d/3a/a53d3a338b2e550fce8daf5e71a7b6d3.jpg'}}
      style = {styles.smallImage} 
      <Image/>

      <StatusBar style="auto" />
    </View>
    </ImageBackground>
  );


const styles = StyleSheet.create({
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent:'center',
    marginTop: 60,
  },
  background:{
    flex: 1,
  resizeMode: 'cover'
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10
  },
  smallImage:{
    width: 120,
    height:120,
    borderRadius: 10,
  }
});
