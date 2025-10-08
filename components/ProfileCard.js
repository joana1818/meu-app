// components/ProfileCard.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProfileCard({ image, name = 'Joana Luiza', role = 'Front-end' }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={image} style={styles.avatar} />
        <View style={styles.textGroup}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
      </View>
    </View>
  );
}
<ProfileCard
  image={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.D4jEZWG8gbwnCOcac7jJtAHaHa?pid=Api&P=0&h=180' }}
  name="Joana Luiza"
  role="Maquiadora"
/>


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0f1724',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#12202b',
    margin: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 72, height: 72, borderRadius: 36, marginRight: 12, backgroundColor: '#2b3946' },
  textGroup: { flex: 1 },
  name: { fontSize: 18, color: '#e6eef8', fontWeight: '700' },
  role: { fontSize: 14, color: '#9aa4ae', marginTop: 4 },
});
