import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';

export default function AboutScreen({ navigation }) {
  return (
    <ScreenLayout onHome={() => navigation.navigate('Home')}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Hakkımızda</Text>
        <View style={styles.card}>
          <Text style={styles.paragraph}>
            Meme Sağlığım uygulaması, meme sağlığı konusunda farkındalık ve destek sunmak amacıyla
            geliştirilmiştir.
          </Text>
          <Text style={styles.paragraph}>
            Uygulama; günlük hissiyat formları, eğitim içerikleri, formlar ve ölçekler ile günlük
            ipuçları sunarak kullanıcıların bilgilendirilmesine ve takibine yardımcı olur.
          </Text>
          <Text style={styles.paragraph}>
            Bu uygulama tıbbi tavsiye niteliği taşımaz. Sağlık durumunuzla ilgili kararlar için
            mutlaka bir sağlık kuruluşuna başvurunuz.
          </Text>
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
  paragraph: {
    fontSize: 15,
    color: '#1A1A1A',
    lineHeight: 24,
    marginBottom: 16,
  },
});
