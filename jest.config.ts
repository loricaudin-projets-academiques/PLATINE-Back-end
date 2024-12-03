import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    transform: {
        '^.+\\.ts$': 'ts-jest',
    },
    extensionsToTreatAsEsm: ['.ts'],
    moduleNameMapper: {
        "^@/routes/(.*)$": "<rootDir>/src/api/routes/$1",
        "^@/middlewares/(.*)$": "<rootDir>/src/api/middlewares/$1",
        "^@/services/(.*)$": "<rootDir>/src/api/services/$1",
        "^@/utils/(.*)$": "<rootDir>/src/utils/$1",
        "^@/configs/(.*)$": "<rootDir>/src/configs/$1",
        "^@/libs/(.*)$": "<rootDir>/src/libs/$1",
        "^@/controllers/(.*)$": "<rootDir>/src/api/controllers/$1",
        "^@/(.*)$": "<rootDir>/src/$1",

    },
    testMatch: [
        "**/__tests__/**/*.test.ts"
    ],
    testPathIgnorePatterns: [
        "/node_modules/",
        "/dist/",
        "/__tests__/helpers/"
    ],
    globals: {
        'ts-jest': {
            useESM: true,
        },
    },
    moduleDirectories: ['node_modules', 'src'],
    setupFilesAfterEnv: ['<rootDir>/__tests__/setup.ts'],
    collectCoverage: true,
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/types/**',
        '!src/**/index.ts',
        '!src/database/**',
        '!src/config/**'
    ],
    // coverageThreshold: {
    //     global: {
    //         branches: 80,
    //         functions: 80,
    //         lines: 80,
    //         statements: 80
    //     }
    // },
    verbose: true,
    clearMocks: true,
    restoreMocks: true,
    testTimeout: 10000,
    moduleFileExtensions: ['ts', 'js', 'json', 'node']
};

export default config;
