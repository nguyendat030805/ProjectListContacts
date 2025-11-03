import React, { useState } from "react";
import {Alert, Button, FlatList, ListRenderItem, Text, TextInput, TouchableOpacity, View, StyleSheet,} from "react-native";
interface person {
  id: number;
  name: string;
  phoneNum: string;
}

const ListContacts = () => {
  const [people, setPeople] = useState<person[]>([
    { id: 1, name: "Đạt", phoneNum: "0876546473" },
    { id: 2, name: "Tiến", phoneNum: "0809965465" },
    { id: 3, name: "Diệu", phoneNum: "0956236545" },
    { id: 4, name: "Ơn", phoneNum: "0704036534" },
  ]);
  const [name, setName] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [result, setResult] = useState("");
  const [search, setSearch] = useState("");
  const [editPersonID, setEditPersonID] = useState<number | null>(null);

  const addNewOrEditPerson = () => {
    if (!name || !phoneNum) {
      setResult("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    if (editPersonID) {
      const update = people.map((per) =>
        per.id === editPersonID ? { ...per, name, phoneNum } : per
      );
      setPeople(update);
      setResult("Đã cập nhật thông tin");
      setEditPersonID(null);
      setName("");
      setPhoneNum("");
    } else {
      const newPerson: person = {
        id: Date.now(),
        name,
        phoneNum,
      };
      setPeople([...people, newPerson]);
      setResult("Đã thêm thông tin vào danh bạ");
      setName("");
      setPhoneNum("");
    }
  };

  const editPerson = (per: person) => {
    setEditPersonID(per.id);
    setName(per.name);
    setPhoneNum(per.phoneNum);
    setResult("Đang sửa thông tin danh bạ");
  };

  const deletePerson = (id: number) => {
    Alert.alert("Xóa danh bạ này", "Bạn có muốn xóa danh bạ này không?", [
      { text: "Hủy" },
      {
        text: "Xóa",
        onPress: () => {
          setPeople(people.filter((per) => per.id !== id));
          setResult("Đã xóa thành công danh bạ");
        },
      },
    ]);
  };
    const filteredPeople = people.filter((per) =>
    per.name.toLowerCase().includes(search.toLowerCase()) ||
    per.phoneNum.includes(search)
    );


  const renderListPerson: ListRenderItem<person> = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>🙍‍♂️ {item.name} - {item.phoneNum}</Text>
    </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => editPerson(item)}>
          <Text style={styles.icon}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deletePerson(item.id)}>
          <Text style={styles.icon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Danh bạ Mobile</Text>
        {result ? <Text style={styles.result}>{result}</Text> : null}

      <TextInput
        placeholder="🌺Nhập tên"
        value={name}
        onChangeText={(item)=>setName(item)}
        style={styles.input}
      />
      <TextInput
        placeholder="📱Nhập số điện thoại"
        value={phoneNum}
        onChangeText={(item)=>setPhoneNum(item)}
        style={styles.input}
        keyboardType="phone-pad"
      />

      <View style={styles.addButton}>
        <Button title="➕ Thêm" onPress={addNewOrEditPerson} />
      </View>

      <TextInput
        placeholder="🔍 Tìm kiếm..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <FlatList
         data={people.filter(
            (per) =>
            per.name.toLowerCase().includes(search.toLowerCase()) ||
            per.phoneNum.includes(search)
        )}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderListPerson}
      />

      
    </View>
  );
};

export default ListContacts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#dee893ff",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#ed54b0ff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  addButton: {
    marginBottom: 15,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    elevation: 2,
  },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 20,
  },
  name: {
    fontSize: 16,
    color: "#222",
  },
  phone: {
    fontSize: 14,
    color: "#666",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  icon: {
    fontSize: 20,
  },
  result: {
    textAlign: "center",
    marginTop: 10,
    marginBottom: 10,
    color: "#e83535ff",
    fontWeight: "500",
  },
});
