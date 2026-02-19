import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function WelcomeScreen({ navigation }) {
  const { login, register, isLoading, error, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  React.useEffect(() => {
    if (isAuthenticated) {
      navigation.replace('Home');
    }
  }, [isAuthenticated, navigation]);

  const handleLogin = async () => {
    if (!email.trim()) {
      Alert.alert('Uyarı', 'Mail adresinizi giriniz.');
      return;
    }
    if (!password) {
      Alert.alert('Uyarı', 'Şifrenizi giriniz.');
      return;
    }
    const ok = await login(email.trim(), password);
    if (ok) navigation.replace('Home');
  };

  const handleRegister = async () => {
    if (!email.trim()) {
      Alert.alert('Uyarı', 'Mail adresinizi giriniz.');
      return;
    }
    if (!password || password.length < 4) {
      Alert.alert('Uyarı', 'Şifre en az 4 karakter olmalıdır.');
      return;
    }
    const ok = await register(email.trim(), password);
    if (ok) navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hoşgeldiniz!</Text>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.form}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Input
            label="Mail Adresiniz"
            value={email}
            onChangeText={setEmail}
            placeholder="Mail Adresinizi Giriniz"
            keyboardType="email-address"
            icon={<Text style={styles.icon}>✉️</Text>}
            error={error}
          />
          <Input
            label="Şifreniz"
            value={password}
            onChangeText={setPassword}
            placeholder="Şifrenizi Giriniz"
            secureTextEntry
            icon={<Text style={styles.icon}>🔒</Text>}
          />
          <Button title="Giriş Yap" onPress={handleLogin} loading={isLoading} style={styles.btn} />
          <Button
            title="Kayıt Ol"
            onPress={handleRegister}
            variant="secondary"
            loading={isLoading}
            style={styles.btn}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#AD1457',
    paddingTop: 56,
    paddingBottom: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.3,
  },
  form: { flex: 1, padding: 24 },
  scroll: { paddingBottom: 24 },
  icon: { fontSize: 18 },
  btn: { marginTop: 8 },
});
