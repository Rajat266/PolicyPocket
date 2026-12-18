import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

export default function Icon({
  name,
  size = 22,
  color = '#1C2430',
  strokeWidth = 1.8,
  filled = false,
}) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'home':
      return (
        <Svg {...props}>
          <Path
            d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z"
            fill={filled ? color : 'none'}
          />
        </Svg>
      );
    case 'shield':
      return (
        <Svg {...props}>
          <Path
            d="M12 3 19.5 6v6.2c0 4.2-3 7.2-7.5 8.8C7.5 19.4 4.5 16.4 4.5 12.2V6L12 3z"
            fill={filled ? color : 'none'}
          />
        </Svg>
      );
    case 'clipboard':
      return (
        <Svg {...props}>
          <Path d="M9 4h6" />
          <Path
            d="M8 6h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
            fill={filled ? color : 'none'}
          />
          <Path d="M9 12h6M9 16h4" stroke={filled ? '#FFFFFF' : color} />
        </Svg>
      );
    case 'user':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="8" r="3.2" fill={filled ? color : 'none'} />
          <Path
            d="M6 20c1.3-3 3.8-4.5 6-4.5s4.7 1.5 6 4.5"
            fill={filled ? color : 'none'}
          />
        </Svg>
      );
    case 'search':
      return (
        <Svg {...props}>
          <Circle cx="11" cy="11" r="6" />
          <Path d="m20 20-3.5-3.5" />
        </Svg>
      );
    case 'back':
      return (
        <Svg {...props}>
          <Path d="M15 5 8 12l7 7" />
        </Svg>
      );
    case 'calendar':
      return (
        <Svg {...props}>
          <Path d="M7 4v2M17 4v2M5 9h14" />
          <Path d="M6 5h12a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
        </Svg>
      );
    case 'image':
      return (
        <Svg {...props}>
          <Path d="M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
          <Circle cx="9" cy="10" r="1.4" />
          <Path d="m5 16 4.2-3.2a1 1 0 0 1 1.3.1L14 16l1.6-1.4a1 1 0 0 1 1.3 0L20 17" />
        </Svg>
      );
    case 'file':
      return (
        <Svg {...props}>
          <Path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
          <Path d="M14 3v5h5" />
        </Svg>
      );
    case 'close':
      return (
        <Svg {...props}>
          <Path d="M7 7l10 10M17 7 7 17" />
        </Svg>
      );
    case 'eye':
      return (
        <Svg {...props}>
          <Path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" />
          <Circle cx="12" cy="12" r="2.4" />
        </Svg>
      );
    case 'eyeOff':
      return (
        <Svg {...props}>
          <Path d="M4 5 20 19" />
          <Path d="M9.5 6.7A9.7 9.7 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a16 16 0 0 1-3.2 3.6" />
          <Path d="M6.2 8.2C3.8 10 2.5 12 2.5 12S6 17.5 12 17.5c1.1 0 2.1-.2 3-.6" />
        </Svg>
      );
    case 'logout':
      return (
        <Svg {...props}>
          <Path d="M10 7V5a1 1 0 0 1 1-1h8v16h-8a1 1 0 0 1-1-1v-2" />
          <Path d="M4 12h10" />
          <Path d="m11 8 4 4-4 4" />
        </Svg>
      );
    default:
      return null;
  }
}
