describe('Compra de Passagem BlazeDemo', () => {
  beforeEach(() => {
    cy.visit('/')                          // Abre o browser na url informada em cypress.config.js
  })

  it('Compra de Passagem San Diego para New York', () => {
    cy.get('h1')
      .should('have.text', 'Welcome to the Simple Travel Agency!')

    cy.get('select[name="fromPort"]')
      .select('San Diego')

    cy.get('select[name="toPort"]')
      .select('New York')

    cy.get('input[type="submit"]')
      .click()

    cy.get('h3')
      .should('have.text', 'Flights from San Diego to New York: ')

    cy.get('input[type="submit"]')
      .eq(2).click()

    cy.get('h2')
      .should('have.text', 'Your flight from TLV to SFO has been reserved.')   // Bug no site --> independente do voo clicado, os preços no resumo da compra estão vindo os mesmos

    cy.get('#inputName')
      .type('Matheus')

    cy.get('#address')
      .type('Rua Longa 333')

    cy.get('#city')
      .type('Rio de Janeiro')

    cy.get('#state')
      .type('Rio de Janeiro')

    cy.get('#zipCode')
      .type('32314234')

    cy.get('#cardType')
      .select('amex')

    cy.get('#creditCardNumber')
      .type('4815234512547845')

    cy.get('#creditCardMonth')
      .type('08')

    cy.get('#creditCardYear')
      .type('2029')

    cy.get('#nameOnCard')
      .type('MATHEUS HENRIQUE DA SILVA')

    cy.get('input[value="Purchase Flight"')
      .click()


    cy.get('h1')
      .should('have.text', 'Thank you for your purchase today!')

  })

})