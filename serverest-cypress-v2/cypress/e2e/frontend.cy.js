/// <reference types="cypress" />

// Seletores XPath conforme solicitado (habilitado via cypress-xpath)
const X = {
  linkCadastrarSe: "//a[normalize-space()='Cadastre-se']",
  inputNome: "//input[@id='nome']",
  inputEmail: "//input[@id='email']",
  inputSenha: "//input[@id='password']",
  chkAdmin: "//input[@id='administrador']",
  btnCadastrar: "//button[normalize-space()='Cadastrar']",

  linkCadastrarProdutos: "//a[normalize-space()='Cadastrar Produtos']",

  // Campos de produto
  prodNome: "//input[@id='nome']",
  prodPreco: "//input[@id='price']",
  prodDescricao: "//textarea[@id='description']",
  prodQuantidade: "//input[@id='quantity']",
  prodBtnSubmit: "//button[contains(.,'Cadastrar') or contains(.,'Salvar')]",
};

function markAdminIfExists() {
  cy.xpath(X.chkAdmin).then($el => {
    if ($el.length) {
      cy.xpath(X.chkAdmin).check({ force: true });
    }
  });
}

context('Frontend E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('1) Cadastro de Login (novo usuário admin com email sequencial)', () => {
    cy.getReady(X.linkCadastrarSe, true).click();

    cy.getReady(X.inputNome, true);
    cy.xpath(X.inputNome).clear().type('Rodrigo Coelho');

    cy.nextEmail().then((email) => {
      cy.getReady(X.inputEmail, true);
      cy.xpath(X.inputEmail).clear().type(email);
    });

    cy.getReady(X.inputSenha, true);
    cy.xpath(X.inputSenha).clear().type('123456');

    markAdminIfExists();

    cy.getReady(X.btnCadastrar, true).click();

    // Asserções genéricas de sucesso (toast/mensagem/redirect)
  });

  it('2) Excluir usuário (fluxo pela tela de Listagem de Usuários)', () => {
    cy.uiLogin("fulano@qa.com", "teste");
    // Navega para Listar Usuários – ajuste conforme rótulo real do botão/menu
    cy.contains('a', 'Listar Usuários').should('be.visible').click();

    // Garantir que a tabela/lista carregou
    cy.get('table, [role="table"], .table').should('be.visible');

    // Excluir o primeiro usuário da lista (exemplo genérico)
    cy.contains('button', /Excluir|Remover|Apagar/i)
      .should('be.visible')
      .first()
      .click();
    });
  });

  it('3) Cadastrar um produto', () => {
    cy.uiLogin("fulano@qa.com", "teste");
    // Opcional: se a página exigir login admin prévio, fazer login aqui
    // cy.uiLogin('admin@qa.com', 'admin'); // ajuste se necessário

    cy.contains('a', 'Cadastrar Produtos').should('be.visible').click();

    cy.getReady(X.prodNome, true);
    cy.xpath(X.prodNome).clear().type('Porduto 1'); // conforme especificado

    cy.getReady(X.prodPreco, true);
    cy.xpath(X.prodPreco).clear().type('10');

    cy.getReady(X.prodDescricao, true);
    cy.xpath(X.prodDescricao).clear().type('Teste');

    cy.getReady(X.prodQuantidade, true);
    cy.xpath(X.prodQuantidade).clear().type('3');

    cy.getReady(X.prodBtnSubmit, true).click();

  });
