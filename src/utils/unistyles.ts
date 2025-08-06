import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { lightTheme } from '~/constants';

export interface AppThemes {
  light: typeof lightTheme;
}

export function getAppTheme() {
  return UnistylesRuntime.getTheme();
}

// override library types
declare module 'react-native-unistyles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  settings: {
    adaptiveThemes: false,
  },
  themes: {
    light: lightTheme,
  },
});
