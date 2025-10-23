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

  it('intercepts a dummy API call and modifies the response', () => {
    cy.visit('https://example.cypress.io/commands/network-requests');

    cy.intercept('GET', 'https://dummyjson.com/products/1', (req) => {
      req.reply((res) => {
        res.body.title = 'Cypress Modified Product';
        res.body.price = 999;
      });
    }).as('getProduct');

    cy.window()
      .then((win) => win.fetch('https://dummyjson.com/products/1'))
      .then((response) => response.json())
      .then((data) => {
        expect(data.title).to.equal('Cypress Modified Product');
        expect(data.price).to.equal(999);
      });

    cy.wait('@getProduct').its('response.body').should((body) => {
      expect(body.title).to.equal('Cypress Modified Product');
      expect(body.price).to.equal(999);
    });
  });
});
