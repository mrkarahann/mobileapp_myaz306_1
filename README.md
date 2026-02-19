# Meme Sağlığım

Meme sağlığı konusunda farkındalık ve destek sunan bir mobil yardımcı uygulaması. Günlük hissiyat takibi, eğitim içerikleri, formlar/ölçekler ve günlük ipuçları ile kullanıcıları bilgilendirmeyi hedefler.

## Özellikler

- **Giriş / Kayıt** – E-posta ve şifre ile giriş ve kayıt (mock)
- **Çıkış Yap** – Anasayfa header’da “Çıkış” ve Bilgilerim ekranında “Çıkış Yap” (onay ile)
- **Anasayfa** – Hakkımızda, Günlük İpucu, Bugün Nasıl Hissediyorum?, Formlar ve Ölçekler, Bilgileri Düzenle, Kaynakça, Eğitimler
- **Bugün Nasıl Hissediyorum?** – Evet/Hayır formu, kayıt, **son kayıt tarihi** (AsyncStorage ile saklanır)
- **Günlük İpucu** – Tarihli ipuçları listesi, **aşağı çekerek yenile**
- **Bilgilerim** – İsim, e-posta, şifre güncelleme ve Çıkış Yap
- **Formlar ve Ölçekler** – Liste, tamamlanma durumu, **aşağı çekerek yenile**
- **Eğitimler** – Meme sağlığı eğitim başlıkları
- **Hakkımızda & Kaynakça** – Uygulama bilgisi ve kaynakça

Tasarım: fuchsia/magenta renk paleti, kart gölgeleri, yuvarlatılmış köşeler, boş ekran mesajları.

## Kullanılan Teknolojiler

- **React Native** + **Expo** (SDK 54)
- **React Navigation** (Native Stack)
- **React Context** – auth ve profil
- **@react-native-async-storage/async-storage** – form son kayıt tarihi
- Mock veri – formlar, ipuçları, eğitim başlıkları

---

## Kurulum ve Çalıştırma (Agent / Otomatik Test)

**Agent veya CI ortamı bu komutlarla uygulamayı çalıştırabilir.** Gereksinim: Node.js (20 LTS önerilir) ve npm.

Proje kök dizininde:

```bash
cd <proje_koku>
npm install
npx expo start
```

- `npm install` tamamlandıktan sonra `npx expo start` ile Metro bundler başlar.
- Uygulama **Expo Go** (SDK 54) ile telefonda açılabilir; emülatörde test için terminalde `a` (Android) veya `w` (web) kullanılabilir.
- Giriş: herhangi bir e-posta ve şifre ile “Giriş Yap” veya “Kayıt Ol” yeterlidir (mock auth).

**Not:** Windows’ta Node 24 kullanılıyorsa `node:sea` klasör hatası alınırsa, projede `node_modules/@expo/cli/build/src/start/server/metro/externals.js` içinde Windows uyumlu yama uygulanmış olabilir; gerekirse Node 20 LTS kullanın.

---

## Proje Yapısı

```
├── App.js
├── app.json
├── package.json
├── src/
│   ├── components/    # Button, Input, ScreenLayout
│   ├── constants/     # theme.js
│   ├── context/       # AuthContext
│   ├── data/          # Mock veriler
│   ├── utils/         # formStorage (AsyncStorage)
│   └── screens/       # Tüm ekranlar
├── apk/              # Android APK (MemeSagligim.apk)
└── assets/
```

## Değerlendirme Kriterleriyle Uyum

- **Tasarım & UX:** Pano hissiyatı, renk uyumu, kartlar, footer, loading/empty/hata durumları.
- **Teknik:** Navigasyon (9+ ekran), state (Context), form kayıt, AsyncStorage, pull-to-refresh.
- **GitHub:** README, kurulum adımları, APK veya Expo linki teslimi.

Bu uygulama tıbbi tavsiye niteliği taşımaz. Sağlık kararları için bir sağlık kuruluşuna başvurunuz.
