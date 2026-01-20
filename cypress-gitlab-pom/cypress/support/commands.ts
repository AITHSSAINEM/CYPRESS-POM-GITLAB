// Custom commands should be thin wrappers around page objects or reusable flows.
// Avoid creating many generic commands that become hard to maintain.

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Visit a path relative to baseUrl and wait for the page to be stable.
       */
      visitApp(path?: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('visitApp', (path: string = '/') => {
  cy.visit(path);
  // Prefer deterministic waits (URL, element visible) over cy.wait(time).
  cy.location('pathname', { timeout: 10000 }).should('include', path === '/' ? '/' : path);
});

export {};
