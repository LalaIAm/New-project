/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,
  extends: ['next/core-web-vitals', 'plugin:@typescript-eslint/recommended', 'prettier'],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_'
      }
    ],
    'react/jsx-no-useless-fragment': 'warn',
    'no-restricted-syntax': [
      'warn',
      {
        selector: "Literal[value=/#[0-9A-Fa-f]{6}/]",
        message:
          'Prefer named design tokens for TarotDesigner UI colors so the creative tool stays visually consistent.'
      }
    ]
  },
  overrides: [
    {
      files: ['supabase/functions/**/*.ts'],
      rules: {
        '@typescript-eslint/no-explicit-any': 'off'
      }
    }
  ]
};
