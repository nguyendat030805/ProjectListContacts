import React, { useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { RadioButton, Provider as PaperProvider, Button } from "react-native-paper";

const CalculatorPaper = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [operation, setOperation] = useState("+");

  const inputA = useRef<TextInput>(null);
  const inputB = useRef<TextInput>(null);

  const Caculate = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA)) {
      setError("⚠️ Vui lòng nhập lại số A");
      setResult(null);
      setA("");
      inputA.current?.focus();
      return;
    }

    if (isNaN(numB)) {
      setError("⚠️ Vui lòng nhập lại số B");
      setResult(null);
      setB("");
      inputB.current?.focus();
      return;
    }

    if (operation === "/" && numB === 0) {
      setError("⚠️ B phải khác 0 khi chia");
      setResult(null);
      setB("");
      inputB.current?.focus();
      return;
    }

    let res = 0;
    switch (operation) {
      case "+": res = numA + numB; break;
      case "-": res = numA - numB; break;
      case "*": res = numA * numB; break;
      case "/": res = numA / numB; break;
    }

    setResult(res);
    setError(null);
  };

  return (
    <PaperProvider>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>🧮 Calculator</Text>

        <TextInput
          ref={inputA}
          placeholder="Nhập số A"
          keyboardType="numeric"
          value={a}
          onChangeText={setA}
          style={{ borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 8 }}
        />

        <TextInput
          ref={inputB}
          placeholder="Nhập số B"
          keyboardType="numeric"
          value={b}
          onChangeText={setB}
          style={{ borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 8 }}
        />

        {/* 🔹 Radio Buttons để chọn phép toán */}
        <RadioButton.Group onValueChange={setOperation} value={operation}>
          <View style={{ flexDirection: "row", justifyContent: "space-around", marginVertical: 10 }}>
            {["+", "-", "*", "/"].map((op) => (
              <View key={op} style={{ flexDirection: "row", alignItems: "center" }}>
                <RadioButton value={op} />
                <Text style={{ fontSize: 18 }}>{op}</Text>
              </View>
            ))}
          </View>
        </RadioButton.Group>

        {/* 🔹 Nút tính toán */}
        <Button
          mode="contained"
          onPress={Caculate}
          style={{ backgroundColor: "#28a745", padding: 5, borderRadius: 8, marginTop: 10 }}
          labelStyle={{ fontSize: 18 }}
        >
          Tính
        </Button>

        {/* 🔹 Hiển thị lỗi hoặc kết quả */}
        {error && <Text style={{ color: "red", marginTop: 15 }}>{error}</Text>}
        {result !== null && (
          <Text style={{ fontSize: 20, marginTop: 15 }}>✅ Kết quả: {result}</Text>
        )}
      </View>
    </PaperProvider>
  );
};

export default CalculatorPaper;
