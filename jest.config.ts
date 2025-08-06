import type { Config } from 'jest';

const jestConfig: Config = {
  preset: 'jest-expo',
  globalSetup: './jest-setup/globalSetup.ts',
  setupFiles: [
    'react-native-unistyles/mocks',
    './node_modules/react-native-gesture-handler/jestSetup.js',
    './src/utils/unistyles.ts'
  ],
  setupFilesAfterEnv: ['./jest-setup/setupAfterEnv.ts'],
  transform: {
    '^.+\\.(t|j)sx?$': 'babel-jest',
  },
  testMatch: [
    '<rootDir>/**/*.(test).{js,jsx,ts,tsx}',
    '<rootDir>/test/**/*.(test).{js,jsx,ts,tsx}',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg)',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!**/coverage/**',
    '!**/node_modules/**',
    '!**/babel.config.js',
    '!**/jest.setup.js',
    '!**/docs/**',
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  coverageReporters: ['json-summary', ['text', { file: 'coverage.txt' }]],
  reporters: [
    'default',
    ['github-actions', { silent: false }],
    'summary',
    [
      'jest-junit',
      {
        outputDirectory: 'coverage',
        outputName: 'jest-junit.xml',
        ancestorSeparator: ' › ',
        uniqueOutputName: 'false',
        suiteNameTemplate: '{filepath}',
        classNameTemplate: '{classname}',
        titleTemplate: '{title}',
      },
    ],
  ],
  coverageDirectory: '<rootDir>/coverage/',
  moduleNameMapper: {
    '~/(.*)$': '<rootDir>/src/$1',
    '^__mocks__/(.*)$': '<rootDir>/__mocks__/$1',
  },
  verbose: true,
  resetMocks: true,
  testEnvironment: 'jsdom',
};

export default jestConfig;
