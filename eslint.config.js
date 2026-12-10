import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['public/', 'coverage/', 'node_modules/', '.lighthouseci/', '.lookbook/'] },
  js.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-implicit-globals': 'error',
      'no-console': 'warn',
      complexity: ['warn', 10],
      'max-depth': ['warn', 3],
      'max-params': ['warn', 4],
    },
  },
  { files: ['content/**/*.js', 'static/js/**/*.js'], languageOptions: { globals: globals.browser } },
  { files: ['**/*.test.js', 'tools/**', 'metrics/**', '*.config.js'], languageOptions: { globals: { ...globals.node, ...globals.browser } }, rules: { 'no-console': 'off' } },
];
