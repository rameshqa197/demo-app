import { test as base } from '@playwright/test'
import { PageManager } from '../pw-practice-app/pageObjects/pageManager'


export type TestOPtions = {
    globalQaUrl: string
    formLayoutPage: string
    pageManager: PageManager
}

export const test = base.extend<TestOPtions>({

    globalQaUrl: ['', { option: true }],

    formLayoutPage: async ({ page }, use) => {
        await page.goto("/")
        await page.getByText('Forms', { exact: true }).click();
        await page.getByText('Form Layouts', { exact: true }).click();
        await  use('')
        console.log("Tear down !!")

    },

    pageManager : async({page,formLayoutPage},use)=>{
        const pm =new PageManager(page)
        await use(pm)
    }

})