class LoginPage {
    visit() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    //Action

    typeUsernameInput(username){
        cy.get('[name="username"]').clear().type(username);
    }

    typePasswordInput(password){
        cy.get('[name="password"]').clear().type(password);
    }

    clickLogin() {
        cy.get('.oxd-button').click();
    }

    clickForgotPw(){
        cy.get('.orangehrm-login-forgot > .oxd-text').click();
    }

    //Assertion

    shouldSeeDashboard() {
        cy.get('.oxd-topbar-header').should('be.visible');
    }

    shouldSeeAlert() {
        cy.get('.oxd-alert').should('be.visible');
    }

    shouldSeeBlankUsernameError() {
        cy.get(':nth-child(2) > .oxd-input-group > .oxd-text').should('be.visible');
    }

    shouldSeeBlankPasswordError() {
        cy.get(':nth-child(3) > .oxd-input-group > .oxd-text').should('be.visible');
    }

    shouldSeeResetPasswordPage() {
        cy.url().should('include', '/requestPasswordResetCode');
        cy.get('.oxd-text--h6').should('contain', 'Reset Password');
    }

}

export default new LoginPage()