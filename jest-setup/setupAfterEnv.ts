import 'cross-fetch/polyfill';

// NOTICE: for every `node_modules` library that is lacking mocks, please add a proper mock file in the `__mocks__` directory
// @see https://jestjs.io/docs/manual-mocks#mocking-node-modules for more information

jest.setTimeout(10000);

/**
 * When you're mocking some library from node_modules directory, then provide a proper mock as the relevant file inside __mocks__ directory
 * @see https://jestjs.io/docs/manual-mocks#mocking-node-modules
 */

jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-assignment
  const { EventEmitter } = require('events');
  return {
    __esModule: true,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    default: EventEmitter,
  };
});

