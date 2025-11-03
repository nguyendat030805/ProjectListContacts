import React from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import SellItem from "../component/SellItems";
import { StyleSheet, View, SafeAreaView } from "react-native";

const Home = () => {
  return (
    <SafeAreaView style={layouts.container}>
      {/* Header */}
      <View style={layouts.blockHeader}>
        <Header />
      </View>

      {/* Nội dung chính */}
      <View style={layouts.blockContent}>
        <SellItem />
      </View>

      {/* Footer */}
      <View style={layouts.blockFooter}>
        <Footer />
      </View>
    </SafeAreaView>
  );
};

const layouts = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  blockHeader: {
    backgroundColor: "#fff",
    elevation: 3,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  blockContent: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  blockFooter: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
});

export default Home;
