import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AttachmentPicker from './AttachmentPicker';
import Icon from './Icon';
import PrimaryButton from './PrimaryButton';
import { useApp } from '../context/AppContext';
import { CLAIM_TYPES } from '../data/mockData';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { formatDate, toIsoDate } from '../utils/format';

const EMPTY_ERRORS = {
  claimType: '',
  incidentDate: '',
  description: '',
  documents: '',
};

export default function ClaimForm({ policy, onDone, onViewClaims }) {
  const { raiseClaim } = useApp();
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
        { text: 'Stay here', onPress: onDone },
        { text: 'View claims', onPress: onViewClaims || onDone },
      ],
    );
  };

  return (
    <View>
      <Text style={styles.policy}>
        {policy.policyNumber} · {policy.planName}
      </Text>
      <Text style={styles.step}>Claim type</Text>
      <View style={styles.types}>
        {CLAIM_TYPES.map(type => {
          const selected = type === claimType;
          return (
            <TouchableOpacity
              key={type}
              onPress={() => setClaimType(type)}
              style={[styles.chip, selected && styles.chipOn]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextOn]}>
                {type}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <FieldError message={errors.claimType} />

      <Text style={styles.step}>Incident date</Text>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDate(true)}
      >
        <Icon name="calendar" size={18} color={colors.green} />
        <Text style={[styles.dateText, !incidentDate && styles.placeholder]}>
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

      <Text style={styles.step}>Description</Text>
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

      <Text style={styles.step}>Documents</Text>
      <AttachmentPicker documents={documents} onChange={setDocuments} />
      <FieldError message={errors.documents} />
      <View style={styles.submit}>
        <PrimaryButton
          label="Submit claim"
          onPress={onSubmit}
          loading={loading}
        />
      </View>
    </View>
  );
}

function FieldError({ message }) {
  if (!message) {
    return null;
  }
  return <Text style={styles.error}>{message}</Text>;
}

const styles = StyleSheet.create({
  policy: {
    color: colors.muted,
    fontFamily: fonts.medium,
    marginBottom: 8,
  },
  step: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 14,
    marginTop: 12,
    marginBottom: 8,
  },
  types: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: colors.chip,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  chipOn: {
    backgroundColor: colors.green,
  },
  chipText: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  chipTextOn: {
    color: colors.white,
    fontFamily: fonts.semiBold,
  },
  dateButton: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateText: {
    color: colors.ink,
    fontFamily: fonts.semiBold,
    fontSize: 14,
  },
  placeholder: {
    color: colors.faint,
    fontFamily: fonts.regular,
  },
  description: {
    minHeight: 88,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  error: {
    color: colors.danger,
    fontFamily: fonts.medium,
    fontSize: 12,
    marginTop: 6,
  },
  submit: {
    marginTop: 16,
  },
});
