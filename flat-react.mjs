import baseConfig from './flat.mjs';

/**
 * React flat config for MVL projects.
 * Assumes eslint-config-next (or equivalent) provides:
 *   - eslint-plugin-react + recommended/jsx-runtime configs
 *   - eslint-plugin-react-hooks
 *
 * This config adds: base config + custom React rule overrides.
 *
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  ...baseConfig,

  // Custom React rule overrides
  {
    settings: { react: { version: 'detect' } },
    rules: {
      'react/jsx-no-comment-textnodes': 'off',
      'react/jsx-no-duplicate-props': 'off',
      'react/no-unescaped-entities': 'off',
      'react/prop-types': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react/display-name': 'warn',
    },
  },
];
