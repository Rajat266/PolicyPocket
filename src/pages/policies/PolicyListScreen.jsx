import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ClaimForm from '../../components/ClaimForm';
import ClaimSheet from '../../components/ClaimSheet';
import FilterChips from '../../components/FilterChips';
import PolicyCard from '../../components/PolicyCard';
import ScreenHeader from '../../components/ScreenHeader';
import SearchBar from '../../components/SearchBar';
import { useApp } from '../../context/AppContext';
import { filterPolicies, POLICY_FILTERS } from '../../services/policies';
import { colors } from '../../theme/colors';

export default function PolicyListScreen({ navigation, route }) {
  const { policies } = useApp();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [claimPolicy, setClaimPolicy] = useState(null);

  useEffect(() => {
    if (route.params?.status) {
      setStatus(route.params.status);
      navigation.setParams({ status: undefined });
    }
  }, [navigation, route.params?.status]);

  const results = useMemo(
    () => filterPolicies(policies, query, status),
    [policies, query, status],
  );

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Policies" icon="shield" />
      <View style={styles.tools}>
        <SearchBar value={query} onChangeText={setQuery} />
        <View style={styles.filters}>
          <FilterChips
            options={POLICY_FILTERS}
            value={status}
            onChange={setStatus}
          />
        </View>
        <Text style={styles.count}>
          Showing {results.length} of {policies.length}
        </Text>
      </View>
      <FlatList
        data={results}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <PolicyCard
            policy={item}
            onPress={() =>
              navigation.navigate('PolicyDetail', { policyId: item.id })
            }
            onRaiseClaim={() => setClaimPolicy(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No policies match this search and filter.
          </Text>
        }
      />
      <ClaimSheet
        visible={Boolean(claimPolicy)}
        title="Raise claim"
        onClose={() => setClaimPolicy(null)}
      >
        {claimPolicy ? (
          <ClaimForm
            policy={claimPolicy}
            onDone={() => setClaimPolicy(null)}
            onViewClaims={() => {
              setClaimPolicy(null);
              navigation.getParent()?.navigate('Claims');
            }}
          />
        ) : null}
      </ClaimSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tools: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  filters: {
    marginTop: 12,
  },
  count: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 10,
    marginBottom: 4,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  empty: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
});
