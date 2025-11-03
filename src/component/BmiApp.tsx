import React, { useState, useRef } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

const BMICalculator = () => {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bMI, setBMI] = useState<number | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [statusColor, setStatusColor] = useState<string>("#4CAF50");

  const inputA = useRef<TextInput>(null);
  const inputB = useRef<TextInput>(null);

  const Calculator = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;

    if (isNaN(w) || w <= 0) {
      setStatus("⚠️ Vui lòng nhập lại cân nặng hợp lệ!");
      setStatusColor("#E91E63");
      inputA.current?.focus();
      setWeight("");
      return;
    }

    if (isNaN(h) || h <= 0) {
      setStatus("⚠️ Vui lòng nhập lại chiều cao hợp lệ!");
      setStatusColor("#E91E63");
      inputB.current?.focus();
      setHeight("");
      return;
    }

    const bmiValue = parseFloat((w / (h * h)).toFixed(2));
    setBMI(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Gầy (Thiếu cân)");
      setStatusColor("#03A9F4");
    } else if (bmiValue < 25) {
      setStatus("Bình thường");
      setStatusColor("#4CAF50");
    } else if (bmiValue < 30) {
      setStatus("Thừa cân");
      setStatusColor("#FFC107");
    } else if (bmiValue < 35) {
      setStatus("Béo phì độ I");
      setStatusColor("#FF9800");
    } else if (bmiValue < 40) {
      setStatus("Béo phì độ II");
      setStatusColor("#F44336");
    } else {
      setStatus("Nguy hiểm (Béo phì độ III)");
      setStatusColor("#B71C1C");
    }
  };

  const Reset = () => {
    setWeight("");
    setHeight("");
    setBMI(null);
    setStatus(null);
    setStatusColor("#4CAF50");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💪 BMI Calculator</Text>

      <TextInput
        ref={inputA}
        placeholder="Nhập cân nặng (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
        style={styles.input}
      />

      <TextInput
        ref={inputB}
        placeholder="Nhập chiều cao (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
        style={styles.input}
      />

      <View style={styles.buttonRow}>
        <View style={styles.buttonBox}>
          <Button title="Tính BMI" onPress={Calculator} color="#4CAF50" />
        </View>
        <View style={styles.buttonBox}>
          <Button title="Reset" onPress={Reset} color="#9E9E9E" />
        </View>
      </View>
      {bMI && (
        <View style={[styles.resultBox, { backgroundColor: statusColor }]}>
          <Text style={styles.resultText}>BMI: {bMI}</Text>
          <Text style={styles.statusText}>{status}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    width: "90%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 15,
    marginVertical: 10,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginTop: 10,
  },
  buttonBox: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 12,
    overflow: "hidden",
  },
  resultBox: {
    marginTop: 25,
    padding: 20,
    borderRadius: 12,
    width: "90%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  resultText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  statusText: {
    fontSize: 18,
    color: "#fff",
    marginTop: 5,
  },
});

export default BMICalculator;
