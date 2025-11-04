// Espera genérica por elemento visível e habilitado
Cypress.Commands.add('getReady', (selectorOrXpath, isXpath = false) => {
  const getFn = isXpath ? cy.xpath : cy.get;
  return getFn(selectorOrXpath)
    .should('be.visible')
    .and(($el) => {
      expect($el).to.not.have.attr('disabled');
      if ($el.is('button') || $el.is('input') || $el.is('textarea')) {
        expect($el.prop('disabled')).to.eq(false);
      }
    });
});

// Email sequencial em fixtures
Cypress.Commands.add('nextEmail', () => {
  const path = 'cypress/fixtures/counter.json';
  return cy.readFile(path, { log: false }).then((data) => {
    const next = (data?.emailCounter ?? 0) + 1;
    const email = `${next}@gmail.com`;
    return cy.writeFile(path, { emailCounter: next }, { log: false }).then(() => email);
  });
});

// Login via UI com credenciais fornecidas
Cypress.Commands.add('uiLogin', (email, password) => {
  cy.visit('/login');
  cy.getReady('#email');
  cy.get('#email').clear().type(email);
  cy.getReady('#password');
  cy.get('#password').clear().type(password);
  cy.contains('button, [type="submit"]', /entrar|login|acessar/i)
    .should('be.visible')
    .click();
  cy.contains(/home|dashboard|usuarios|produtos|carrinhos/i, { timeout: 10000 }).should('be.visible');
});

// Request API
Cypress.Commands.add('api', (method, path, options = {}) => {
  const url = `${Cypress.env('apiUrl')}${path}`;
  return cy.request({ method, url, ...options });
});
