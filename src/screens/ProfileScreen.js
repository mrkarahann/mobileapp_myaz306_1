import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { ScreenLayout } from '../components/ScreenLayout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function ProfileScreen({ navigation }) {
  const { user, updateProfile, logout } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!name.trim()) {
      Alert.alert('Uyarı', 'İsim-Soyisim alanı boş bırakılamaz.');
      return;
    }
    if (password && password !== confirmPassword) {
      Alert.alert('Uyarı', 'Şifreler eşleşmiyor.');
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      updateProfile(name.trim(), email.trim());
      setPassword('');
      setConfirmPassword('');
      Alert.alert('Başarılı', 'Bilgileriniz güncellendi.');
    } catch (e) {
      Alert.alert('Hata', 'Güncelleme sırasında bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenLayout onHome={() => navigation.navigate('Home')}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.subtitle}>Bilgilerini Düzenle!</Text>
          <Input
            label="İsim-Soyisim"
            value={name}
            onChangeText={setName}
            placeholder="İsim Soyisim"
            icon={<Text style={styles.icon}>👤</Text>}
          />
          <Input
            label="Mail Adresiniz"
            value={email}
            onChangeText={setEmail}
            placeholder="Mail adresinizi giriniz"
            keyboardType="email-address"
            icon={<Text style={styles.icon}>✉️</Text>}
          />
          <Input
            label="Şifreniz (değiştirmek için)"
            value={password}
            onChangeText={setPassword}
            placeholder="Yeni şifre"
            secureTextEntry
            icon={<Text style={styles.icon}>🔒</Text>}
          />
          <Input
            label="Şifreyi Onayla"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Şifreyi tekrar giriniz"
            secureTextEntry
          />
          <Button
            title="Bilgilerini Güncelle"
            onPress={handleUpdate}
            loading={loading}
            style={styles.btn}
          />
          <Button
            title="Çıkış Yap"
            onPress={() => {
              Alert.alert('Çıkış', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', [
                { text: 'İptal', style: 'cancel' },
                { text: 'Çıkış Yap', style: 'destructive', onPress: logout },
              ]);
            }}
            variant="secondary"
            style={[styles.btn, styles.logoutBtn]}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  keyboard: { flex: 1 },
  content: { padding: 16, paddingBottom: 24 },
  subtitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#AD1457',
    marginBottom: 20,
  },
  icon: { fontSize: 18 },
  btn: { marginTop: 8 },
  logoutBtn: { marginTop: 16, backgroundColor: '#B71C1C' },
});
