# APK

Bu klasörde uygulamanın Android APK dosyası (**MemeSagligim.apk**) bulunur.

**Değerlendirme:** Agent veya otomatik test için `apk/MemeSagligim.apk` doğrudan kullanılabilir. `adb install apk/MemeSagligim.apk` ile emülatöre yüklenir.

## APK Oluşturma

```bash
npm run build:apk
```

**Gereksinimler:**
- Node.js ve `npm install` tamamlanmış olmalı
- Android SDK (`%LOCALAPPDATA%\Android\Sdk` veya `ANDROID_HOME`)
- Java 17 veya 21 (Java 25 Gradle 8.x ile uyumlu değil; proje Android Studio JBR kullanacak şekilde ayarlandı)

**Alternatif (bulut):** `eas build --platform android --profile preview` ile EAS Build kullanabilirsiniz.
