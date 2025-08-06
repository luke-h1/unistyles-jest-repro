import pick from 'lodash/pick';
import { TextStyle } from 'react-native';

export type ThemeColor = keyof typeof colors;
export type FontSize = keyof typeof lightTheme.font.fontSize;
export type FontWeight = keyof typeof lightTheme.font.fontWeight;
export type TextAlign = TextStyle['textAlign'];
export type Spacing = keyof typeof lightTheme.spacing;


export const colors = {
  // Base colors
  primary: '#FF6B6B',
  secondary: '#4ECDC4',
  accent: '#45B7D1',
  
  // Grayscale
  gray900: '#212121',
  gray800: '#424242',
  gray700: '#616161',
  gray600: '#757575',
  gray500: '#9E9E9E',
  gray400: '#BDBDBD',
  gray300: '#E0E0E0',
  gray200: '#EEEEEE',
  gray100: '#F5F5F5',
  
  // Semantic colors
  success: '#2ECC71',
  warning: '#F1C40F',
  error: '#E74C3C',
  info: '#3498DB',
  
  // Additional colors
  background: '#FFFFFF',
  surface: '#FAFAFA',
  border: '#E0E0E0',
  text: '#212121',
  textSecondary: '#757575',
} as const;

export type Colors = typeof colors;

const groupedColors = {
  primary: pick(colors, ['primary', 'secondary', 'accent']),
  neutral: pick(colors, [
    'gray900',
    'gray800',
    'gray700',
    'gray600',
    'gray500',
    'gray400',
    'gray300',
    'gray200',
    'gray100'
  ]),
  semantic: pick(colors, ['success', 'warning', 'error', 'info']),
  ui: pick(colors, ['background', 'surface', 'border', 'text', 'textSecondary']),
};

export const lightTheme = {
  colors,
  groupedColors,
  spacing: {
    xs: 2,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,

  },
  radii: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
  },
  font: {
    fontFamily: 'Montserrat',
    fontWeight: {
      bold: 700,
      semiBold: 600,
      regular: 400,
    },
    fontSize: {
      xxxs: 10,
      xxs: 12,
      xs: 14,
      sm: 16,
      md: 18,
      lg: 20,
    },
  },
} as const;
