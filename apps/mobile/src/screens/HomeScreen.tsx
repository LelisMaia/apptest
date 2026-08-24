import React from 'react';
import { FlatList, Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const mockPosts = [
  {
    id: '1',
    user: 'demo_artist',
    caption: 'Primeiro post do SketchGram!',
    image: 'https://placehold.co/600x600',
  },
  {
    id: '2',
    user: 'sketch_mate',
    caption: 'Desafio da semana: criaturas mágicas.',
    image: 'https://placehold.co/600x600',
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={mockPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.user}>{item.user}</Text>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.caption}>{item.caption}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  user: {
    fontWeight: '600',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
  },
  caption: {
    marginTop: 8,
  },
});
