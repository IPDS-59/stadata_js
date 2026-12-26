module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.test.json',
    },
  },
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.spec.ts',
    '!src/**/*.test.ts',
    '!src/**/__tests__/**',
    '!src/**/index.ts',
    '!src/**/*_model.ts',
    '!src/**/models/**',
    '!src/core/base_entity.ts',
    '!src/core/injector.ts',
    '!src/core/network/http_client.ts',
  ],
  coverageThreshold: {
    // Set just under the measured coverage. Raise them when coverage rises, never lower them.
    global: {
      branches: 39,
      functions: 36,
      lines: 40,
      statements: 40,
    },
  },
  coverageReporters: ['text', 'lcov', 'json', 'json-summary', 'html'],
  coverageDirectory: 'coverage',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  verbose: true,
};
