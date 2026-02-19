import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';

const cards = [
  { id: 'about', title: 'HAKKIMIZDA', color: '#6A1B9A', icon: 'ℹ️', screen: 'About' },
  { id: 'tip', title: 'Günlük İpucu', color: '#F9A825', icon: '💡', screen: 'DailyTip' },
  { id: 'feel', title: 'Bugün Nasıl Hissediyorum?', color: '#AD1457', icon: '💬', screen: 'FeelTodayForm' },
  { id: 'forms', title: 'Formlar ve Ölçekler', color: '#2E7D32', icon: '📄', screen: 'FormsScales' },
  { id: 'profile', title: 'Şifre ve Bilgileri Düzenle', color: '#6A1B9A', icon: '👤', screen: 'Profile' },
  { id: 'refs', title: 'Kaynakça', color: '#C62828', icon: '📚', screen: 'References' },
  { id: 'education', title: 'Eğitimler', color: '#5E35B1', icon: '🎓', screen: 'Education' },
];

const cardShadow = Platform.select({
  ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.12, shadowRadius: 6 },
  android: { elevation: 4 },
});

export default function HomeScreen({ navigation }) {
  return (
    <ScreenLayout showFooter={false}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {cards.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={[styles.card, cardShadow, { backgroundColor: card.color }]}
              onPress={() => navigation.navigate(card.screen)}
              activeOpacity={0.88}
            >
              <Text style={styles.cardIcon}>{card.icon}</Text>
              <Text style={styles.cardTitle}>{card.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.footer}>
          <Text style={styles.footerIcon}>🏠</Text>
          <Text style={styles.footerText}>Anasayfa</Text>
        </View>
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 36 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
    minHeight: 118,
    justifyContent: 'center',
  },
  cardIcon: { fontSize: 32, marginBottom: 10 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: '#fff', letterSpacing: 0.2 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  footerIcon: { fontSize: 22 },
  footerText: { marginLeft: 8, color: '#AD1457', fontWeight: '700', fontSize: 15 },
});
