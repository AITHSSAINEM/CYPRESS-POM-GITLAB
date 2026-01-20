module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true
  },
  plugins: ['cypress'],
  extends: ['eslint:recommended', 'plugin:cypress/recommended', 'prettier'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  rules: {
    // Best practices for Cypress
    'cypress/no-unnecessary-waiting': 'error',
    'no-console': 'warn'
  }
};
