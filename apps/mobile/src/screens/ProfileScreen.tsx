import React from 'react';
import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: 'https://placehold.co/96x96' }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>Demo Artist</Text>
          <Text style={styles.handle}>@demo_artist</Text>
        </View>
      </View>
      <View style={styles.stats}>
        <Text>Posts: 12</Text>
        <Text>Seguidores: 340</Text>
        <Text>Seguindo: 180</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.subtitle}>Badges</Text>
        <View style={styles.badges}>
          <Text style={styles.badge}>Top 10 da semana</Text>
          <Text style={styles.badge}>3 desafios completos</Text>
        </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  handle: {
    color: '#6b7280',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  section: {
    marginTop: 12,
  },
  subtitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    backgroundColor: '#eef2ff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
});
