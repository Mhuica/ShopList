import { useState } from "react";
import { Button, StyleSheet,TextInput, View  } from "react-native";



export default function ItemInput(props){
  const[enteredItemText, setEnteredItemText] = useState('');

  function onPressButtonHandler(){

     props.onPress(enteredItemText);
     setEnteredItemText('');


     }

    return(
       <View style={styles.container}>

        <View style={styles.Textinputcon}>

          <TextInput
          style={styles.textInput}
          placeholder="Escribir el Articulo de Compra:"

          onChangeText={ (enteredText)=> setEnteredItemText(enteredText)}
          value={enteredItemText}
          />

        </View>
       
       <Button 
       title="Agregar articulo"
       onPress={onPressButtonHandler}
       />
       
       </View>


    );
    
}

const styles = StyleSheet.create({
  container: {

    flexDirection:'row',
    gap:8,
},
  Textinputcon:{
    flex:1,
    boderColor:'gray',
    borderRadius: 5,
    bordeWhidth: 1,
    backgroundColor:'gray'
  },
  textInput:{
  fontSize: 14

  }
});