function randomString(length, type = 'letters') {
  const pools = {
    letters: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    alnum: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  };
  const chars = pools[type] || pools.letters;
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}
const RED = 'rgb(220, 53, 69)'
const PASSWORD = '12345678Ttt'
const NAME = 'Rafik'
const LASTNAME = 'Zurab'
// let UserEmail = `test_${Date.now()}@example.com`
// function generateRandomLetters(length) {
//   const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
//   let result = '';
//   for (let i = 0; i < length; i++) {
//     result += letters.charAt(Math.floor(Math.random() * letters.length));
//   }
//   return result;
// }
// describe('Search elements practice', () => {
//     beforeEach(() => {
//         cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    // });

    // cypress/support/commands.js
import { generateRandomEmail } from "./helpers2"
const UserEmail = generateRandomEmail()



    const PAGE_URL = '/';

describe('Registration form', () => {
  beforeEach(() => {
    cy.visit(PAGE_URL);
    cy.contains('button', 'Sign In').click();
    cy.contains('button', 'Registration').click();


});

    it('Show error headr for invalid email < 2', () => {
        
// cy.contains('button', 'Sign In').click();
// cy.contains('button', 'Registration').click();
cy.get('#signupEmail')
.clear()
.type('#')
.blur()

cy.contains('Email is incorrect').should('be.visible');
cy.get('#signupEmail')
.should('have.css', 'border-color', RED)
    })

    it('Show eror header for empty email', () => {
        
        // cy.contains('button', 'Sign In').click();
        // cy.contains('button', 'Registration').click();
        cy.get('#signupEmail')
        .clear()
        .blur()

        cy.contains('Email required').should('be.visible');
        cy.get('#signupEmail')
        .should('have.css', 'border-color', RED)

    })

    it('Show error header for empty password', () => {

        // cy.contains('button', 'Sign In').click();
        // cy.contains('button', 'Registration').click();
        cy.get('#signupPassword')
        .clear()
        // .type('')
        .blur()

        cy.contains('Password required').should('be.visible');
        cy.get('#signupPassword')
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for invalid password', () => {

        // cy.contains('button', 'Sign In').click();
        // cy.contains('button', 'Registration').click();
        cy.get('#signupPassword')
        .clear()
        .type('#')
        .blur()

        cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible')
        cy.get('#signupPassword')
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for invalid password <15', () => {

        cy.get('#signupPassword')
        .clear()
        .type(randomString(21, 'alnum'))
        .blur()

        cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible')
        cy.get('#signupPassword')
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for empty Name', () => {
        // cy.contains('button', 'Sign In').click();
        // cy.contains('button', 'Registration').click();
        cy.get('#signupName')
        .clear()
        // .type('')
        .blur()

        cy.contains('Name required')
        cy.get('#signupName')
        .should('have.css', 'border-color', RED)
    })

    it('Registrate new user', () => {
        // let UserEmail = `test_${Date.now()}@example.com`

        cy.get('#signupName')
        .clear()
        .type(NAME)

        cy.get('#signupLastName')
        .clear()
        .type(LASTNAME)

        cy.get('#signupEmail')
        .clear()
        // .type(`${generateRandomLetters(13)}@gmail.com`);
        .type(UserEmail)
    

        cy.get('#signupPassword')
        .clear()
        .type(PASSWORD)

        cy.get('#signupRepeatPassword')
        .clear()
        .type(PASSWORD)

        cy.contains('button', 'Register').click();
        cy.url()
        .should('include', '/panel/garage')
        cy.contains('Garage')
        .should('be.visible')

    })

    it('Show error headr for invalid email x2', () => {
        
cy.get('#signupEmail')
.clear()
.type(`${UserEmail}`.repeat(2))
.blur()

cy.contains('Email is incorrect').should('be.visible');
cy.get('#signupEmail')
.should('have.css', 'border-color', RED)
    })

    it('Show error header for passord don not match', () => {

    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type('1');
        cy.contains('Re-enter password').should('be.visible');
        cy.get('#signupRepeatPassword')
        .blur()
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for empty re-password', () => {

    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").click().blur()
        cy.contains('Re-enter password required').should('be.visible');
        cy.get('#signupRepeatPassword')
        // .blur()
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for name is invalide >2', () => {

    cy.get("#signupName").type('###');
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
        cy.contains('Name is invalid').should('be.visible');
        cy.get('#signupName')
        // .blur()
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for name is invalide <2 ', () => {

    cy.get("#signupName").type('#');
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
    cy.contains('Name is invalid').should('be.visible');
        cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
        cy.get('#signupName')
        // .blur()
        .should('have.css', 'border-color', RED)
    })

    it('Show error header for name is invalide(22)', () => {

    cy.get("#signupName").type(randomString(22));
    cy.get("#signupLastName").type(LASTNAME);
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
        cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
        cy.get('#signupName')
        // .blur()
        .should('have.css', 'border-color', RED)
    })
    
    it('Show error header for Last name is invalide >2', () => {

    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type('###');
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
        cy.contains('Last name is invalid').should('be.visible');
        cy.get('#signupLastName')
        // .blur()
        .should('have.css', 'border-color', RED)
    })
    it('Show error header for Last name is invalide <2', () => {

    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type('#');
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
        cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
        cy.get('#signupLastName')
        // .blur()
        .should('have.css', 'border-color', RED)

    })

     it('Show error header for last name is invalide(22)', () => {

    cy.get("#signupName").type(NAME);
    cy.get("#signupLastName").type(randomString(22));
    cy.get("#signupEmail").type(UserEmail);
    cy.get("#signupPassword").type(PASSWORD);
    cy.get("#signupRepeatPassword").type(PASSWORD);
        cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
        cy.get('#signupLastName')
        // .blur()
        .should('have.css', 'border-color', RED)

    
});

})

