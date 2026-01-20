import { HomePage } from '../../support/pages/HomePage';
import { CommandsPage } from '../../support/pages/CommandsPage';

/**
 * Example regression test.
 * Demonstrates POM usage and stable selectors guidance.
 */
describe('Regression - Querying', () => {
  const home = new HomePage();
  const commands = new CommandsPage();

  beforeEach(() => {
    home.visit();
    home.openCommands('Querying');
  });

  it('shows the Querying documentation page', () => {
    commands.assertTitleContains('Querying');
    commands.assertContainsText('contains');
  });
});
