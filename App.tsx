import axios from "axios";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

interface Slip {
  id: number;
  advice: string;
}

export default function App() {
  const [advice, setAdvice] = useState<string>("");

  useEffect(() => {
    getAdvice();
  }, []);

  async function getAdvice() {
    try {
      const response = await axios.get<{ slip: Slip }>(
        "https://api.adviceslip.com/advice",
        { headers: { "Cache-Control": "no-cache" } } // evita cache
      );
      console.log(response.data.slip);
      setAdvice(response.data.slip.advice);
    } catch (erro) {
      console.log(erro);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💡 Conselho do Dia</Text>
      <Text style={styles.advice}>"{advice}"</Text>

      <TouchableOpacity style={styles.button} onPress={getAdvice}>
        <Text style={styles.buttonText}>Novo Conselho</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white", // fundo branco
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  advice: {
    fontSize: 18,
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 30,
    color: "#555",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
