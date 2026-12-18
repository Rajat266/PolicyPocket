import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

const TONES = {
  Active: { color: colors.success, background: colors.successBg },
  Approved: { color: colors.success, background: colors.successBg },
  Expired: { color: colors.warning, background: colors.warningBg },
  'Under review': { color: colors.warning, background: colors.warningBg },
  Cancelled: { color: colors.muted, background: colors.neutralBg },
  Submitted: { color: colors.info, background: colors.infoBg },
  Rejected: { color: colors.danger, background: colors.dangerBg },
};

export default function StatusChip({ status }) {
  const tone = TONES[status] || TONES.Cancelled;
  return (
    <View style={[styles.chip, { backgroundColor: tone.background }]}>
      <Text style={[styles.text, { color: tone.color }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  text: {
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
  },
});
