import React, { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  ListRenderItem,
  TouchableOpacity,
} from "react-native";

interface student {
  id: number;
  name: string;
  age: number;
  grade: number;
}

const QliHSinh = () => {
  const [students, setStudents] = useState<student[]>([
    { id: 1, name: "Nguyen Van A", age: 17, grade: 7.5 },
    { id: 2, name: "Tran Thi B", age: 18, grade: 8.2 },
    { id: 3, name: "Le Van C", age: 19, grade: 9.0 },
    { id: 4, name: "Pham Thi D", age: 17, grade: 6.8 },
    { id: 5, name: "Hoang Van E", age: 20, grade: 8.9 },
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [point, setPoint] = useState("");
  const [result, setResult] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null); // 🟢 để biết đang sửa ai

  const addOrUpdateStudent = () => {
    if (!name || !age || !point) {
      setResult("⚠️ Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (editingId) {
      // 🟢 Cập nhật sinh viên
      const updated = students.map((stu) =>
        stu.id === editingId
          ? { ...stu, name, age: Number(age), grade: Number(point) }
          : stu
      );
      setStudents(updated);
      setResult("✅ Đã cập nhật thông tin!");
      setEditingId(null);
    } else {
      // 🟢 Thêm sinh viên mới
      const newStudent: student = {
        id: Date.now(),
        name,
        age: Number(age),
        grade: Number(point),
      };
      setStudents([...students, newStudent]);
      setResult("✅ Đã thêm sinh viên!");
    }

    // Reset input
    setName("");
    setAge("");
    setPoint("");
  };

  const deleteStudent = (id: number) => {
    Alert.alert(
      "Xóa sinh viên",
      "Bạn có chắc muốn xóa sinh viên này?",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Xóa",
          style: "destructive",
          onPress: () => {
            setStudents(students.filter((stu) => stu.id !== id));
            setResult("🗑️ Đã xóa sinh viên!");
          },
        },
      ]
    );
  };

  const editStudent = (stu: student) => {
    setEditingId(stu.id);
    setName(stu.name);
    setAge(stu.age.toString());
    setPoint(stu.grade.toString());
    setResult("✏️ Đang sửa thông tin sinh viên...");
  };

  const renderStudent: ListRenderItem<student> = ({ item }) => (
    <View style={layouts.item}>
      <Text style={layouts.idText}>#{item.id}</Text>
      <Text style={layouts.nameText}>{item.name}</Text>
      <Text>Tuổi: {item.age}</Text>
      <Text>Điểm: {item.grade}</Text>

      <View style={layouts.btnGroup}>
        <TouchableOpacity
          style={[layouts.btn, { backgroundColor: "#4CAF50" }]}
          onPress={() => editStudent(item)}
        >
          <Text style={layouts.btnText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[layouts.btn, { backgroundColor: "#F44336" }]}
          onPress={() => deleteStudent(item.id)}
        >
          <Text style={layouts.btnText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={layouts.container}>
      <Text style={layouts.text}>📘 Quản Lý Sinh Viên</Text>

      <TextInput
        placeholder="Nhập tên sinh viên"
        value={name}
        onChangeText={setName}
        style={layouts.input}
      />
      <TextInput
        placeholder="Tuổi"
        value={age}
        keyboardType="numeric"
        onChangeText={setAge}
        style={layouts.input}
      />
      <TextInput
        placeholder="Nhập điểm"
        value={point}
        keyboardType="numeric"
        onChangeText={setPoint}
        style={layouts.input}
      />

      <Button
        title={editingId ? "💾 Lưu thay đổi" : "➕ Thêm sinh viên"}
        onPress={addOrUpdateStudent}
      />
      <Text style={{ textAlign: "center", marginTop: 10 }}>{result}</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderStudent}
      />
    </View>
  );
};

const layouts = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 15,
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#909090",
    borderRadius: 8,
    padding: 10,
  },
  item: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
  },
  idText: {
    color: "#888",
    fontSize: 12,
  },
  nameText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  btnGroup: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
    gap: 10,
  },
  btn: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default QliHSinh;
