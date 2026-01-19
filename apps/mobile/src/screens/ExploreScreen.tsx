import React from 'react';
import { FlatList, Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const mockTags = ['#criaturamagica', '#dailygesture', '#60sdraw', '#pixelart'];
const mockExplore = Array.from({ length: 12 }).map((_, index) => ({
  id: `${index}`,
  image: 'https://placehold.co/300x300',
}));

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Explorar</Text>
      <View style={styles.tags}>
        {mockTags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            {tag}
          </Text>
        ))}
      </View>
      <FlatList
        data={mockExplore}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Image source={{ uri: item.image }} style={styles.gridImage} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 12,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tag: {
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 12,
  },
  gridImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    margin: 4,
    backgroundColor: '#eee',
  },
});
