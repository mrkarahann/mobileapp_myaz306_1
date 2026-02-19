import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';
import { EDUCATION_TOPICS } from '../data/educationTopics';

export default function EducationScreen({ navigation }) {
  return (
    <ScreenLayout onHome={() => navigation.navigate('Home')}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Meme Sağlığı Hakkında Eğitimler!</Text>
        {EDUCATION_TOPICS.map((cat, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={styles.category}>{cat.category}</Text>
            {cat.items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.row}
                activeOpacity={0.8}
                onPress={() => {}}
              >
                <Text style={styles.rowTitle}>{item.title}</Text>
                <View style={styles.infoBadge}>
                  <Text style={styles.infoText}>i</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 24 },
  subtitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#AD1457',
    marginBottom: 18,
  },
  section: { marginBottom: 24 },
  category: {
    fontSize: 14,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  rowTitle: { fontSize: 16, color: '#1A1A1A', flex: 1, fontWeight: '600' },
  infoBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#6A1B9A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
