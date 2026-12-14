import { StyleSheet, Text, View,Image, Pressable } from 'react-native'
import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {FlatList} from 'react-native'
import { decreaseItem,addItem,removeItem } from '../../Redux/Cart'

const Cart = () => {

  const cart =useSelector((state)=>state.cart.items); 
  const dispatch=useDispatch();


  const totalPrice= cart.reduce((total,item)=>total+item.price*item.adet,0);
  return (
    <View style={styles.main}>
      
      <FlatList data={cart}
 keyExtractor={(item, index) => `${item.id}-${index}`}
      renderItem={({item}) => (
          <View style={styles.card}>

            <Image
              source={{uri: item.thumbnail}}
              style={styles.image}
            />

            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>${item.price}</Text>
              <View style={styles.quantityCont}>

  <Pressable
    onPress={() => dispatch(decreaseItem(item))}
    style={styles.quantityButton}
  >
    <Text style={styles.buttonText}>-</Text>
  </Pressable>

  <Text style={styles.quantity}>{item.adet}</Text>

  <Pressable
    onPress={() => dispatch(addItem(item))}
    style={styles.quantityButton}
  >
    <Text style={styles.buttonText}>+</Text>
  </Pressable>
  <Pressable
    onPress={() => dispatch(removeItem(item))}
    style={styles.quantityButton2}
  >
    <Text style={styles.buttonText}>x</Text>
  </Pressable>
  

</View>
            </View>

          </View>
        )}>

      

      </FlatList>

<View style={styles.orderCont}>

    <View style={styles.totalCont}>
        <Text style={styles.totalText}>Total Price</Text>
        <Text style={styles.totalPrice}>
            ${totalPrice.toFixed(2)}
        </Text>
    </View>

    <Pressable style={styles.orderButton}>
        <Text style={styles.orderText}>Place Order</Text>
    </Pressable>

</View>

    </View>
  )
}

export default Cart

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "#F4F6F3",
    padding: 15,
    paddingBottom:35
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#245548",
    alignSelf: "center",
    marginBottom: 20
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 10,
    marginBottom: 12,
    alignItems: "center",
    gap: 15,
    elevation: 2
  },
  image: {
    width: 90,
    height: 90,
    resizeMode: "contain",
    backgroundColor: "#F0F3EF",
    borderRadius: 12
  },
  info: {
    flex: 1,
    gap: 8
  },
  title: {
    fontSize: 15,
    fontWeight: "600"
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#245548"
  },
  quantityCont: {
  flexDirection: "row",
  alignItems: "center",
  gap: 12
},
quantityButton: {
  backgroundColor: "#245548",
  width: 30,
  height: 30,
  borderRadius: 8,
  alignItems: "center",
  justifyContent: "center"
},
buttonText: {
  color: "#FFFFFF",
  fontSize: 20
},
quantity: {
  fontSize: 16,
  fontWeight: "bold"
},quantityButton2:{
  backgroundColor: "red",
  width: 30,
  height: 30,
  borderRadius: 8,
  alignItems: "center",
  justifyContent: "center"
},
orderCont: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 30,
    gap: 15
},
totalCont: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
},
totalText: {
    fontSize: 18,
    fontWeight: "500"
},
totalPrice: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#245548"
},
orderButton: {
    backgroundColor: "#245548",
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center"
},
orderText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600"
}
})