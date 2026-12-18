import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from '../../components/Icon';
import PrimaryButton from '../../components/PrimaryButton';
import { useApp } from '../../context/AppContext';
import { DEMO_USER } from '../../data/mockData';
import { colors, shadow } from '../../theme/colors';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!email.trim() || !password) {
      setError('Enter the email and password.');
      return;
    }
    setLoading(true);
    setError('');
    const result = await login(email, password);
    if (!result.ok) {
      setLoading(false);
      setError(result.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
        <View style={[styles.hero, { paddingTop: insets.top + 28 }]}>
          <View style={styles.mark}>
            <Icon
              name="shield"
              size={28}
              color={colors.white}
              strokeWidth={2}
            />
          </View>
          <Text style={styles.brand}>PolicyPocket</Text>
          <Text style={styles.tagline}>
            Your policies and claims, in one pocket.
          </Text>
        </View>
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
          <Text style={styles.heading}>Sign in</Text>
          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            placeholder="Email"
            placeholderTextColor={colors.faint}
            style={styles.input}
          />
          <Text style={styles.fieldLabel}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholder="Password"
              placeholderTextColor={colors.faint}
              style={styles.passwordInput}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(current => !current)}
              accessibilityLabel={
                showPassword ? 'Hide password' : 'Show password'
              }
            >
              <Icon
                name={showPassword ? 'eyeOff' : 'eye'}
                size={18}
                color={colors.muted}
              />
            </TouchableOpacity>
          </View>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.submit}>
            <PrimaryButton
              label="Sign in"
              onPress={onSubmit}
              loading={loading}
            />
          </View>
          <View style={styles.credentials}>
            <Text style={styles.credentialsTitle}>Credentials</Text>
            <View style={styles.credentialRow}>
              <Text style={styles.credentialLabel} numberOfLines={1}>
                Email
              </Text>
              <Text style={styles.credentialValue} numberOfLines={1}>
                {DEMO_USER.email}
              </Text>
            </View>
            <View style={styles.credentialRow}>
              <Text style={styles.credentialLabel} numberOfLines={1}>
                Password
              </Text>
              <Text style={styles.credentialValue} numberOfLines={1}>
                {DEMO_USER.password}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.header,
  },
  scroll: {
    flexGrow: 1,
  },
  hero: {
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  mark: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    color: colors.white,
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    marginTop: 18,
  },
  tagline: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 15,
    marginTop: 6,
  },
  sheet: {
    flexGrow: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  heading: {
    color: colors.ink,
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    marginBottom: 16,
  },
  fieldLabel: {
    color: colors.muted,
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 0,
    color: colors.ink,
    fontSize: 15,
    lineHeight: 20,
    fontFamily: 'Poppins-Regular',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  passwordRow: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    height: 52,
    margin: 0,
    paddingVertical: 0,
    color: colors.ink,
    fontSize: 15,
    lineHeight: 20,
    fontFamily: 'Poppins-Regular',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  error: {
    color: colors.danger,
    marginTop: 12,
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
  },
  submit: {
    marginTop: 18,
  },
  credentials: {
    marginTop: 22,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    ...shadow,
  },
  credentialsTitle: {
    color: colors.ink,
    fontFamily: 'Poppins-Bold',
    marginBottom: 10,
  },
  credentialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    minHeight: 22,
  },
  credentialLabel: {
    width: 96,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    fontFamily: 'Poppins-SemiBold',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  credentialValue: {
    flex: 1,
    color: colors.ink,
    fontSize: 13,
    lineHeight: 18,
    fontFamily: 'Poppins-Medium',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
