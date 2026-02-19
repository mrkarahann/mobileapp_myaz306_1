import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { ScreenLayout } from '../components/ScreenLayout';
import { Button } from '../components/Button';
import { FEEL_TODAY_QUESTIONS } from '../data/feelTodayQuestions';
import { getLastFeelFormDate, saveLastFeelFormDate, formatLastSave } from '../utils/formStorage';

export default function FeelTodayFormScreen({ navigation }) {
  const [answers, setAnswers] = useState({});
  const [saving, setSaving] = useState(false);
  const [lastSave, setLastSave] = useState(null);

  useEffect(() => {
    getLastFeelFormDate().then(setLastSave);
  }, []);

  const setAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      await saveLastFeelFormDate();
      setLastSave(new Date());
      Alert.alert('Kaydedildi', 'Formunuz başarıyla kaydedildi.');
      setAnswers({});
    } catch (e) {
      Alert.alert('Hata', 'Kayıt sırasında bir hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenLayout onHome={() => navigation.navigate('Home')}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Kendinize Uygun Şekilde Formu</Text>
        {lastSave && (
          <Text style={styles.lastSave}>Son kayıt: {formatLastSave(lastSave)}</Text>
        )}
        <View style={styles.card}>
          {FEEL_TODAY_QUESTIONS.map((q) => (
            <View key={q.id} style={styles.row}>
              <Text style={styles.question}>{q.label}</Text>
              <View style={styles.options}>
                <TouchableOpacity
                  style={[
                    styles.option,
                    answers[q.id] === true && styles.optionSelected,
                  ]}
                  onPress={() => setAnswer(q.id, true)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      answers[q.id] === true && styles.optionTextSelected,
                    ]}
                  >
                    Evet
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.option,
                    answers[q.id] === false && styles.optionSelected,
                  ]}
                  onPress={() => setAnswer(q.id, false)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      answers[q.id] === false && styles.optionTextSelected,
                    ]}
                  >
                    Hayır
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
        <Button title="Formu Kaydet" onPress={handleSave} loading={saving} style={styles.btn} />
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
    marginBottom: 8,
  },
  lastSave: {
    fontSize: 13,
    color: '#616161',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  row: { marginBottom: 20 },
  question: { fontSize: 16, color: '#1A1A1A', marginBottom: 10, fontWeight: '600' },
  options: { flexDirection: 'row' },
  option: {
    flex: 1,
    marginRight: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E8E8E8',
    alignItems: 'center',
  },
  optionSelected: { borderColor: '#AD1457', backgroundColor: '#FCE4EC' },
  optionText: { fontSize: 15, color: '#616161' },
  optionTextSelected: { color: '#AD1457', fontWeight: '700' },
  btn: { alignSelf: 'stretch' },
});
