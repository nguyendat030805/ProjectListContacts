import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';

const ParentChildComponent = () => {

  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleUpdate = (newName, newAge) => {
    setName(newName);
    setAge(newAge);
  };


  const ChildComponent = ({ name, age, onUpdate }) => {
    const [newName, setNewName] = useState(name);
    const [newAge, setNewAge] = useState(age);

    const handlePress = () => {
      onUpdate(newName, newAge); // gửi dữ liệu ngược lại cha
    };

    return (
      <View style={styles.childContainer}>
        <Text style={styles.titleChild}>👶 Component Con</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên mới"
          value={newName}
          onChangeText={setNewName}
        />

        <TextInput
          style={styles.input}
          placeholder="Nhập tuổi mới"
          keyboardType="numeric"
          value={newAge}
          onChangeText={setNewAge}
        />

        <Button title="Cập nhật cho Cha" onPress={handlePress} />
      </View>
    );
  };

  // JSX của Cha
  return (
    <View style={styles.container}>
      <Text style={styles.titleParent}>👨 Component Cha</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập tuổi"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Text style={styles.text}>Tên: {name}</Text>
      <Text style={styles.text}>Tuổi: {age}</Text>

      {/* Component con */}
      <ChildComponent name={name} age={age} onUpdate={handleUpdate} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  titleParent: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e86de',
    marginBottom: 20,
    textAlign: 'center',
  },
  titleChild: {
    fontSize: 18,
    fontWeight: '600',
    color: '#27ae60',
    marginBottom: 10,
  },
  childContainer: {
    marginTop: 30,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
  },
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
});

export default ParentChildComponent;
