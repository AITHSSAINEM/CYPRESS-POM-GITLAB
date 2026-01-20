import { BasePage } from './BasePage';

export class CommandsPage extends BasePage {
  assertLoaded() {
    cy.contains('h1', 'Commands').should('be.visible');
  }

  openQueryingExample() {
    cy.contains('a', 'Querying').click();
    return this;
  }
}
