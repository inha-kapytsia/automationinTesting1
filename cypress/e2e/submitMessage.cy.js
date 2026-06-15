/// <reference types="cypress" />

import ContactPage from "../POM/Page/contactPage";
import Data from "../support/data";

describe("Submit Message", () => {
  it("Submit a new message", () => {
    ContactPage.openContactPage()
      .verifySendUsAMessageFormIsPresent()
      .enterContactName(Data.contactName)
      .enterContactEmail(Data.contactEmail)
      .enterContactPhone(Data.contactPhone)
      .enterSubject(Data.subject)
      .enterMessage(Data.message)
      .clickOnSubmitButton()
      .verifyThatMessageIsSubmitted(Data.contactName, Data.subject);
  });
});
