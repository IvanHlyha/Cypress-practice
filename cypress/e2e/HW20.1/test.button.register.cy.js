const PASSWORD = '12345678Ttt'
const NAME = 'Rafik'
const LASTNAME = 'Zurab'
import { generateRandomEmail } from "./helpers2"
const UserEmail = generateRandomEmail()

const PAGE_URL = '/';

describe('Registration form', () => {
  beforeEach(() => {
    cy.visit(PAGE_URL);
    cy.contains('button', 'Sign In').click();
    cy.contains('button', 'Registration').click();

});

it('Button register disabled when field last name is empty', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

it('Button register disabled when field name is empty', () => {
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });
 
  it('Button register disabled when field Email is empty', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register disabled when field password is empty', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register disabled when field repeat password is empty', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register enabled when field full form', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.enabled");
  });

  it('Button register disabled when field invalide name', () => {
    cy.get("#signupName").type('1');
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register disabled when field invalide lastname', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type('1');
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register disabled when field invalide email', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type('#');
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register disabled when field invalide password', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type('1');
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it('Button register disabled when field invalide repeat password', () => {
    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type('1');
    cy.get("div.modal-footer button").should("be.disabled");
  });
})