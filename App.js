import React from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView } from "react-native";
import ProfileCard from "./components/ProfileCard";

// --- Componente da Prática 2 ---
const Pratica2 = () => {
  return (
    <View style={styles.pratica}>
      <Text style={styles.baseText}>
        ESTE É UM AVISO <Text>IMPORTANTE</Text>
        <Text style={styles.blueText}> para todos os usuários.</Text>
      </Text>
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <ProfileCard
          image={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.D4jEZWG8gbwnCOcac7jJtAHaHa?pid=Api&P=0&h=180' }}
          name="Joana Luiza"
          role="Maquiadora"
        />

       
        <Pratica2 />  // a partir daqui é a prática 02
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#071122' },
  container: { 
    padding: 20, 
    alignItems: "center",  
    flexGrow: 1,
  },
  pratica: {
    marginTop: 40,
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
