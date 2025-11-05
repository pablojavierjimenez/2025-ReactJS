import type { Config } from 'jest';

const config: Config = {
  // Use the ESM preset for ts-jest since this project uses "type": "module"
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'jsdom',
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.jest.json',
      // run the tests using ts-jest with CommonJS compilation to avoid
      // verbatimModuleSyntax/ESM issues during Jest execution
      useESM: false,
    },
  },
  testMatch: ['<rootDir>/__tests__/**/?(*.)+(spec|test).[jt]s?(x)'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { useESM: true }],
  },
  // Treat TypeScript files as ESM
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  moduleNameMapper: {
    // map CSS modules to identity-obj-proxy (already installed)
    '^.+\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // When using ESM, sometimes imports end with .js - map them to TS files
    "^(.+)\\.js$": '$1',
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};

export default config;
