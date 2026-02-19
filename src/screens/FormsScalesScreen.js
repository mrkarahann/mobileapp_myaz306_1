import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';
import { FORMS_AND_SCALES } from '../data/formsScales';

export default function FormsScalesScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 700);
  }, []);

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
        <Text style={styles.subtitle}>Formlar ve Ölçekler</Text>
        {FORMS_AND_SCALES.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📄</Text>
            <Text style={styles.emptyText}>Henüz form bulunmuyor.</Text>
          </View>
        ) : (
          FORMS_AND_SCALES.map((form) => (
            <TouchableOpacity
              key={form.id}
              style={styles.card}
              activeOpacity={0.82}
              onPress={() => {}}
            >
              <Text style={styles.cardTitle}>{form.title}</Text>
              {form.completed && form.completedAt ? (
                <Text style={styles.completed}>{form.completedAt}</Text>
              ) : (
                <Text style={styles.pending}>Tamamlanmadı</Text>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 28 },
  subtitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#AD1457',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 6 },
  completed: { fontSize: 13, color: '#2E7D32', fontWeight: '600' },
  pending: { fontSize: 13, color: '#616161' },
  empty: { padding: 32, alignItems: 'center' },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyText: { fontSize: 17, color: '#616161', fontWeight: '600' },
});
