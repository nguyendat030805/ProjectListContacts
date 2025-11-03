import React from "react";
import { View, Image, ImageSourcePropType, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Button } from "react-native-paper";
interface productType{
  image: ImageSourcePropType,
  name: string,
  price: number
}
const products: productType[] = [{image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000},
  {image: require('../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg'), name: 'Thịt trâu', price: 20000}
]
const ProductCard = () =>{
  return(
    <View style={styles.container}>
      <FlatList 
        data={products}
        numColumns={3}
        keyExtractor={(index)=>index.toString()}
        renderItem={({item})=>(
          <TouchableOpacity style={styles.card}>
            <Image source={item.image} style={styles.image}/>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price.toLocaleString()}đ</Text>
            <Button  mode="contained" buttonColor="#4ECDC4" >Mua</Button>
          </TouchableOpacity>
        )}
          
          
      />
    </View>
  );
}
const styles = StyleSheet.create({
    container: {
    flex: 1,  
  },
  card: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    margin: 5,
    padding: 10,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginBottom: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  price: {
    fontSize: 14,
    color: "#ff4500",
    marginVertical: 5,
  },
})
export default ProductCard;