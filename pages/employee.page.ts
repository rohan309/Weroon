
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class EmployeePage extends BasePage {
    readonly employeesLink: Locator;
    readonly employeeButton: Locator;
    readonly disconnectButton: Locator;
    readonly reasonTextbox: Locator;
    readonly confirmDisconnectButton: Locator;
    readonly inviteButton: Locator;
    readonly copyButton: Locator;
    readonly doneButton: Locator;

    constructor(page: Page) {
        super(page);

        this.employeesLink = page.getByRole('link', { name: 'Employees' });
        this.employeeButton = page.getByRole('button', { name: 'Mehdi Arnaud' });
        this.disconnectButton = page.getByRole('button', { name: 'Disconnect' });
        this.reasonTextbox = page.getByRole('textbox', { name: 'Reason' });
        this.confirmDisconnectButton = page.getByRole('contentinfo')
            .getByRole('button', { name: 'Disconnect' });
        this.inviteButton = page.getByRole('button', { name: 'Invite' });
        this.copyButton = page.getByRole('button', { name: 'Copy' });
        this.doneButton = page.getByRole('button', { name: 'Done' });
    }

    async openEmployees() {
        await this.click(this.employeesLink);
    }

    async selectEmployee() {
        await this.click(this.employeeButton);
    }

    async disconnectEmployee(reason: string) {
        await this.click(this.disconnectButton);
        await this.enterText(this.reasonTextbox, reason);
        await this.click(this.confirmDisconnectButton);
    }

    async verifyAccessRemoved() {
        await expect(
            this.page.getByText('Your access has been removed')
        ).toBeVisible();
    }

    async inviteEmployee(): Promise<string> {
        await this.click(this.inviteButton);
        await this.click(this.copyButton);

        const invitationLink = await this.page.evaluate(() =>
            navigator.clipboard.readText()
        );

        await this.click(this.doneButton);

        return invitationLink;
    }

    async verifyDisconnectButton() {
        await expect(this.disconnectButton).toBeVisible();
    }
}
