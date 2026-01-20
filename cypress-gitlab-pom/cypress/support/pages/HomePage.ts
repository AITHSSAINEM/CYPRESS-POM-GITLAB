import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  visit() {
    cy.visitApp('/');
    return this;
  }

  openCommandsPage() {
    cy.contains('a', 'Commands').click();
    return this;
  }

  assertLoaded() {
    cy.contains('h1', 'Kitchen Sink').should('be.visible');
  }
}
