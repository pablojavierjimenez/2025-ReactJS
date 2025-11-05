describe('Home page', () => {
  it('visits / and finds Hola Mundo', () => {
    cy.visit('/');
    cy.contains('Hola Mundo').should('exist');
  });
});
