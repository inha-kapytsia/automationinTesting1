class ContactPage {
  openContactPage() {
    cy.visit("/#contact");

    cy.url().should("eq", Cypress.config().baseUrl + "/#contact");

    return this;
  }

  verifySendUsAMessageFormIsPresent() {
    cy.get("h3").contains("Send Us a Message").should("be.visible");

    return this;
  }

  enterContactName(contactName) {
    cy.get('[data-testid="ContactName"]')
      .type(contactName)
      .should("have.value", contactName);

    return this;
  }

  enterContactEmail(contactEmail) {
    cy.get('[data-testid="ContactEmail"]')
      .type(contactEmail)
      .should("have.value", contactEmail);

    return this;
  }

  enterContactPhone(ContactPhone) {
    cy.get('[data-testid="ContactPhone"')
      .type(ContactPhone)
      .should("have.value", ContactPhone);

    return this;
  }

  enterSubject(Subject) {
    cy.get('[data-testid="ContactSubject"')
      .type(Subject)
      .should("have.value", Subject);

    return this;
  }

  enterMessage(Message) {
    cy.get('[data-testid="ContactDescription"')
      .type(Message)
      .should("have.value", Message);

    return this;
  }

  clickOnSubmitButton() {
    cy.get("button").contains("Submit").click();

    return this;
  }

  verifyThatMessageIsSubmitted(contactName, subject) {
    cy.get("h3").contains("Thanks for getting in touch ").should("be.visible");
    cy.get("h3").contains(contactName).should("be.visible");
    cy.get("p").contains(subject).should("be.visible");
  }
}

export default new ContactPage();
