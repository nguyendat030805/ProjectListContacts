import React from 'react';
import {View, Button, Text, Alert, StyleSheet} from 'react-native';

const Text_name = () => {
  const clickEvent = () => {
    Alert.alert('Chào bạn, tôi là Đạt');
  };
  return (
    <View style={styles.container}>
      <Text>Hello bạn, Đạt</Text>
      <Button title="Nhấn Vào Đây" onPress={clickEvent}></Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red',
  },
  button: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'gray',
  },
});

export default Text_name;
