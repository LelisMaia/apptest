import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

const mockMessages = [
  { id: '1', user: 'sketch_mate', text: 'Curti seu último desenho!' },
  { id: '2', user: 'art_challenger', text: 'Vamos fazer um dueto?' },
];

export default function InboxScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mensagens</Text>
      {mockMessages.map((message) => (
        <View key={message.id} style={styles.card}>
          <Text style={styles.user}>{message.user}</Text>
          <Text>{message.text}</Text>
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    marginBottom: 12,
  },
  user: {
    fontWeight: '600',
    marginBottom: 4,
  },
});
