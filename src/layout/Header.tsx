import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

const Header = () => {
  return (
    <View style={styles.container}>
      {/* Phần logo và menu nằm cùng một hàng */}
      <View style={styles.topRow}>
        <Text style={styles.title}>TTVN</Text>

        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Trang chủ</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Hot nhất</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Thể loại</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Phần slogan */}
      <View style={styles.bottomTextContainer}>
        <Text style={styles.bottomText}>📚 TVN - Truyện tranh số 1 Việt Nam</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingTop: 40,
    paddingBottom: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderColor: "#ff6600",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 3,
    elevation: 3,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff6600",
  },
  menu: {
    flexDirection: "row",
    backgroundColor: "#ffe6cc",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  menuItem: {
    marginHorizontal: 8,
  },
  menuText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#333",
  },
  bottomTextContainer: {
    alignItems: "center",
    marginTop: 4,
  },
  bottomText: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
});

export default Header;
