import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { TEST_OTP } from '../config/env';

export class LoginPage extends BasePage {

    readonly emailAddress: Locator;
    readonly continueButton: Locator;
    readonly otpDigits: Locator;
    readonly organizationButton: Locator;
    readonly profileButton: Locator;
    readonly emailValidationMessage: Locator;
    readonly emailNotOnTeamMessage: Locator;
    readonly otpExpiredMessage: Locator;
    readonly guestTab: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        super(page);

        this.emailAddress = page.getByRole('textbox', {
            name: 'Email address'
        });

        this.continueButton = page.getByRole('button', {
            name: 'Continue'
        });

        this.otpDigits = page.getByRole('textbox', {
            name: /^Digit \d$/
        });

        this.organizationButton = page.getByRole('button', {
            name: 'Seine Hostels Organization'
        });

        this.profileButton = page.getByRole('button', {
            name: 'Profile and accounts'
        });

        this.emailValidationMessage = page.getByText('Enter a valid email address.');

        this.emailNotOnTeamMessage = page.getByText('This address isn’t on a team');

        this.otpExpiredMessage = page.getByText('This code is over. Ask for a');

        this.guestTab = page.getByRole('tab', { name: 'I’m a guest' });

        this.firstName = page.getByRole('textbox', { name: 'First name' });

        this.lastName = page.getByRole('textbox', { name: 'Last name' });

        this.createAccountButton = page.getByRole('button', { name: 'Create account' });

    }

    async openLoginPage() {
        await this.page.goto('/login');
    }

    async enterEmail(email: string) {
        await this.enterText(this.emailAddress, email);
    }

    async clickContinue() {
        await this.click(this.continueButton);
    }

    async enterOTP() {
        const digits = TEST_OTP.split('');

        for (let i = 0; i < digits.length; i++) {
            await this.otpDigits.nth(i).fill(digits[i]);
        }
    }

    async selectOrganization() {
        await this.click(this.organizationButton);
    }

    async verifyProfileVisible() {
        await expect(this.profileButton).toBeVisible();
    }

    async loginWithEmail(email: string) {
        await this.openLoginPage();
        await this.enterEmail(email);
        await this.clickContinue();
        await this.enterOTP();
    }

    async verifyEmailValidationMessage() {
        await expect(this.emailValidationMessage).toBeVisible();
    }

    async verifyEmailNotOnTeamMessage() {
        await expect(this.emailNotOnTeamMessage).toBeVisible();
    }

    async verifyOTPExpiredMessage() {
        await expect(this.otpExpiredMessage).toBeVisible();
    }

    async enterInvalidOTP(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await this.otpDigits.nth(i).fill(otp[i]);
        }
    }

    async selectGuestTab() {
        await this.click(this.guestTab);
    }

    async enterGuestDetails(firstName: string, lastName: string) {
        await this.enterText(this.firstName, firstName);
        await this.enterText(this.lastName, lastName);
    }

    async createGuestAccount() {
        await this.click(this.createAccountButton);
    }

    async verifyGuestProfile(firstName: string) {
        await expect(
            this.page.getByRole('button', {
                name: `Profile and accounts — ${firstName}`
            })
        ).toBeVisible();
    }

    async verifyGuestNameValidationMessage() {
        await expect(
            this.page.getByText('Enter your first and last name.')
        ).toBeVisible();
    }
}
