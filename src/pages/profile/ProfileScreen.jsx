import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import { useApp } from '../../context/AppContext';
import { colors, shadow } from '../../theme/colors';

export default function ProfileScreen() {
  const { user, policies, claims, logout } = useApp();
  const initial = (user?.name || 'P').trim().charAt(0).toUpperCase();

  const onLogout = () => {
    Alert.alert('Log out', 'Log out of PolicyPocket?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Profile" icon="user" />
      <View style={styles.body}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.initial}>{initial}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{policies.length}</Text>
            <Text style={styles.statLabel}>Policies</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{claims.length}</Text>
            <Text style={styles.statLabel}>Claims</Text>
          </View>
        </View>
        <View style={styles.logout}>
          <PrimaryButton label="Log out" tone="danger" onPress={onLogout} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    padding: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 22,
    ...shadow,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: colors.header,
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
  },
  name: {
    color: colors.ink,
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    marginTop: 12,
  },
  email: {
    color: colors.muted,
    marginTop: 4,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    ...shadow,
  },
  statValue: {
    color: colors.ink,
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
  },
  statLabel: {
    color: colors.muted,
    marginTop: 2,
    fontSize: 13,
  },
  logout: {
    marginTop: 18,
  },
});
