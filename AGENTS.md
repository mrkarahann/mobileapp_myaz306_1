# Agent Değerlendirme Rehberi

Bu dosya, projeyi otomatik değerlendiren agent'lar için kısa bir rehberdir.

## APK Çalıştırma

APK dosyası: **`apk/MemeSagligim.apk`**

Android emülatörde yüklemek için:
```bash
adb install apk/MemeSagligim.apk
```

## Kaynak Kod Konumları

| Amaç | Konum |
|------|-------|
| Ana giriş noktası | `App.js` |
| Ekranlar | `src/screens/` |
| Bileşenler | `src/components/` |
| Auth state | `src/context/AuthContext.js` |
| Veri depolama | `src/utils/formStorage.js` |
| Mock veriler | `src/data/` |

## Test Bilgileri

- **Giriş:** Herhangi e-posta + en az 4 karakter şifre (mock auth)
- **Expo ile test:** `npm install && npx expo start` → terminalde `a` veya `w`
