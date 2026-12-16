// Shared ESLint flat config for the whole monorepo.
// Each package runs `eslint .`, which finds this file at the repo root.
import { defineConfig, globalIgnores } from 'eslint/config';
import expoConfig from 'eslint-config-expo/flat.js';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

const reactNativeFiles = ['apps/mobile/**/*.{ts,tsx}', 'packages/ui/**/*.{ts,tsx}'];

export default defineConfig([
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/coverage/**',
    '**/.expo/**',
    '**/.turbo/**',
    'apps/mobile/android/**',
    'apps/mobile/ios/**',
    'apps/mobile/expo-env.d.ts',
  ]),

  // React Native app and shared UI: Expo's recommended rules (React, hooks, imports).
  ...expoConfig.map((config) => ({ ...config, files: config.files ?? reactNativeFiles })),

  // Every TypeScript file: typescript-eslint recommended rules.
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    extends: [tseslint.configs.recommended],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      eqeqeq: ['error', 'smart'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },

  // Tests may use Jest/Vitest globals.
  {
    files: ['**/*.test.{ts,tsx}', '**/test/**/*.{ts,tsx}'],
    rules: { 'no-console': 'off' },
  },

  // Prettier owns formatting, so turn off rules that would fight it. Keep last.
  prettier,
]);
