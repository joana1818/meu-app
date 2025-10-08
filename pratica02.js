import React from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.baseText}>
        Este é um aviso <Text>IMPORTANTE</Text>
        <Text style={styles.blueText}> para todos os usuários.</Text>
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  baseText: {
    fontSize: 20,
    color: "gray",
  },
  blueText: {
    color: "blue",
  },
});
