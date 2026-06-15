const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportWidth: 1440,
  viewportHeight: 900,
  pageLoadTimeout: 30000,
  allowCypressEnv: false,

  e2e: {
    baseUrl: "https://automationintesting.online",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
