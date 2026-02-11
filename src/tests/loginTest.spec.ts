//Test script using Page Object Model (POM) design pattern

import { test } from '@playwright/test';
import LoginPage from '../pages/LoginPage';

test('tests', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername('challyukpai.325526c20263@agentforce.com');
    await loginPage.fillPassword('WelKome1#');

    const homePage = await loginPage.clickLoginButton();
    await homePage.expectHomePageToBeVisible();
});