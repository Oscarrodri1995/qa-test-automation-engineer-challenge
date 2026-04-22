class LoginPage {
  visit() {
    cy.visit('/login')
    return this
  }

  fillLoginEmail(email) {
    cy.get('[data-qa="login-email"]').clear().type(email)
    return this
  }

  fillLoginPassword(password) {
    cy.get('[data-qa="login-password"]').clear().type(password)
    return this
  }

  submitLogin() {
    cy.get('[data-qa="login-button"]').click()
    return this
  }

  login(email, password) {
    this.fillLoginEmail(email)
    this.fillLoginPassword(password)
    this.submitLogin()
    return this
  }

  fillSignupName(name) {
    cy.get('[data-qa="signup-name"]').clear().type(name)
    return this
  }

  fillSignupEmail(email) {
    cy.get('[data-qa="signup-email"]').clear().type(email)
    return this
  }

  submitSignup() {
    cy.get('[data-qa="signup-button"]').click()
    return this
  }

  verifyLoginError() {
    cy.contains('Your email or password is incorrect!').should('be.visible')
    return this
  }

  verifyDuplicateEmailError() {
    cy.contains('Email Address already exist!').should('be.visible')
    return this
  }

  verifyLoginFormVisible() {
    cy.contains('Login to your account').should('be.visible')
    return this
  }

  verifySignupFormVisible() {
    cy.contains('New User Signup!').should('be.visible')
    return this
  }
}

module.exports = new LoginPage()
