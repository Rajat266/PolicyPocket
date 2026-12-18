import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import Icon from './Icon';

export default function ScreenHeader({
  title,
  subtitle,
  onBack,
  right,
  icon,
  large = false,
  edge = true,
}) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.header,
        { paddingTop: edge ? insets.top + (large ? 6 : 4) : 10 },
        !edge && styles.sheetHeader,
        large && styles.headerLarge,
      ]}
    >
      <View style={styles.row}>
        {onBack ? (
          <TouchableOpacity
            onPress={onBack}
            style={styles.back}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="back" color={colors.white} size={20} />
          </TouchableOpacity>
        ) : null}
        {icon ? (
          <View style={[styles.iconWrap, large && styles.iconWrapLarge]}>
            <Icon
              name={icon}
              color={colors.white}
              size={large ? 20 : 18}
              strokeWidth={large ? 2 : 1.8}
              filled={large}
            />
          </View>
        ) : null}
        <View style={styles.titles}>
          <Text
            style={[styles.title, large && styles.titleLarge]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[styles.subtitle, large && styles.subtitleLarge]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
        {right ? <View style={styles.right}>{right}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.header,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  headerLarge: {
    paddingBottom: 12,
  },
  sheetHeader: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  row: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    marginRight: 10,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 9,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  iconWrapLarge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    marginRight: 10,
  },
  titles: {
    flex: 1,
  },
  title: {
    color: colors.white,
    fontSize: 17,
    fontFamily: 'Poppins-Bold',
  },
  titleLarge: {
    fontSize: 22,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    marginTop: 1,
  },
  subtitleLarge: {
    fontSize: 13,
    marginTop: 1,
  },
  right: {
    marginLeft: 8,
    alignItems: 'flex-end',
  },
});
