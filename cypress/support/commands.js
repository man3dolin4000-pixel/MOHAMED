const firstVisible = (selectors) => {
  const list = Array.isArray(selectors) ? selectors : [selectors];
  return cy.get(list.join(', ')).filter(':visible').first();
};

const visitWithRetries = (path, options = {}, attemptsLeft = 3) => {
  const visitOptions = {
    failOnStatusCode: false,
    timeout: 120000,
    ...options
  };

  return cy.visit(path, visitOptions).then(() => {
    cy.location('href', { timeout: 30000 }).then((href) => {
      const pageFailedToLoad = href === 'chrome-error://chromewebdata/';

      if (pageFailedToLoad) {
        if (attemptsLeft <= 1) {
          throw new Error(`Unable to load ${path} after multiple attempts.`);
        }

        cy.wait(2000, { log: false });
        return visitWithRetries(path, options, attemptsLeft - 1);
      }
    });
  });
};

const firstMatchingButton = (patterns) => {
  const list = Array.isArray(patterns) ? patterns : [patterns];

  return cy.get('button, a').filter(':visible').then(($els) => {
    const match = [...$els].find((el) =>
      list.some((pattern) => pattern.test((el.innerText || '').trim()))
    );

    expect(match).to.exist;
    return cy.wrap(match);
  });
};

Cypress.Commands.add('openHomePage', () => {
  visitWithRetries('/');
});

Cypress.Commands.add('openLoginPage', () => {
  visitWithRetries('/auth/login');
});

Cypress.Commands.add('openRegisterPage', () => {
  visitWithRetries('/auth/register');
});

Cypress.Commands.add('searchProduct', (text) => {
  firstVisible([
    '[data-test="search-query"]',
    'input[type="search"]',
    'input[placeholder*="Search"]'
  ])
    .clear()
    .type(text);
});

Cypress.Commands.add('submitSearch', () => {
  firstMatchingButton([/search/i]).click({ force: true });
});

Cypress.Commands.add('openCategoryByName', (name) => {
  const categoryMap = {
    'Hand Tools': '[data-test="nav-hand-tools"]',
    'Power Tools': '[data-test="nav-power-tools"]',
    Other: '[data-test="nav-other"]',
    'Special Tools': '[data-test="nav-special-tools"]'
  };

  const selector = categoryMap[name];

  if (selector) {
    cy.get('[data-test="nav-categories"]').click({ force: true });
    cy.get(selector).click({ force: true });
    return;
  }

  cy.contains('a, button', new RegExp(`^${name}$`, 'i')).first().click({ force: true });
});

Cypress.Commands.add('selectFirstProduct', () => {
  cy.get('.card').filter(':visible').first().within(() => {
    cy.get('a, img').first().click({ force: true });
  });
});

Cypress.Commands.add('addToCart', () => {
  firstMatchingButton([/add to cart/i]).click({ force: true });
});

Cypress.Commands.add('openCart', () => {
  visitWithRetries('/checkout');
});

Cypress.Commands.add('login', (email, password) => {
  firstVisible(['[data-test="email"]', 'input[type="email"]']).clear().type(email);
  firstVisible(['[data-test="password"]', 'input[type="password"]']).clear().type(password, { log: false });
  cy.get('form').within(() => {
    cy.get('button[type="submit"], input[type="submit"]').then(($submit) => {
      if ($submit.filter(':visible').length) {
        cy.wrap($submit.filter(':visible').first()).click({ force: true });
        return;
      }
      cy.contains('button', /^login$/i).click({ force: true });
    });
  });
});

Cypress.Commands.add('submitEmptyLogin', () => {
  cy.get('form').within(() => {
    cy.get('button[type="submit"], input[type="submit"]').then(($submit) => {
      if ($submit.filter(':visible').length) {
        cy.wrap($submit.filter(':visible').first()).click({ force: true });
        return;
      }
      cy.contains('button', /^login$/i).click({ force: true });
    });
  });
});

Cypress.Commands.add('openUserMenu', () => {
  cy.get('[data-test="nav-menu"]').click({ force: true });
});

Cypress.Commands.add('fillRegistrationForm', (user) => {
  firstVisible(['[data-test="first-name"]', 'input[name="first_name"]', 'input[placeholder*="First"]'])
    .clear()
    .type(user.firstName);

  firstVisible(['[data-test="last-name"]', 'input[name="last_name"]', 'input[placeholder*="Last"]'])
    .clear()
    .type(user.lastName);

  firstVisible(['[data-test="email"]', 'input[type="email"]'])
    .clear()
    .type(user.email);

  firstVisible(['[data-test="password"]', 'input[type="password"]'])
    .clear()
    .type(user.password);
});

Cypress.Commands.add('submitRegistration', () => {
  firstVisible(['button[type="submit"]']).click({ force: true });
});

Cypress.Commands.add('submitEmptyRegistration', () => {
  firstVisible(['button[type="submit"]']).click({ force: true });
});

Cypress.Commands.add('increaseQty', () => {
  firstVisible(['input[type="number"]']).clear().type('2');
});

Cypress.Commands.add('decreaseQty', () => {
  firstVisible(['input[type="number"]']).clear().type('1');
});

Cypress.Commands.add('removeItem', () => {
  firstMatchingButton([/remove/i, /delete/i]).click({ force: true });
});

Cypress.Commands.add('openCombinationPliers', () => {
  cy.contains('.card-title, h5, h4, a', 'Combination Pliers').click();
});

Cypress.Commands.add('typeQuantity', (value) => {
  cy.get('input[type="number"]').first().clear().type(value).should('have.value', value);
});
Cypress.Commands.add("login", (email, password) => {

    cy.contains("Sign in").click();

    cy.get('[data-test="email"]').type(email);

    cy.get('[data-test="password"]').type(password);

    cy.get('[data-test="login-submit"]').click();
});