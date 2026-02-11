import { Page, expect } from '@playwright/test';
export default class HomePage {
    private readonly serviceTitleSelector = 'service-title';

    constructor(private page: Page) {

    }

    async expectHomePageToBeVisible() {
        await expect(this.page.getByTitle(this.serviceTitleSelector)).toBeVisible({timeout: 15000});
    }
}