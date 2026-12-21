import js from '@eslint/js';
import angular from 'angular-eslint';
import { defineConfig } from 'eslint/config';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import ts from 'typescript-eslint';

export default defineConfig(
  {
    files: ['src/**/*.ts'],
    extends: [
      js.configs.recommended,
      ts.configs.recommendedTypeChecked,
      angular.configs.tsRecommended,
    ],
    languageOptions: {
      parserOptions: { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname },
    },
    processor: angular.processInlineTemplates,
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'warn',
      'prefer-const': 'error',
      'no-duplicate-imports': 'error',
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'gav', style: 'kebab-case' },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'gav', style: 'camelCase' },
      ],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^@angular/'],
            ['^@?\\w'],
            ['^@lib/'],
            ['^@(?:app|environments)/'],
            ['^\\.'],
            ['^\\u0000'],
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
  },
);
