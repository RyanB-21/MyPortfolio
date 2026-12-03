describe('Portfolio app E2E test', () => {
  it('loads the Home page', () => {
    cy.visit('/');
    cy.contains('Welcome to My Portfolio');
    cy.contains('a', 'Education');
    cy.contains('a', 'Project');
  });

  it('navigates to the Education page', () => {
    cy.visit('/');
    cy.contains('a', 'Education').click();
    cy.url().should('include', '/education');
    cy.contains('h1', 'Education');
  });

  it('signs in as a regular user, sees no admin tools, and signs out', () => {
    cy.visit('/signin');
    cy.get('input[name="email"]').type('ryan@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.contains('button', 'Sign In').click();

    // the nav bar now shows the user's role
    cy.contains('(user)');

    // a regular user must not see the admin form
    cy.contains('a', 'Education').click();
    cy.contains('Add Qualification').should('not.exist');

    // signing out brings back the Sign In link
    cy.contains('button', 'Sign Out').click();
    cy.contains('a', 'Sign In');
  });
});