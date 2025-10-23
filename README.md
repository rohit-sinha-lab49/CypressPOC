# Cypress Proof of Concept

This repository contains a minimal Cypress end-to-end testing setup that you can use as a starting point for your project.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Verify the Cypress binary is correctly installed:

   ```bash
   npm run cy:verify
   ```

3. Open the Cypress app for interactive test development:

   ```bash
   npm run cy:open
   ```

4. Run Cypress in headless mode:

   ```bash
   npm test
   ```

### Configuring the Base URL

The default base URL is `http://localhost:3000`. You can override it for different environments when running Cypress:

```bash
CYPRESS_BASE_URL=https://your-app.example.com npm test
```

## Project Structure

- `cypress.config.js` – Cypress configuration.
- `cypress/e2e/` – Example end-to-end specs.
- `cypress/fixtures/` – Sample fixture data that can be loaded by specs.
- `cypress/support/` – Global configuration and custom commands.

Feel free to replace the example spec with tests for your application.
