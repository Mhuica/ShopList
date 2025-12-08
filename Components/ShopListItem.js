import {  Text,StyleSheet, View } from 'react-native';


export default function ShopListItem(props ) {

return (
    <View  style={styles.container}>
        <Text style={styles.text}>
           {props.title}
        </Text>
    </View>
);

}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'green',
    paddingHorizontal: 6,
    paddingVertical: 6,
    marginVertical:1,
    borderRadius:5,
  },
  text:{
    fontSize:16,
    color:'white',
  }
});