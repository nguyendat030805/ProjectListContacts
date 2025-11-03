import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

const ParentChildComponent = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  // Hàm cha nhận dữ liệu từ con
  const handleUpdate = (newName: string, newAge: string) => {
    setName(newName);
    setAge(newAge);
  };

  // Type cho component con
  type ChildProps = {
    name: string;
    age: string;
    onUpdate: (name: string, age: string) => void;
  };

  // Component con
  const ChildComponent: React.FC<ChildProps> = ({ name, age, onUpdate }) => {
    const [newName, setNewName] = useState(name);
    const [newAge, setNewAge] = useState(age);

    const handlePress = () => {
      onUpdate(newName, newAge);
    };

    // ⚠️ Phải có return JSX ở đây
    return (
      <View >
        <Text>👶 Component Con</Text>

        <TextInput
          placeholder="Nhập tên mới"
          value={newName}
          onChangeText={setNewName}
        />

        <TextInput
          placeholder="Nhập tuổi mới"
          keyboardType="numeric"
          value={newAge}
          onChangeText={setNewAge}
        />

        <Button title="Cập nhật cho Cha" onPress={handlePress} />
      </View>
    );
  };

  // JSX của component cha
  return (
    <View>
      <Text>👨 Component Cha</Text>
      <Text >Tên: {name}</Text>
      <Text>Tuổi: {age}</Text>

      {/* Truyền dữ liệu sang con */}
      <ChildComponent name={name} age={age} onUpdate={handleUpdate} />
    </View>
  );
};


export default ParentChildComponent;
