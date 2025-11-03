import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

// Định nghĩa kiểu cho props
type UserInfoProps = {
  name: string;
  age: number;
};

const UserInfo: React.FC<UserInfoProps> = ({name, age}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tên: {name}</Text>
      <Text style={styles.text}>Tuổi: {age}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
});

export default UserInfo;
