import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, shadow, typeColors } from '../theme/colors';
import { formatDate, formatMoney } from '../utils/format';
import StatusChip from './StatusChip';

export default function PolicyCard({ policy, onPress, onRaiseClaim }) {
  const tone = typeColors[policy.type] || colors.header;

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <View style={[styles.hero, { backgroundColor: tone }]}>
          <View style={styles.heroTop}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{policy.type}</Text>
            </View>
            <StatusChip status={policy.status} />
          </View>
          <Text style={styles.plan} numberOfLines={1}>
            {policy.planName}
          </Text>
          <Text style={styles.insurer}>{policy.insurer}</Text>
        </View>
        <View style={styles.body}>
          <Text style={styles.number}>{policy.policyNumber}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.premium}>{formatMoney(policy.premium)}</Text>
            <Text style={styles.freq}>/ {policy.premiumFrequency}</Text>
          </View>
          <Text style={styles.until}>
            Cover till {formatDate(policy.endDate)}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.claimButton}
        onPress={onRaiseClaim}
        activeOpacity={0.85}
      >
        <Text style={styles.claimText}>Raise claim</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 10,
    ...shadow,
  },
  hero: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 72,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 6,
  },
  badgeText: {
    color: colors.white,
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
  },
  plan: {
    color: colors.white,
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    marginTop: 2,
  },
  insurer: {
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
    fontSize: 13,
  },
  body: {
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  number: {
    color: colors.muted,
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 4,
  },
  premium: {
    color: colors.ink,
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
  },
  freq: {
    color: colors.muted,
    marginLeft: 4,
    marginBottom: 2,
    fontSize: 12,
  },
  until: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  claimButton: {
    marginHorizontal: 12,
    marginBottom: 12,
    marginTop: 8,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  claimText: {
    color: colors.white,
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
  },
});
