describe('Cypress proof of concept', () => {
  it('loads fixture data through a custom command', () => {
    cy.loadWelcomeFixture().then((data) => {
      expect(data.name).to.equal('Cypress Agent');
      expect(data.message).to.equal(Cypress.env('welcomeMessage'));
    });
  });

  it('logs the configured base URL', () => {
    cy.log(`Running against ${Cypress.config('baseUrl')}`);
  });
});
