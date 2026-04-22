class SignupPage {
  selectTitle(title = 'Mr') {
    cy.get(`input[value="${title}"]`).check()
    return this
  }

  fillPassword(password) {
    cy.get('[data-qa="password"]').type(password)
    return this
  }

  fillBirthDate(day, month, year) {
    cy.get('[data-qa="days"]').select(day)
    cy.get('[data-qa="months"]').select(month)
    cy.get('[data-qa="years"]').select(year)
    return this
  }

  fillFirstName(firstName) {
    cy.get('[data-qa="first_name"]').type(firstName)
    return this
  }

  fillLastName(lastName) {
    cy.get('[data-qa="last_name"]').type(lastName)
    return this
  }

  fillCompany(company) {
    cy.get('[data-qa="company"]').type(company)
    return this
  }

  fillAddress(address) {
    cy.get('[data-qa="address"]').type(address)
    return this
  }

  fillAddress2(address2) {
    cy.get('[data-qa="address2"]').type(address2)
    return this
  }

  selectCountry(country) {
    cy.get('[data-qa="country"]').select(country)
    return this
  }

  fillState(state) {
    cy.get('[data-qa="state"]').type(state)
    return this
  }

  fillCity(city) {
    cy.get('[data-qa="city"]').type(city)
    return this
  }

  fillZipcode(zipcode) {
    cy.get('[data-qa="zipcode"]').type(zipcode)
    return this
  }

  fillMobile(mobile) {
    cy.get('[data-qa="mobile_number"]').type(mobile)
    return this
  }

  createAccount() {
    cy.get('[data-qa="create-account"]').click()
    return this
  }

  continueAfterCreation() {
    cy.get('[data-qa="continue-button"]').click()
    return this
  }

  verifyAccountCreated() {
    cy.contains('Account Created!').should('be.visible')
    return this
  }

  verifyEnterAccountInfo() {
    cy.contains('Enter Account Information').should('be.visible')
    return this
  }

  fillAllDetails(userData) {
    this.selectTitle(userData.title)
    this.fillPassword(userData.password)
    this.fillBirthDate(userData.birthDay, userData.birthMonth, userData.birthYear)
    this.fillFirstName(userData.firstName)
    this.fillLastName(userData.lastName)
    this.fillAddress(userData.address)
    this.selectCountry(userData.country)
    this.fillState(userData.state)
    this.fillCity(userData.city)
    this.fillZipcode(userData.zipcode)
    this.fillMobile(userData.mobile)
    return this
  }
}

module.exports = new SignupPage()
