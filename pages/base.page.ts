
import { Page, Locator, expect } from '@playwright/test';

export class BasePage {

    constructor(protected page: Page) {}

    async navigate(url: string) {
        await this.page.goto(url);
    }

    async click(locator: Locator) {
        await locator.click();
    }

    async enterText(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async clearText(locator: Locator) {
        await locator.clear();
    }

    async getText(locator: Locator): Promise<string | null> {
        return await locator.textContent();
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async verifyVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    async verifyText(locator: Locator, text: string) {
        await expect(locator).toHaveText(text);
    }

    async selectDropdown(locator: Locator, value: string) {
        await locator.selectOption(value);
    }

    async check(locator: Locator) {
        await locator.check();
    }

    async uncheck(locator: Locator) {
        await locator.uncheck();
    }

    async pressKey(locator: Locator, key: string) {
        await locator.press(key);
    }
}
