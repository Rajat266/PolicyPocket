import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ClaimCard from '../../components/ClaimCard';
import ScreenHeader from '../../components/ScreenHeader';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';

export default function ClaimsListScreen() {
  const { claims } = useApp();

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Claims" icon="clipboard" />
      <FlatList
        data={claims}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ClaimCard claim={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No claims yet. Open a policy and raise one.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: 16,
    paddingBottom: 16,
  },
  empty: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 40,
  },
});
