import React from "react";
import { View, Text, StyleSheet, Image,Button } from "react-native";

const Layout = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.box, { backgroundColor: "pink" }]}>
        <Image source={{uri:"../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg"}}></Image>
        <Text>Sả phẩm 1</Text>
        <Button title="Mua"/>
        </View>
      <View style={[styles.box, { backgroundColor: "yellow" }]}>
        <Image source={{uri:"../assets/items_Picture/16-hinh-nen-one-piece-4k-cho-dien-thoai-inkythuatso-25-16-59-20.jpg"}}></Image>
        <Text>Sả phẩm 2</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "green" }]}>
        <Image source={{uri:"../assets/items_Picture/fbfedd991b82db6ed2bf0a74fcb72201.jpg"}}></Image>
        <Text>Sả phẩm 3</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "gray" }]}>
        <Image source={{uri:"../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-15.webp"}}></Image>
        <Text>Sả phẩm 4</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "red" }]}>
        <Image source={{uri:"../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-3.webp"}}></Image>
        <Text>Sả phẩm 5</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "violet" }]}>
        <Image source={{uri:"../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-33.webp"}}></Image>
        <Text>Sả phẩm 6</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "orange" }]}>
        <Image source={{uri:"../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-5.webp"}}></Image>
        <Text>Sả phẩm 7</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "black" }]}>
        <Image source={{uri:"../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-6.webp"}}></Image>
        <Text>Sả phẩm 8</Text>
        <Button title="Mua"/>
    </View>
      <View style={[styles.box, { backgroundColor: "brown" }]}>
        <Image source={{uri:"../assets/items_Picture/one-piece-straw-hat-mugiwara-pirates-wallpaper-640x1136_163.jpg"}}></Image>
        <Text>Sả phẩm 9</Text>
        <Button title="Mua"/>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",   
    flexWrap: "wrap",     
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: "33.33%",      
    height:"33.33%" ,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "white",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});

export default Layout;
