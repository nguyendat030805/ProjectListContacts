import React from "react"
import { Image, Text, View, StyleSheet, TouchableOpacity, ScrollView } from "react-native"

const SellItem = () => {
  const items = [
    { id: 1, image: require("../assets/items_Picture/100-hinh-nen-anh-luffy-one-piece-full-hd-cho-may-tinh-dien-thoai-24.jpg"), title: "One Piece Vol.1", price: 89000 },
    { id: 2, image: require("../assets/items_Picture/fbfedd991b82db6ed2bf0a74fcb72201.jpg"), title: "Naruto Vol.1", price: 79000 },
    { id: 3, image: require("../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-3.webp"), title: "Bleach Vol.1", price: 75000 },
    { id: 4, image: require("../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-5.webp"), title: "My Hero Academia", price: 85000 },
    { id: 5, image: require("../assets/items_Picture/hinh-nen-dien-thoai-one-piece-4k-6.webp"), title: "Attack on Titan", price: 82000 },
    { id: 6, image: require("../assets/items_Picture/one-piece-straw-hat-mugiwara-pirates-wallpaper-640x1136_163.jpg"), title: "Demon Slayer", price: 88000 },
  ]

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.grid}>
        {items.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>{item.price.toLocaleString("vi-VN")}₫</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Mua ngay</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },
  card: {
    width: "33%", 
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 14,
    alignItems: "center",   
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    resizeMode: "cover",
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginTop: 6,
    textAlign: "center",
  },
  price: {
    fontSize: 13,
    color: "#ff6600",
    fontWeight: "700",
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#ff6600",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
})

export default SellItem
