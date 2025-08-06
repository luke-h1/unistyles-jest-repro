/**
 * @see https://jestjs.io/docs/configuration#globalsetup-string
 */
export default function globalSetup() {
    /**
     * Ensure that on every machine, no matter the timezone we're testing against UTC
     * @see https://stackoverflow.com/a/56482581
     */
    process.env.TZ = 'UTC';
  }
  