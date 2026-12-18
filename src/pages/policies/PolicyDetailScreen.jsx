import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ClaimForm from '../../components/ClaimForm';
import ClaimSheet from '../../components/ClaimSheet';
import InfoRow from '../../components/InfoRow';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import StatusChip from '../../components/StatusChip';
import { useApp } from '../../context/AppContext';
import { colors, shadow, typeColors } from '../../theme/colors';
import { formatDate, formatMoney } from '../../utils/format';

export default function PolicyDetailScreen({ navigation, route }) {
  const { policies } = useApp();
  const policy = policies.find(item => item.id === route.params?.policyId);
  const [formOpen, setFormOpen] = useState(Boolean(route.params?.openForm));

  if (!policy) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Policy" onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>
          This policy is not in the current session.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={policy.policyNumber}
        subtitle={policy.planName}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[
            styles.summary,
            { backgroundColor: typeColors[policy.type] || colors.header },
          ]}
        >
          <View style={styles.summaryTop}>
            <Text style={styles.type}>{policy.type}</Text>
            <StatusChip status={policy.status} />
          </View>
          <Text style={styles.plan}>{policy.planName}</Text>
          <Text style={styles.insurer}>{policy.insurer}</Text>
          <Text style={styles.coverAmount}>
            {formatMoney(policy.sumInsured)} cover
          </Text>
        </View>
        <View style={styles.card}>
          <InfoRow label="Policy holder" value={policy.holderName} />
          <InfoRow label="Cover" value={policy.coverDetails} />
          <InfoRow label="Sum insured" value={formatMoney(policy.sumInsured)} />
          <InfoRow
            label="Premium"
            value={`${formatMoney(policy.premium)} / ${
              policy.premiumFrequency
            }`}
          />
          <InfoRow label="Start date" value={formatDate(policy.startDate)} />
          <InfoRow label="End date" value={formatDate(policy.endDate)} />
          <InfoRow label="Nominee" value={policy.nominee} last />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <PrimaryButton label="Raise claim" onPress={() => setFormOpen(true)} />
      </View>
      <ClaimSheet
        visible={formOpen}
        title="Raise claim"
        onClose={() => setFormOpen(false)}
      >
        <ClaimForm
          policy={policy}
          onDone={() => setFormOpen(false)}
          onViewClaims={() => {
            setFormOpen(false);
            navigation.getParent()?.navigate('Claims');
          }}
        />
      </ClaimSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  summary: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    minHeight: 150,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  type: {
    color: colors.white,
    fontFamily: 'Poppins-Bold',
    fontSize: 13,
  },
  plan: {
    color: colors.white,
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    marginTop: 14,
  },
  insurer: {
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
    fontSize: 13,
  },
  coverAmount: {
    color: colors.white,
    fontFamily: 'Poppins-Bold',
    marginTop: 16,
    fontSize: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingHorizontal: 14,
    ...shadow,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: colors.background,
  },
  missing: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 40,
  },
});
