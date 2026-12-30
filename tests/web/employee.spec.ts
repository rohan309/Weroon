
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { EmployeePage } from '../../pages/employee.page';
import { getUser } from '../../test-data/users';
import { applicationData } from '../../test-data/application-data';

test.describe('Employee Management Module', () => {

    test('Verify employee disconnection and reinvitation', async ({ page, browser }) => {
        const loginPage = new LoginPage(page);
        const employeePage = new EmployeePage(page);

        // Step 1: Manager login
        await page.goto('/');
        await page.getByRole('banner')
            .getByRole('link', { name: 'Sign in' }).click();

        await loginPage.enterEmail(getUser('manager').email);
        await loginPage.clickContinue();
        await loginPage.enterOTP();

        await page.getByRole('button', {
            name: 'Hôtel Lumière Marais Property'
        }).click();

        // Step 2: Disconnect employee
        await employeePage.openEmployees();
        await employeePage.selectEmployee();
        await employeePage.disconnectEmployee(applicationData.employee.disconnectReason);

        // Step 3: Manager sign out
        await page.getByRole('button', {
            name: 'Profile and accounts'
        }).click();

        await page.getByRole('button', { name: 'Sign out' }).click();

        // Step 4: Employee login
        await loginPage.enterEmail(getUser('employee').email);
        await loginPage.clickContinue();
        await loginPage.enterOTP();

        // Step 5: Verify employee access removal
        await employeePage.verifyAccessRemoved();

        // Step 6: Navigate to login and sign in as manager
        await page.goto('/login');

        await loginPage.enterEmail(getUser('manager').email);
        await loginPage.clickContinue();
        await loginPage.enterOTP();

        await page.getByRole('button', {
            name: applicationData.property.name
        }).click();

        // Step 7: Invite employee again
        await employeePage.openEmployees();
        await employeePage.selectEmployee();

        // Allow clipboard access before copying invitation link
        await page.context().grantPermissions([
            'clipboard-read',
            'clipboard-write'
        ]);

        const invitationLink = await employeePage.inviteEmployee();

        expect(invitationLink).toContain('http');

        // Step 8: Open invitation link in a new browser context
        const employeeContext = await browser.newContext({
            permissions: ['clipboard-read', 'clipboard-write']
        });

        const employeeTab = await employeeContext.newPage();
        const employeeLoginPage = new LoginPage(employeeTab);

        await employeeTab.goto(invitationLink);

        // Step 9: Employee enters email and continues
        await employeeLoginPage.enterEmail(getUser('employee').email);
        await employeeLoginPage.clickContinue();
        await employeeLoginPage.enterOTP();

        // Step 10: Verify employee profile button/image
        const employeeProfile = employeeTab.getByRole('button', {
            name: /Profile and accounts/
        });

        await expect(employeeProfile).toBeVisible();

        // Step 11: Employee signs out
        await employeeProfile.click();

        await employeeTab.getByRole('button', {
            name: 'Sign out'
        }).click();

        await employeeContext.close();

        // Step 12: Manager signs out
        const managerProfile = page.getByRole('button', {
            name: /Profile and accounts/
        });

        await managerProfile.click();

        await page.getByRole('button', {
            name: 'Sign out'
        }).click();

        // Step 13: Manager logs in again
        await loginPage.openLoginPage();
        await loginPage.enterEmail(getUser('manager').email);
        await loginPage.clickContinue();
        await loginPage.enterOTP();

        await page.getByRole('button', {
            name: applicationData.property.name
        }).click();

        // Step 14: Verify Disconnect button is available again
        await employeePage.openEmployees();
        await employeePage.selectEmployee();

        await employeePage.verifyDisconnectButton();

    });

});
