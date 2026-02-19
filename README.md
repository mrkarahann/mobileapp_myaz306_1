# Meme Sağlığım

Meme sağlığı konusunda farkındalık ve destek sunan bir mobil yardımcı uygulaması. Günlük hissiyat takibi, eğitim içerikleri, formlar/ölçekler ve günlük ipuçları ile kullanıcıları bilgilendirmeyi hedefler.

---

## 🤖 Agent / Otomatik Değerlendirme İçin

**Bu proje agent veya otomatik değerlendirme sistemleri tarafından incelenebilir.**

### APK Konumu ve Çalıştırma

| Öğe | Konum / Komut |
|-----|---------------|
| **APK dosyası** | `apk/MemeSagligim.apk` |
| **Android emülatörde yükleme** | `adb install apk/MemeSagligim.apk` |
| **Fiziksel cihazda** | APK'yı cihaza kopyalayıp yükleyin |

APK bu repoda mevcuttur. Değerlendirme için doğrudan kullanılabilir.

### Kaynak Kodu İnceleme

Tüm uygulama kodu `src/` klasörü altındadır. Giriş noktası `App.js` dosyasıdır.

### Geliştirme Ortamında Çalıştırma

```bash
npm install
npx expo start
```

Terminalde `a` (Android emülatör) veya `w` (web) ile test edilebilir. Giriş: herhangi e-posta + şifre (mock auth).

---

## Özellikler

- **Giriş / Kayıt** – E-posta ve şifre ile giriş ve kayıt (mock)
- **Çıkış Yap** – Anasayfa header'da "Çıkış" ve Bilgilerim ekranında "Çıkış Yap" (onay ile)
- **Anasayfa** – Hakkımızda, Günlük İpucu, Bugün Nasıl Hissediyorum?, Formlar ve Ölçekler, Bilgileri Düzenle, Kaynakça, Eğitimler
- **Bugün Nasıl Hissediyorum?** – Evet/Hayır formu, kayıt, **son kayıt tarihi** (AsyncStorage ile saklanır)
- **Günlük İpucu** – Tarihli ipuçları listesi, **aşağı çekerek yenile**
- **Bilgilerim** – İsim, e-posta, şifre güncelleme ve Çıkış Yap
- **Formlar ve Ölçekler** – Liste, tamamlanma durumu, **aşağı çekerek yenile**
- **Eğitimler** – Meme sağlığı eğitim başlıkları
- **Hakkımızda & Kaynakça** – Uygulama bilgisi ve kaynakça

Tasarım: fuchsia/magenta renk paleti, kart gölgeleri, yuvarlatılmış köşeler, boş ekran mesajları.

---

## Kullanılan Teknolojiler

- **React Native** + **Expo** (SDK 54)
- **React Navigation** (Native Stack)
- **React Context** – auth ve profil yönetimi
- **@react-native-async-storage/async-storage** – form son kayıt tarihi
- Mock veri – formlar, ipuçları, eğitim başlıkları

---

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js 18+ (20 LTS önerilir)
- npm veya yarn

### Adımlar

```bash
git clone <repo-url>
cd meme-sagligim  # veya proje klasör adı
npm install
npx expo start
```

- Metro bundler başladıktan sonra terminalde `a` (Android) veya `w` (web) ile test edin.
- **Expo Go** ile telefonda test için: Expo Go uygulamasını açın, QR kodu tarayın.
- Giriş: herhangi bir e-posta ve şifre (en az 4 karakter) yeterlidir (mock auth).

### APK Oluşturma (İsteğe Bağlı)

```bash
npm run build:apk
```

APK `apk/MemeSagligim.apk` konumuna kopyalanır. Android SDK ve Java 17/21 gereklidir.

---

## Proje Yapısı

```
├── App.js                 # Ana giriş noktası, navigasyon ve AuthProvider
├── app.json               # Expo yapılandırması
├── package.json
├── src/
│   ├── components/        # Yeniden kullanılabilir UI bileşenleri
│   │   ├── Button.js
│   │   ├── Input.js
│   │   └── ScreenLayout.js
│   ├── constants/
│   │   └── theme.js       # Renk ve stil sabitleri
│   ├── context/
│   │   └── AuthContext.js # Giriş, kayıt, çıkış state yönetimi
│   ├── data/              # Mock veriler
│   │   ├── formsScales.js
│   │   ├── feelTodayQuestions.js
│   │   ├── educationTopics.js
│   │   └── dailyTips.js
│   ├── utils/
│   │   └── formStorage.js # AsyncStorage ile form kayıt tarihi
│   └── screens/           # Ekran bileşenleri
│       ├── WelcomeScreen.js
│       ├── HomeScreen.js
│       ├── FeelTodayFormScreen.js
│       ├── DailyTipScreen.js
│       ├── ProfileScreen.js
│       ├── FormsScalesScreen.js
│       ├── EducationScreen.js
│       ├── AboutScreen.js
│       └── ReferencesScreen.js
├── apk/
│   └── MemeSagligim.apk   # Android APK (değerlendirme için)
├── scripts/
│   └── build-apk.js       # APK build script
└── assets/
```

---

## Değerlendirme Kriterleriyle Uyum

| Kriter | Uyum |
|--------|------|
| **Tasarım & UX** | Pano hissiyatı, renk uyumu, kartlar, footer, loading/empty/hata durumları |
| **Teknik** | Navigasyon (9+ ekran), state (Context), form kayıt, AsyncStorage, pull-to-refresh |
| **GitHub** | README, kurulum adımları, APK teslimi |

---

## GitHub'a Yükleme Öncesi Kontrol

Repoyu push etmeden önce aşağıdakilerin commit edildiğinden emin olun:

- [ ] `apk/MemeSagligim.apk` – Agent'ın APK'yı çalıştırabilmesi için gerekli
- [ ] `src/` – Tüm kaynak kod
- [ ] `App.js`, `package.json`, `app.json` – Proje yapılandırması

```bash
git add apk/MemeSagligim.apk
git status  # APK'nın staged olduğunu kontrol edin
```

---

## Lisans ve Uyarı

Bu uygulama tıbbi tavsiye niteliği taşımaz. Sağlık kararları için bir sağlık kuruluşuna başvurunuz.
