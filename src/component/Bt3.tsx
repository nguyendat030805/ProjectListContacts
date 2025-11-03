import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type Props = {
  name: string;
  age: number;
};

const UserState = ({name, age}: Props) => {
  return (
    <View>
      <Text style={styles.text}>Tên: {name}</Text>
      <Text style={styles.text}>Tuổi: {age}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
});

export default UserState;
