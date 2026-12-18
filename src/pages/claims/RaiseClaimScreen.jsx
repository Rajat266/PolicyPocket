import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AttachmentPicker from '../../components/AttachmentPicker';
import Icon from '../../components/Icon';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import { useApp } from '../../context/AppContext';
import { CLAIM_TYPES } from '../../data/mockData';
import { colors, shadow } from '../../theme/colors';
import { formatDate, toIsoDate } from '../../utils/format';

const EMPTY_ERRORS = {
  claimType: '',
  incidentDate: '',
  description: '',
  documents: '',
};

export default function RaiseClaimScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { policies, raiseClaim } = useApp();
  const policy = policies.find(item => item.id === route.params?.policyId);
  const [claimType, setClaimType] = useState('');
  const [incidentDate, setIncidentDate] = useState(null);
  const [showDate, setShowDate] = useState(false);
  const [description, setDescription] = useState('');
  const [documents, setDocuments] = useState([]);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = { ...EMPTY_ERRORS };
    if (!claimType) {
      next.claimType = 'Choose a claim type.';
    }
    if (!incidentDate) {
      next.incidentDate = 'Choose the incident date.';
    }
    if (!description.trim()) {
      next.description = 'Describe what happened.';
    }
    if (documents.length < 1 || documents.length > 3) {
      next.documents = 'Attach 1 to 3 photos or documents.';
    }
    setErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const onSubmit = async () => {
    if (!policy || !validate()) {
      return;
    }
    setLoading(true);
    const claim = await raiseClaim({
      policyId: policy.id,
      policyNumber: policy.policyNumber,
      claimType,
      incidentDate: toIsoDate(incidentDate),
      description,
      documents,
    });
    setLoading(false);
    Alert.alert(
      'Claim submitted',
      `${claim.id} is now on the Submitted step.`,
      [
        {
          text: 'View claims',
          onPress: () => {
            navigation.navigate('PolicyList');
            navigation.getParent()?.navigate('Claims');
          },
        },
      ],
    );
  };

  if (!policy) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Raise claim" onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>
          Open a policy before raising a claim.
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader
        title="Raise claim"
        subtitle={policy.policyNumber}
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.policyStrip, { backgroundColor: colors.orange }]}>
          <Text style={styles.plan}>{policy.planName}</Text>
          <Text style={styles.insurer}>
            {policy.policyNumber} · {policy.type} · {policy.insurer}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.step}>1 · Claim type</Text>
          <View style={styles.types}>
            {CLAIM_TYPES.map(type => {
              const selected = type === claimType;
              return (
                <TouchableOpacity
                  key={type}
                  onPress={() => setClaimType(type)}
                  style={[styles.typeChip, selected && styles.typeChipOn]}
                >
                  <Text
                    style={[styles.typeText, selected && styles.typeTextOn]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <FieldError message={errors.claimType} />
        </View>

        <View style={styles.section}>
          <Text style={styles.step}>2 · Incident date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDate(true)}
          >
            <Icon name="calendar" size={18} color={colors.header} />
            <Text
              style={[styles.dateText, !incidentDate && styles.placeholder]}
            >
              {incidentDate ? formatDate(incidentDate) : 'Select date'}
            </Text>
          </TouchableOpacity>
          {showDate ? (
            <DateTimePicker
              value={incidentDate || new Date()}
              mode="date"
              maximumDate={new Date()}
              onChange={(event, selected) => {
                setShowDate(false);
                if (!selected || event?.type === 'dismissed') {
                  return;
                }
                setIncidentDate(selected);
              }}
            />
          ) : null}
          <FieldError message={errors.incidentDate} />
        </View>

        <View style={styles.section}>
          <Text style={styles.step}>3 · Description</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="What happened, and where?"
            placeholderTextColor={colors.faint}
            multiline
            textAlignVertical="top"
            style={styles.description}
          />
          <FieldError message={errors.description} />
        </View>

        <View style={styles.section}>
          <Text style={styles.step}>4 · Documents</Text>
          <Text style={styles.sectionHelp}>
            Add 1 to 3 photos or files. Bills, photos, and reports all count.
          </Text>
          <AttachmentPicker documents={documents} onChange={setDocuments} />
          <FieldError message={errors.documents} />
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <PrimaryButton
          label="Submit claim"
          onPress={onSubmit}
          loading={loading}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

function FieldError({ message }) {
  if (!message) {
    return null;
  }
  return <Text style={styles.error}>{message}</Text>;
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
  policyStrip: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  plan: {
    color: colors.white,
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
  },
  insurer: {
    color: 'rgba(255,255,255,0.92)',
    marginTop: 4,
  },
  section: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    ...shadow,
  },
  step: {
    color: colors.ink,
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    marginBottom: 10,
  },
  sectionHelp: {
    color: colors.muted,
    fontSize: 13,
    marginTop: -4,
    marginBottom: 10,
  },
  label: {
    color: colors.muted,
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginTop: 16,
    marginBottom: 8,
  },
  types: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeChip: {
    backgroundColor: colors.card,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.line,
  },
  typeChipOn: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  typeText: {
    color: colors.ink,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 13,
  },
  typeTextOn: {
    color: colors.white,
  },
  dateButton: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateText: {
    color: colors.ink,
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
  },
  placeholder: {
    color: colors.faint,
    fontFamily: 'Poppins-Medium',
  },
  description: {
    minHeight: 110,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.ink,
    fontSize: 15,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    marginTop: 6,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: colors.background,
  },
  missing: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 40,
  },
});
