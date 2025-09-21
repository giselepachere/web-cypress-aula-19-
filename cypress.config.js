// Importa a função defineConfig do pacote cypress
const { defineConfig } = require('cypress')

// Exporta a configuração do Cypress
module.exports = defineConfig({
  e2e: {
    // Define a URL base para os testes
    baseUrl: 'https://automationpratice.com.br',
    // Define o padrão dos arquivos de teste
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    // Define o arquivo de suporte a ser carregado antes dos testes
    supportFile: 'cypress/support/e2e.js',
    
  },
})
