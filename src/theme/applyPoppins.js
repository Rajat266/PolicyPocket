import React from 'react';
import { StyleSheet } from 'react-native';
import { fontForWeight } from './fonts';

function withPoppins(style) {
  const flat = StyleSheet.flatten(style) || {};
  const named =
    typeof flat.fontFamily === 'string' && flat.fontFamily.startsWith('Poppins')
      ? flat.fontFamily
      : fontForWeight(flat.fontWeight);
  // Android skips a custom font file when a numeric fontWeight is also set.
  return [style, { fontFamily: named, fontWeight: 'normal' }];
}

function wrap(Original) {
  const Wrapped = React.forwardRef((props, ref) =>
    React.createElement(Original, {
      ...props,
      ref,
      style: withPoppins(props.style),
    }),
  );
  Wrapped.displayName = Original.displayName || 'Text';
  Wrapped.__poppinsPatched = true;
  return Wrapped;
}

function patch(mod) {
  if (!mod?.default || mod.default.__poppinsPatched) {
    return;
  }
  mod.default = wrap(mod.default);
}

// Metro only allows require() with a literal path.
// react-native's Text export is a getter, so replace the module it returns.
patch(require('react-native/Libraries/Text/Text'));
patch(require('react-native/Libraries/Components/TextInput/TextInput'));
