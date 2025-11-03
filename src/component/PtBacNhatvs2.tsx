import React, { useRef, useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

const PtBacNhat = () => {
  const [numA, setNumA] = useState('');
  const [numB, setNumB] = useState('');
  const [result, setResult] = useState('');
  const inputA = useRef<TextInput>(null);
  const inputB = useRef<TextInput>(null);

  const giaiPhuongTrinh = () => {
    const a = parseFloat(numA);
    const b = parseFloat(numB);

    if (isNaN(a)) {
      setResult('⚠️ Vui lòng nhập a hợp lệ!');
      setNumA('');
      inputA.current?.focus(); 
      return;
    }

    if (isNaN(b)) {
      setResult('⚠️ Vui lòng nhập b hợp lệ!');
      setNumB('');
        inputB.current?.focus(); 
      return;
    }

    if (a === 0 && b === 0) {
      setResult('Phương trình vô số nghiệm.');
      setNumA('');
      setNumB('');
    } else if (a === 0 && b !== 0) {
      setResult('Phương trình vô nghiệm.');
      setNumA('');
      setNumB('');
    } else {
      const x = -b / a;
      setResult(`✅ Nghiệm x = ${x.toFixed(2)}`);
      setNumA('');
      setNumB('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giải phương trình bậc nhất</Text>
      <TextInput
        ref={inputA}
        placeholder="Nhập a"
        keyboardType="numeric"
        value={numA}
        onChangeText={setNumA}
        style={styles.input}
      />
      <TextInput
        ref={inputB}
        placeholder="Nhập b"
        keyboardType="numeric"
        value={numB}
        onChangeText={setNumB}
        style={styles.input}
      />
      <Button title="Giải" onPress={giaiPhuongTrinh} />
      <Text style={styles.result}>{result}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
  result: { marginTop: 10, fontSize: 16 },
});

export default PtBacNhat;
