import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';
import { DAILY_TIPS } from '../data/dailyTips';

export default function DailyTipScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  if (!DAILY_TIPS.length) {
    return (
      <ScreenLayout onHome={() => navigation.navigate('Home')}>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>💡</Text>
          <Text style={styles.emptyText}>Henüz ipucu yok.</Text>
          <Text style={styles.emptySub}>Formu doldurdukça size özel ipuçları burada görünecek.</Text>
        </View>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout onHome={() => navigation.navigate('Home')}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#AD1457']} />
        }
      >
        {DAILY_TIPS.map((tip) => (
          <View key={tip.id} style={styles.card}>
            <Text style={styles.date}>{tip.dateLabel}</Text>
            <Text style={styles.symptom}>{tip.symptom}</Text>
            <Text style={styles.text}>{tip.text}</Text>
          </View>
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 28 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#AD1457',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  date: { fontSize: 12, color: '#616161', marginBottom: 4 },
  symptom: { fontSize: 15, fontWeight: '700', color: '#AD1457', marginBottom: 8 },
  text: { fontSize: 15, color: '#1A1A1A', lineHeight: 23 },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyText: { fontSize: 19, fontWeight: '700', color: '#616161' },
  emptySub: { fontSize: 15, color: '#9E9E9E', marginTop: 10, textAlign: 'center', lineHeight: 22 },
});
