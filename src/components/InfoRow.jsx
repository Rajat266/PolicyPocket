import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export default function InfoRow({ label, value, last = false }) {
  return (
    <View style={[styles.row, !last && styles.divider]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  label: {
    color: colors.faint,
    fontSize: 11,
    fontFamily: 'Poppins-Bold',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  value: {
    color: colors.ink,
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    marginTop: 4,
  },
});
