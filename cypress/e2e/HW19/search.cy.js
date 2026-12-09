describe('Search elements practice', () => {

    beforeEach(() => {
        cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    })

})
    
describe('Search elements practice', () => {
    beforeEach(() => {
        cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    });

    it('opens the page', () => {
   
    });

    it('header container', () => {
        cy.get('.header > .container')
    });

    it('Find Sign In button in header', () => {
        cy.get('.header_right > .btn')
    });

    it('Find Guest log in button in header', () => {
        cy.get('.header_right > .header-link')
    });

    it('Find Contacts link in header', () => {
        cy.get('[appscrollto="contactsSection"]')
    });

    it('Find About link in header', () => {
        cy.get('[appscrollto="aboutSection"]')
    });

    it('Find Home link in header', () => {
        cy.get('.-active')
    });

    it('header_left', () => {
        cy.get('.header_left')
    });

    it('Find Linkedin icon in footer', () => {
        cy.get('[href="https://www.linkedin.com/school/ithillel/"] > .socials_icon')
    }); 

    it('Find Instagram icon in footer', () => {
        cy.get('[href="https://www.instagram.com/hillel_itschool/"] > .socials_icon')
    });

    it('Find Youtube icon in footer', () => {
        cy.get('[href="https://www.youtube.com/user/HillelITSchool?sub_confirmation=1"] > .socials_icon')
    });

    it('Find Telegram icon in footer', () => {
        cy.get('[href="https://t.me/ithillel_kyiv"] > .socials_icon')
    });

    it('Find Facebook icon in footer', () => {
        cy.get('[href="https://www.facebook.com/Hillel.IT.School"] > .socials_icon')
    });

    it('cy.get()', () => {
        cy.get('.display-4')
    });

    it('cy.get()', () => {
        cy.get('.h4')
    });

});