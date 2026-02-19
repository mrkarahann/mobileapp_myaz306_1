import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_LAST_FEEL_FORM = '@meme_sagligim_last_feel_form';

export async function saveLastFeelFormDate() {
  try {
    await AsyncStorage.setItem(KEY_LAST_FEEL_FORM, new Date().toISOString());
  } catch (e) {
    // ignore
  }
}

export async function getLastFeelFormDate() {
  try {
    const s = await AsyncStorage.getItem(KEY_LAST_FEEL_FORM);
    if (!s) return null;
    const d = new Date(s);
    return isNaN(d.getTime()) ? null : d;
  } catch (e) {
    return null;
  }
}

export function formatLastSave(date) {
  if (!date) return null;
  const now = new Date();
  const diff = now - date;
  if (diff < 60000) return 'Az önce';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} dk önce`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} saat önce`;
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}
