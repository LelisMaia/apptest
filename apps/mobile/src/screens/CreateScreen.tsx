import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import DrawingCanvas from '../components/DrawingCanvas';

export default function CreateScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Criar</Text>
      <View style={styles.section}>
        <Text style={styles.subtitle}>Desenhar agora</Text>
        <DrawingCanvas />
      </View>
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
  section: {
    gap: 12,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
  },
});
