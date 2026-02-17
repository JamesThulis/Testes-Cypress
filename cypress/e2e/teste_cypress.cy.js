describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.contains('a', 'Cadastrar').click();
    cy.get('input[name="nome"]').type('Thulis Raccas da Silva Sauro');
    cy.get('input[name="email"]').type('thulis@gmail.com')
    cy.get('input[name="password"]').type('Senha123');
    cy.get('input[name="confirm_passoword"]').type('Senha123');
    cy.contains('button', 'Cadastrar').click();
})
})