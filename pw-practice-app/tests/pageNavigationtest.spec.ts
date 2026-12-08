import { test, expect } from '@playwright/test'
import { PageManager } from '../pageObjects/pageManager'


test.beforeEach(async ({ page }) => {
    await page.goto("/")
})

test(`navigate from home page`, async ({ page }) => {
    const pm = new PageManager(page)
    await pm.onnavigatePage().formLayoutOption()
    await pm.onnavigatePage().datepickerOption()
    await pm.onnavigatePage().smartTableOPtion()
    await pm.onnavigatePage().tooltipsOption()
    await pm.onnavigatePage().tosterOPtion()

})

test(`FormLayout login with username and password`, async ({ page }) => {

    const pm = new PageManager(page)
    await pm.onnavigatePage().formLayoutOption()
    await pm.onFormLayoutPage().LoginToFormGridWithUserNameANdPassword('test@test.com', 'password123', 'Option 1')


})

test(`Inline form's submits details`, async ({ page }) => {
    const pm = new PageManager(page)

    await pm.onnavigatePage().formLayoutOption()
    await pm.onFormLayoutPage().usingInlineformSubmitDetails('jon smit', 'jonsmit@test.cpm', true)

})


test(`DatePicker verification `, async ({ page }) => {

     const pm = new PageManager(page)
    await pm.onDatePickerPage().selectCommanDatePickerDateFromToday(10)
    //await pm.onDatePickerPage().selectDatepickerWithRangeFromToday(10,15)

})