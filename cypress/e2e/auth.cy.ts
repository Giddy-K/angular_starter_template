describe('Auth Flow', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it('redirects unauthenticated user to /auth/login when visiting /', () => {
    cy.visit('/');
    cy.url().should('include', '/auth/login');
  });

  it('shows login form with email and password fields', () => {
    cy.visit('/auth/login');
    cy.get('input[type="email"], input[formControlName="email"]').should('exist');
    cy.get('input[type="password"], input[formControlName="password"]').should('exist');
    cy.get('button[type="submit"]').should('exist');
  });

  it('shows error message on invalid credentials', () => {
    cy.intercept('POST', '**/auth/login', {
      statusCode: 401,
      body: { success: false, message: 'Invalid email or password', data: null },
    }).as('loginFail');

    cy.visit('/auth/login');
    cy.get('input[formControlName="email"]').type('wrong@example.com');
    cy.get('input[formControlName="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginFail');
    cy.contains('Invalid email or password').should('be.visible');
  });

  it('redirects to /dashboard after successful login', () => {
    cy.intercept('POST', '**/auth/login', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Login successful',
        data: {
          accessToken: 'mock-jwt-token',
          refreshToken: 'mock-refresh-token',
          expiresIn: 3600,
          user: {
            id: '1',
            email: 'user@example.com',
            firstName: 'Test',
            lastName: 'User',
            roles: ['user'],
            createdAt: new Date().toISOString(),
          },
        },
      },
    }).as('loginSuccess');

    cy.visit('/auth/login');
    cy.get('input[formControlName="email"]').type('user@example.com');
    cy.get('input[formControlName="password"]').type('password123');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginSuccess');
    cy.url().should('include', '/dashboard');
  });
});
