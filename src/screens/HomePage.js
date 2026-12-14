import { StyleSheet, Text, View,Image, Pressable } from 'react-native'
import React,{useState,useEffect} from 'react'

import Input from './components/Input'
import PressButton from './components/PressButton'

import { FlatList } from 'react-native'
import ProductCard from './components/ProductCard'



const HomePage = ({navigation}) => {
  const [products,setProducts]=useState([]);  //for product api

  const [selectedCategory,setselectedCategory]=useState("all") ; //for choose category

  const [search,setSearch]=useState("");

  const filteredProducts=products.filter((item)=>{

if(selectedCategory==="Men"){
  return item.category ==="mens-shirts"||
  item.category==="mens-shoes";
} if (selectedCategory === "Women") {
    return item.category === "womens-dresses" ||
           item.category === "womens-shoes" ||
           item.category === "tops";
  }

  if (selectedCategory === "Accessories") {
    return item.category === "mens-watches" ||
           item.category === "womens-watches" ||
           item.category === "womens-bags" ||
           item.category === "womens-jewellery" ||
           item.category === "sunglasses";
  }

  return true;

  })
  const  searchedProducts=filteredProducts.filter((item)=>{
    return item.title.toLowerCase().includes(search.toLowerCase());
  })


const getProducts =async ()=>{

try {

const response = await fetch( "https://dummyjson.com/products?limit=0");

const data=await response.json();

setProducts(data.products);

}catch(error){
console.log(error);

}

}

useEffect(()=>{


getProducts();

},[]);




  return (



    <View style={styles.main}>
      
<View style={styles.upCont}>  

 <Pressable onPress={()=>navigation.navigate("Profile")}><Image style={{height:50,width:50}} source={require("../../assets/images/profile_icon.png")}></Image></Pressable> 

<Text  style={{fontSize:35,fontWeight:600,color:"green"}}>F E R O</Text>
<Pressable onPress={()=>navigation.navigate("cart")}><Image style={{height:50,width:50}} source={require("../../assets/images/basket.png")}></Image></Pressable>


</View>

<View style={styles.secondCont}>

<Text style={{fontSize:25}}>Find your next look.</Text>
<Input handleOnChange={(text)=>setSearch(text)} placeholder="Search" style={{borderWidth:1,alignSelf:"center",height:45,width:"90%",borderRadius:28}}></Input>

<View style={styles.butts}>

<PressButton handleOnPress={()=>setselectedCategory ("all")}  TextStyle={styles.butText} title="All" style={styles.but}></PressButton>
<PressButton handleOnPress={()=>setselectedCategory ("Men")} TextStyle={styles.butText} title="Men" style={styles.but}></PressButton>
<PressButton handleOnPress={()=>setselectedCategory ("Women")}  TextStyle={styles.butText} title="Women" style={styles.but}></PressButton>
<PressButton handleOnPress={()=>setselectedCategory ("Accessories")} TextStyle={styles.butText} title="Accessories"  style={styles.but}></PressButton>


</View>


<Text style={{fontSize:19,fontWeight:"bold"}}>Explore Products</Text>


</View>




<View style={{flex: 1}}>

  <FlatList
    data={searchedProducts}
    numColumns={2}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({item}) => (
      <ProductCard item={item} navigation={navigation}/>
    )}
  />



</View>


    </View>
  )
}

export default HomePage

const styles = StyleSheet.create({
  main:{flex:1},

upCont:{
  flexDirection:"row",
  justifyContent:"space-between"
},secondCont:{
  width:"85%",
  alignSelf:"center",
  gap:10
},but:{
  backgroundColor:"#245548",
  height:35,
  width:"25%",
  borderRadius:20,
    alignItems: "center",
  justifyContent: "center"
},butts:{
  flexDirection:"row",
  justifyContent:"space-evenly",

},butText:{
    color: "#FFFFFF",
  fontSize: 12,
  fontWeight: "600",

}

})