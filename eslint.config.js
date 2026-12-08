const js = require('@eslint/js')
const parser = require('@typescript-eslint/parser')
const react = require('eslint-plugin-react')
const globals = require('globals')

module.exports = [
  { ignores: ['lib/', 'example/', 'dist/'] },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser,
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    plugins: { react },
    settings: { react: { pragma: 'React', version: '16.0' } },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      'no-unresovled': 0,
      quotes: [2, 'single'],
      'eol-last': [0],
      'no-mixed-requires': [0],
      'no-underscore-dangle': [0],
      strict: 0,
      'no-debugger': 0,
      indent: [1, 2],
      'linebreak-style': ['error', 'unix'],
      semi: ['error', 'never'],
      'comma-dangle': [0, 'always'],
      'no-cond-assign': ['error', 'always'],
      'react/jsx-uses-react': 2,
      'react/jsx-uses-vars': 2,
      'react/react-in-jsx-scope': 2,
      'no-console': 0,
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
      'no-dupe-args': 2,
      'no-dupe-keys': 2,
      'array-bracket-spacing': 2,
      camelcase: 2,
      'comma-spacing': [0, { before: false, after: true }],
      'no-self-assign': 2,
      'no-extra-boolean-cast': 0
    }
  }
]
