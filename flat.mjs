import tseslint from 'typescript-eslint';
import eslintPluginImport from 'eslint-plugin-import';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';

/** @type {import('eslint').Linter.Config[]} */
export default [
  // 1. typescript-eslint recommended
  ...tseslint.configs.recommended,

  // 2. prettier (disables formatting rules)
  eslintConfigPrettier,

  // 3. Custom rules (from index.js)
  {
    plugins: {
      prettier: eslintPluginPrettier,
      import: eslintPluginImport,
    },
    settings: {
      'import/resolver': { typescript: true },
    },
    rules: {
      'prettier/prettier': 'error',
      // eslint:recommended overrides (off)
      'no-cond-assign': 'off',
      'no-control-regex': 'off',
      'no-debugger': 'off',
      'no-empty': 'off',
      'no-ex-assign': 'off',
      'no-extra-boolean-cast': 'off',
      'no-extra-semi': 'off',
      'no-fallthrough': 'off',
      'no-irregular-whitespace': 'off',
      'no-loss-of-precision': 'off',
      'no-misleading-character-class': 'off',
      'no-mixed-spaces-and-tabs': 'off',
      'no-octal': 'off',
      'no-regex-spaces': 'off',
      'no-setter-return': 'off',
      'no-sparse-arrays': 'off',
      'no-undef': 'off',
      'no-unreachable': 'off',
      'no-unsafe-finally': 'off',
      'no-useless-backreference': 'off',
      'no-useless-catch': 'off',
      'valid-typeof': 'off',
      'no-case-declarations': 'off',
      'no-unused-vars': 'off',
      // typescript-eslint
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none', argsIgnorePattern: '_|req|res|next' }],
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/no-unnecessary-type-constraint': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      // import
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal'],
          pathGroups: [
            { pattern: '{react,react-native}', group: 'external', position: 'before' },
            { pattern: '@@*/**', group: 'internal', patternOptions: { partial: true, nocomment: true } },
          ],
          pathGroupsExcludedImportTypes: ['react', 'react-native'],
          alphabetize: { order: 'asc' },
          'newlines-between': 'always',
        },
      ],
      'import/no-unresolved': 'off',
      'import/namespace': 'off',
      'import/no-named-as-default': 'off',
      'import/no-named-as-default-member': 'off',
      'import/named': 'off',
    },
  },
];
