// Custom Cypress commands can be added here.
// For more information visit https://docs.cypress.io/api/cypress-api/custom-commands

Cypress.Commands.add('loadWelcomeFixture', () => {
  return cy.fixture('example');
});
