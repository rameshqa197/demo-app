
import { Page, Locator, expect } from '@playwright/test'

export class HelperBase {

    readonly page: Page

    constructor(page: Page) {

        this.page = page
    }


    async waitForNunberOfSeconds(noOfSecond: number) {
        this.page.waitForTimeout(noOfSecond * 1000)
    }

}