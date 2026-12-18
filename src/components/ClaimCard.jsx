import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, shadow } from '../theme/colors';
import { formatDate } from '../utils/format';
import ClaimTimeline from './ClaimTimeline';
import StatusChip from './StatusChip';

export default function ClaimCard({ claim, compact = false }) {
  const documentCount = claim.documents?.length || 0;
  const documentLabel =
    documentCount === 1 ? '1 document' : `${documentCount} documents`;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.identity}>
          <Text style={styles.id}>{claim.id}</Text>
          <Text style={styles.meta}>
            {claim.policyNumber} · {claim.claimType}
          </Text>
        </View>
        <StatusChip status={claim.status} />
      </View>
      <Text style={styles.description} numberOfLines={compact ? 2 : 3}>
        {claim.description}
      </Text>
      <Text style={styles.date}>
        Incident {formatDate(claim.incidentDate)} · {documentLabel}
      </Text>
      {compact ? null : <ClaimTimeline status={claim.status} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    ...shadow,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  identity: {
    flex: 1,
  },
  id: {
    color: colors.ink,
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  description: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  date: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 8,
  },
});
