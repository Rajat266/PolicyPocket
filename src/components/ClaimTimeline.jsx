import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { buildTimeline } from '../services/claims';
import { colors } from '../theme/colors';

const DOT = {
  done: colors.success,
  current: colors.warning,
  pending: '#D1D5DB',
  rejected: colors.danger,
};

function halfLineColor(backgroundColor) {
  return { backgroundColor };
}

function dotColor(tone) {
  return { backgroundColor: DOT[tone] };
}

function lineColor(from, to) {
  if (!from || !to || to.tone === 'pending') {
    return colors.line;
  }
  if (to.tone === 'rejected') {
    return colors.danger;
  }
  return colors.success;
}

export default function ClaimTimeline({ status }) {
  const steps = buildTimeline(status);

  return (
    <View style={styles.wrap}>
      <View style={styles.dots}>
        {steps.map((step, index) => (
          <View key={step.key} style={styles.step}>
            <View style={styles.dotRow}>
              <View
                style={[
                  styles.halfLine,
                  halfLineColor(
                    index === 0
                      ? 'transparent'
                      : lineColor(steps[index - 1], step),
                  ),
                ]}
              />
              <View style={[styles.dot, dotColor(step.tone)]} />
              <View
                style={[
                  styles.halfLine,
                  halfLineColor(
                    index === steps.length - 1
                      ? 'transparent'
                      : lineColor(step, steps[index + 1]),
                  ),
                ]}
              />
            </View>
            <Text
              style={[
                styles.label,
                step.tone === 'pending' && styles.labelPending,
                step.tone === 'rejected' && styles.labelRejected,
              ]}
            >
              {step.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 14,
  },
  dots: {
    flexDirection: 'row',
  },
  step: {
    flex: 1,
    alignItems: 'center',
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  halfLine: {
    flex: 1,
    height: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  label: {
    marginTop: 8,
    textAlign: 'center',
    color: colors.ink,
    fontSize: 11,
    lineHeight: 14,
    fontFamily: 'Poppins-SemiBold',
    paddingHorizontal: 2,
  },
  labelPending: {
    color: colors.faint,
    fontFamily: 'Poppins-Medium',
  },
  labelRejected: {
    color: colors.danger,
  },
});
