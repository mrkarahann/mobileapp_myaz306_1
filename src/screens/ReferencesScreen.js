import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';

const REFERENCES = [
  'Dünya Sağlık Örgütü (WHO) – Meme Kanseri Bilgi Notları',
  'T.C. Sağlık Bakanlığı – Kanser Tarama Programları',
  'Destekleyici Bakım ve Yaşam Kalitesi Ölçekleri – İlgili literatür',
];

export default function ReferencesScreen({ navigation }) {
  return (
    <ScreenLayout onHome={() => navigation.navigate('Home')}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Kaynakça</Text>
        <View style={styles.card}>
          {REFERENCES.map((ref, i) => (
            <Text key={i} style={styles.item}>
              • {ref}
            </Text>
          ))}
        </View>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  item: {
    fontSize: 15,
    color: '#1A1A1A',
    lineHeight: 26,
    marginBottom: 8,
  },
});
