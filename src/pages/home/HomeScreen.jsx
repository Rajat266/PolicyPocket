import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ClaimCard from '../../components/ClaimCard';
import ClaimForm from '../../components/ClaimForm';
import ClaimSheet from '../../components/ClaimSheet';
import PolicyCard from '../../components/PolicyCard';
import ScreenHeader from '../../components/ScreenHeader';
import { useApp } from '../../context/AppContext';
import { isOpenClaim } from '../../services/claims';
import { colors } from '../../theme/colors';
import { firstName } from '../../utils/format';

export default function HomeScreen({ navigation }) {
  const { user, policies, claims } = useApp();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [claimPolicy, setClaimPolicy] = useState(null);
  const activeCount = policies.filter(
    policy => policy.status === 'Active',
  ).length;
  const openCount = claims.filter(isOpenClaim).length;

  const openClaimForm = policy => {
    setClaimPolicy(policy);
    setPickerOpen(true);
  };

  const closeSheet = () => {
    setPickerOpen(false);
    setClaimPolicy(null);
  };

  const openPolicies = status => {
    navigation.navigate('Policies', {
      screen: 'PolicyList',
      params: { status },
    });
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader
        large
        icon="shield"
        title={`Hello, ${firstName(user?.name)}`}
        subtitle="Your policy wallet"
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.banner}
          activeOpacity={0.9}
          onPress={() => {
            setClaimPolicy(null);
            setPickerOpen(true);
          }}
        >
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>Raise a claim</Text>
            <Text style={styles.bannerBody}>Type, date, note, 1–3 files</Text>
          </View>
          <Text style={styles.bannerButtonText}>Start</Text>
        </TouchableOpacity>
        <View style={styles.tiles}>
          <TouchableOpacity
            style={[styles.tile, styles.tileGreen]}
            onPress={() => openPolicies('Active')}
          >
            <Text style={styles.tileCount}>{activeCount}</Text>
            <Text style={styles.tileLabel}>Active policies</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tile, styles.tileBlue]}
            onPress={() => navigation.navigate('Claims')}
          >
            <Text style={styles.tileCount}>{openCount}</Text>
            <Text style={styles.tileLabel}>Open claims</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Policies</Text>
          <TouchableOpacity onPress={() => openPolicies('All')}>
            <Text style={styles.link}>See all</Text>
          </TouchableOpacity>
        </View>
        {policies.slice(0, 3).map(policy => (
          <PolicyCard
            key={policy.id}
            policy={policy}
            onPress={() =>
              navigation.navigate('Policies', {
                screen: 'PolicyDetail',
                params: { policyId: policy.id },
              })
            }
            onRaiseClaim={() => openClaimForm(policy)}
          />
        ))}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Claims</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Claims')}>
            <Text style={styles.link}>See all</Text>
          </TouchableOpacity>
        </View>
        {claims.slice(0, 2).map(claim => (
          <ClaimCard key={claim.id} claim={claim} compact />
        ))}
      </ScrollView>
      <ClaimSheet
        visible={pickerOpen}
        title={claimPolicy ? 'Raise claim' : 'Which policy is this claim for?'}
        onClose={closeSheet}
      >
        {claimPolicy ? (
          <ClaimForm
            policy={claimPolicy}
            onDone={closeSheet}
            onViewClaims={() => {
              closeSheet();
              navigation.navigate('Claims');
            }}
          />
        ) : (
          policies.map(policy => (
            <TouchableOpacity
              key={policy.id}
              style={styles.sheetRow}
              onPress={() => setClaimPolicy(policy)}
            >
              <View>
                <Text style={styles.sheetPlan}>{policy.planName}</Text>
                <Text style={styles.sheetMeta}>
                  {policy.policyNumber} · {policy.type}
                </Text>
              </View>
              <Text style={styles.sheetGo}>Claim</Text>
            </TouchableOpacity>
          ))
        )}
      </ClaimSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  banner: {
    backgroundColor: '#F97316',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    color: colors.white,
    fontSize: 15,
    fontFamily: 'Poppins-Bold',
  },
  bannerBody: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
  },
  bannerButtonText: {
    color: '#C2410C',
    backgroundColor: colors.white,
    overflow: 'hidden',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontFamily: 'Poppins-Bold',
    fontSize: 13,
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  sheetPlan: {
    color: colors.ink,
    fontFamily: 'Poppins-Bold',
  },
  sheetMeta: {
    color: colors.muted,
    marginTop: 2,
    fontSize: 12,
  },
  sheetGo: {
    color: colors.green,
    fontFamily: 'Poppins-Bold',
  },
  content: {
    padding: 16,
    paddingBottom: 16,
  },
  tiles: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  tile: {
    flex: 1,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 72,
    justifyContent: 'space-between',
  },
  tileGreen: {
    backgroundColor: '#14804A',
  },
  tileBlue: {
    backgroundColor: colors.blue,
  },
  tileCount: {
    color: colors.white,
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
  },
  tileLabel: {
    color: colors.white,
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
  },
  link: {
    color: colors.green,
    fontFamily: 'Poppins-Bold',
  },
});
