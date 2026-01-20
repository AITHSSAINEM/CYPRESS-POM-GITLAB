import 'cypress-mochawesome-reporter/register';
import './commands';

// Global best practice: fail fast on uncaught errors only if you are confident they are real defects.
// If your AUT has known benign errors, you can selectively filter them here.
Cypress.on('uncaught:exception', (err) => {
  // Return false to prevent Cypress from failing the test.
  // Prefer fixing app errors rather than disabling globally.
  // eslint-disable-next-line no-console
  console.warn('Uncaught exception (ignored by default template):', err.message);
  return false;
});
