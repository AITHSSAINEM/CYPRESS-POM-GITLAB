import { HomePage } from '../../support/pages/HomePage';

/**
 * Smoke suite focused on fast, reliable checks.
 * Target: https://example.cypress.io
 */
describe('Smoke - Home', () => {
  const home = new HomePage();

  beforeEach(() => {
    home.visit();
  });

  it('loads the home page and shows primary navigation', () => {
    home.assertHeaderVisible();
    home.assertContainsLink('Commands');
    home.assertContainsLink('Utilities');
  });
});
