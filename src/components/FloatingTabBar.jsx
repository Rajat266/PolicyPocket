import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import Icon from './Icon';

const ICONS = {
  Home: 'home',
  Policies: 'shield',
  Claims: 'clipboard',
  Profile: 'user',
};

const ACTIVE = '#10B981';
const INACTIVE = '#9CA3AF';

export default function FloatingTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  const bottomPad =
    Platform.OS === 'android' ? Math.max(insets.bottom, 8) : insets.bottom;

  return (
    <View style={[styles.bar, { paddingBottom: bottomPad }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const color = focused ? ACTIVE : INACTIVE;
        return (
          <TouchableOpacity
            key={route.key}
            style={styles.item}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityState={{ selected: focused }}
          >
            <Icon
              name={ICONS[route.name]}
              size={focused ? 21 : 19}
              color={color}
              strokeWidth={focused ? 2 : 1.7}
              filled={focused}
            />
            <Text style={[styles.label, { color }]}>{route.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  label: {
    marginTop: 2,
    fontSize: 11,
    fontFamily: fonts.medium,
    color: INACTIVE,
  },
});
