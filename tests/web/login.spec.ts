import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { requiredEnv } from '../../config/user-env';
import { getUser, getGuestUser } from '../../test-data/users';

test.describe('Login Module', () => {

    test('Verify Organization Manager Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        const email = requiredEnv('USER_EMAIL');

        // Open login and authenticate
        await loginPage.loginWithEmail(email);

        // Select organization
        await loginPage.selectOrganization();

        // Verify successful login
        await loginPage.verifyProfileVisible();

    });

    test('Verify email validation when clicking Continue without entering email', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();
        await loginPage.clickContinue();

        await loginPage.verifyEmailValidationMessage();
    });

    test('Verify login with email address not associated with any team', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();
        await loginPage.enterEmail('inconnu.durand@gmail.com');
        await loginPage.clickContinue();

        await loginPage.verifyEmailNotOnTeamMessage();
    });

    test('Verify login with email in capital letters', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();
        await loginPage.loginWithEmail(getUser('orgManager').email);
        // await loginPage.clickContinue();

        await loginPage.selectOrganization();

        // Verify successful login
        await loginPage.verifyProfileVisible();
    });

    test('Verify login with expired OTP', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();
        await loginPage.enterEmail(getUser('orgManager').email);
        await loginPage.clickContinue();

        await loginPage.enterInvalidOTP('000000');

        await loginPage.verifyOTPExpiredMessage();
    });

    test('Verify guest account registration with valid details', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const guest = getGuestUser();

        console.log('Guest Test Data:', guest);

        await loginPage.openLoginPage();
        await loginPage.selectGuestTab();

        await loginPage.enterEmail(guest.email);
        await loginPage.clickContinue();

        await loginPage.enterOTP();

        await loginPage.enterGuestDetails(
            guest.firstName,
            guest.lastName
        );

        await loginPage.createGuestAccount();

        await loginPage.verifyGuestProfile(guest.firstName);
    });

    test('Verify first and last name are mandatory for a new guest', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const guest = getGuestUser();

        await loginPage.openLoginPage();
        await loginPage.selectGuestTab();

        await loginPage.enterEmail(guest.email);
        await loginPage.clickContinue();

        await loginPage.enterOTP();

        // Leave both name fields empty
        await loginPage.createGuestAccount();

        await loginPage.verifyGuestNameValidationMessage();
    });

    test('Verify manager email login through guest sign-in', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();
        await loginPage.selectGuestTab();

        await loginPage.enterEmail(getUser('manager').email);
        await loginPage.clickContinue();

        await loginPage.enterOTP();

        await loginPage.verifyProfileVisible();
    });


});