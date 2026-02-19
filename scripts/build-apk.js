/**
 * APK oluşturur ve apk/MemeSagligim.apk olarak kopyalar.
 * Gereksinim: ANDROID_HOME tanımlı veya Windows'ta %LOCALAPPDATA%\Android\Sdk mevcut.
 */
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const androidDir = path.join(root, 'android');
const apkDir = path.join(root, 'apk');
const releaseApk = path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk');
const destApk = path.join(apkDir, 'MemeSagligim.apk');

function findSdkPath() {
  if (process.env.ANDROID_HOME) return process.env.ANDROID_HOME;
  if (process.env.ANDROID_SDK_ROOT) return process.env.ANDROID_SDK_ROOT;
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    const p = path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk');
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function main() {
  const sdkPath = findSdkPath();
  if (!sdkPath) {
    console.error('Android SDK bulunamadı. ANDROID_HOME tanımlayın veya EAS Build kullanın.');
    console.error('Detay: apk/README.md');
    process.exit(1);
  }

  const localProps = path.join(androidDir, 'local.properties');
  const content = `sdk.dir=${sdkPath.replace(/\\/g, '\\\\')}\n`;
  fs.mkdirSync(androidDir, { recursive: true });
  fs.writeFileSync(localProps, content, 'utf8');

  if (!fs.existsSync(androidDir) || !fs.existsSync(path.join(androidDir, 'build.gradle'))) {
    console.log('Prebuild çalıştırılıyor...');
    execSync('npx expo prebuild --platform android --no-install', {
      cwd: root,
      stdio: 'inherit',
    });
    fs.writeFileSync(localProps, content, 'utf8');
  }

  console.log('Gradle assembleRelease çalıştırılıyor (birkaç dakika sürebilir)...');
  const gradlew = process.platform === 'win32' ? 'gradlew.bat' : 'gradlew';
  execSync(`.\\${gradlew} assembleRelease`, {
    cwd: androidDir,
    stdio: 'inherit',
  });

  if (!fs.existsSync(releaseApk)) {
    console.error('APK oluşmadı:', releaseApk);
    process.exit(1);
  }

  fs.mkdirSync(apkDir, { recursive: true });
  fs.copyFileSync(releaseApk, destApk);
  console.log('APK kopyalandı:', destApk);
}

main();
