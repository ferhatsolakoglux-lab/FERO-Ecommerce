import { StyleSheet, Text, View,ScrollView ,Image,Pressable} from 'react-native'
import React,{useRef} from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../../Redux/Cart'
import { Animated } from 'react-native'

const DetailPage = ({route}) => {
    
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

    const item=route.params.item;
      const dispatch = useDispatch();

  return (
     
   <View style={styles.main}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Image
          source={{uri: item.thumbnail}}
          style={styles.image}
        />

        <View style={styles.info}>

          <View style={styles.categoryCont}>
            <Text style={styles.category}>
              {item.category}
            </Text>

            <Text style={styles.rating}>
              ★ {item.rating}
            </Text>
          </View>

          <Text style={styles.title}>
            {item.title}
          </Text>

          <Text style={styles.price}>
            ${item.price}
          </Text>

          <View style={styles.line}/>

          <Text style={styles.heading}>
            Description
          </Text>

          <Text style={styles.description}>
            {item.description}
          </Text>

          <Text style={styles.stock}>
            {item.stock > 0 ? "● In Stock" : "Out of Stock"}
          </Text>

        </View>

      </ScrollView>

<Animated.View style={{transform:[{scale}]}}>
      <Pressable
      onPressIn={pressIn}
      onPressOut={pressOut}
        style={styles.button}
        onPress={() => dispatch(addItem(item))}
        disabled={item.stock <= 0}
      >
        <Text style={styles.buttonText}>
          Add to Cart
        </Text>
      </Pressable>
</Animated.View>
    </View>
  )
}

export default DetailPage

const styles = StyleSheet.create({

  main: {
    flex: 1,
    backgroundColor: "#F4F6F3",
    padding: 15,
    paddingBottom: 45,
    
  },

  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    backgroundColor: "#E8EDE7",
    borderRadius: 24
  },

  info: {
    padding: 10,
    gap: 12
  },

  categoryCont: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  category: {
    fontSize: 13,
    color: "#8A8A8A",
    textTransform: "uppercase"
  },

  rating: {
    color: "#B88B27",
    fontSize: 16,
    fontWeight: "600"
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#263D36"
  },

  price: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#245548"
  },

  line: {
    height: 1,
    backgroundColor: "#DADFDA"
  },

  heading: {
    fontSize: 19,
    fontWeight: "600"
  },

  description: {
    fontSize: 15,
    color: "#737973",
    lineHeight: 24
  },

  stock: {
    color: "#245548",
    fontSize: 14,
    fontWeight: "500"
  },

  button: {
    backgroundColor: "#245548",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600"
  }

})