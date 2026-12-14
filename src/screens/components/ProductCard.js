  import { StyleSheet, Text, View,Image,Pressable } from 'react-native'
  import React from 'react'

  import { addItem } from '../../../Redux/Cart'
  import { useDispatch } from 'react-redux'

  const ProductCard = ({item,navigation}) => {

    const dispatch=useDispatch();
    return (
      <View style={styles.card}>
            
        <Pressable onPress={()=>navigation.navigate("detail",{item:item})}> <Image  source={{uri:item.thumbnail}}   style={styles.image}>
            
              
          </Image></Pressable>

      <Text style={styles.category}>{item.category}</Text>

      <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        
        <View style={styles.bottom}>
          <Text style={styles.price}>${item.price}</Text>

          <Pressable onPress={()=>dispatch(addItem(item))} style={styles.addButton}>
            <Text style={styles.plus}>+</Text>
          </Pressable>
        </View>

      </View>


    )
  }

  export default ProductCard

  const styles = StyleSheet.create({

      card: {
      flex: 1,
      backgroundColor: "#FFFFFF",
      borderRadius: 18,
      padding: 10,
      margin: 6,
      elevation: 5   //only for android!!
    },
    image: {
      width: "100%",
      height: 160,
      backgroundColor: "#F0F3EF",
      borderRadius: 12,
      resizeMode: "contain"
    },
    category: {
      color: "#8A8A8A",
      fontSize: 11,
      marginTop: 8
    },
    title: {
      fontSize: 14,
      fontWeight: "600",
      height: 40
    },
    bottom: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 5
    },
    price: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#245548"
    },
    addButton: {
      backgroundColor: "#245548",
      height: 32,
      width: 32,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center"
    },
    plus: {
      fontSize: 24,
      color: "#FFFFFF"
    }
  })