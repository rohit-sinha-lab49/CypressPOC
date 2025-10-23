const { defineConfig } = require('cypress');

const baseUrl = process.env.CYPRESS_BASE_URL || 'http://localhost:3000';

module.exports = defineConfig({
  video: false,
  screenshotsFolder: 'cypress/screenshots',
  videosFolder: 'cypress/videos',
  env: {
    welcomeMessage: 'Welcome to your Cypress proof of concept project!'
  },
  e2e: {
    baseUrl,
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js'
  }
});
