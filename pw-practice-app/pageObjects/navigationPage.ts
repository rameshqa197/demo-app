import { Locator,Page } from "@playwright/test";

export class NavigationPage {

    readonly page: Page
    readonly formLayoutMenuItem : Locator
    readonly datepickerMenuItem : Locator
    readonly smartTableMenuItem :Locator
    readonly tooltipMenuItem :Locator
    readonly tosterMenuItem :Locator


    constructor(page: Page) {
        this.page = page;
        this.formLayoutMenuItem = this.page.getByText('Form Layouts', { exact: true })
        this.datepickerMenuItem =this.page.getByText('Datepicker')
        this.smartTableMenuItem = this.page.getByText('Smart Table')
        this.tooltipMenuItem = this.page.getByText('Tooltip')
        this.tosterMenuItem = this.page.getByText('Toastr')
        
    }

    async formLayoutOption() {
        await this.selectGroupMenuItem('Forms')
        await this.formLayoutMenuItem.click();
    }

    async datepickerOption() {
        await this.selectGroupMenuItem('Forms')
        await this.datepickerMenuItem.click();
    }

    async smartTableOPtion() {

        await this.selectGroupMenuItem('Tables & Data')
        await this.smartTableMenuItem.click()
    }

    async tooltipsOption() {
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.tooltipMenuItem.click()
    }

    async tosterOPtion() {
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.tosterMenuItem.click()
    }

    private async selectGroupMenuItem(groupItemTitle: string) {
        const groupMenuItem = this.page.getByTitle(groupItemTitle)
        const expendedState = await groupMenuItem.getAttribute('aria-expanded')
        if (expendedState == 'false') {
            await groupMenuItem.click()
        }
    }
}