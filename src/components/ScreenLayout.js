import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingBottom: Platform.OS === 'ios' ? 28 : 20,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    backgroundColor: '#fff',
  },
  footerText: {
    marginLeft: 8,
    color: '#AD1457',
    fontWeight: '700',
    fontSize: 15,
  },
});

export function ScreenLayout({ children, onHome, showFooter = true }) {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>{children}</View>
      {showFooter && onHome && (
        <TouchableOpacity style={styles.footer} onPress={onHome} activeOpacity={0.7}>
          <Text style={{ fontSize: 22 }}>🏠</Text>
          <Text style={styles.footerText}>Anasayfa</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
