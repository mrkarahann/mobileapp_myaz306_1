import { Platform } from 'react-native';

// Meme Sağlığım - Modern tema (fuchsia/magenta ağırlıklı)
export const colors = {
  primary: '#AD1457',
  primaryLight: '#E91E8C',
  purple: '#6A1B9A',
  green: '#2E7D32',
  yellow: '#F9A825',
  red: '#C62828',
  white: '#FFFFFF',
  background: '#F8F9FA',
  cardBg: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#616161',
  border: '#E8E8E8',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const borderRadius = {
  sm: 10,
  md: 14,
  lg: 20,
  full: 999,
};

// Gölge: iOS shadow / Android elevation
export const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  android: { elevation: 3 },
});
