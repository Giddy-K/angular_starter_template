// Custom Cypress commands
// Add type declarations in cypress/support/index.d.ts if needed

Cypress.Commands.add('login' as never, (email: string, password: string) => {
  cy.window().then(win => {
    win.localStorage.setItem('current_user', JSON.stringify({
      id: '1',
      email,
      firstName: 'Test',
      lastName: 'User',
      roles: ['user'],
      createdAt: new Date().toISOString(),
    }));
    win.localStorage.setItem('auth_token', 'cypress-mock-token');
  });
});

Cypress.Commands.add('logout' as never, () => {
  cy.clearLocalStorage();
});
