import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  {
    files: ['**/*.tsx'],
    languageOptions: {
      sourceType: 'module',
    },
    rules: {
      'no-console': 'off',
    },
  },
  eslintConfigPrettier,
];
