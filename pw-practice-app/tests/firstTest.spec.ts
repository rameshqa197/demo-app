

import { test, expect } from '@playwright/test'


test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await page.getByText('Forms', { exact: true }).click();
    await page.getByText('Form Layouts', { exact: true }).click();
})
test('Basic locator script test', async ({ page }) => {

    page.locator('input')   //Locate element by tag name
    await page.locator('#inputEmail1').click() //locsate the web element by id
    page.locator('.shape-data')    //locate the element by class name
    await page.getByPlaceholder('Email').first().click()
    await page.locator('[placeholder="Email"]').first().click()
    await page.locator("input[type='email'][id='inputEmail1'][placeholder='Email']").click()
    await page.locator("//*[@id='inputEmail1']").click()


    //Locating the element by partial text matching
    await page.locator(':text("Emai")').first().click()
    //Locating the element by exact text matching
    await page.locator(':text-is("Email")').first().click();
    await page.locator('label:has-text("Email")').first().click()
    await page.locator('label').filter({ hasText: 'Email' }).first().click()
    await page.locator(':has-text("Email")')
})


test('User facing locator', async ({ page }) => {

    await page.getByRole('textbox', { name: 'Email', exact: true }).first().click()
    await page.getByRole('button', { name: 'Sign in', exact: true }).first().click()
    await page.getByLabel('Email').first().click()
    await page.getByPlaceholder('Password').first().click()
    await page.getByText('Using the Grid').click()

    await page.getByTitle('Modal & Overlays').click()
    await page.getByRole('link', { name: 'Modal & Overlays' }).click()
    await page.getByText('Modal & Overlays', { exact: true }).click()
    await page.locator('a:has-text("Modal & Overlays")').click()
    await page.locator('a').filter({ hasText: 'Modal & Overlays' }).click()


})

test('Locationg element by child', async ({ page }) => {

    await page.locator('nb-card nb-radio:has-text("Option 1")').click();
    await page.locator('nb-card').locator('nb-radio').locator(':has-text("Option 2")').first().click();
    await page.locator('nb-card').locator('nb-card-body').getByRole('button', { name: 'Sign in', exact: true }).first().click()

})

test('Locating the element usig parent location element', async ({ page }) => {

    await page.locator('nb-card', { hasText: "Using the Grid" }).getByRole('textbox', { name: 'Email' }).click()
    await page.locator('nb-card', { has: page.locator('#inputEmail1') }).getByRole('textbox', { name: 'Password' }).click()

    await page.locator('nb-card').filter({ hasText: "Basic form" }).getByRole('textbox', { name: 'Email' }).click();
    await page.locator('nb-card').filter({ has: page.locator('#inputEmail1') }).getByRole('textbox', { name: 'Password' }).click()

    await page.locator('nb-card').filter({ has: page.locator('nb-checkbox') }).filter({ hasText: 'Sign in' })
        .getByRole('textbox', { name: 'Email' }).click();
})


test('Reusing the locator in test', async ({ page }) => {

    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" })
    const emailField = basicForm.getByRole('textbox', { name: 'Email' })
    await emailField.fill('test@test.com')
    await basicForm.getByRole('textbox', { name: 'Password' }).fill('Welcomme123')
    await basicForm.getByRole('button', { name: 'Submit' }).click()
    await basicForm.locator('nb-checkbox').click()
    await expect(emailField).toHaveValue('test@test.com')


})


test('Extracting values', async ({ page }) => {

    //To get single text values
    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" })
    const emailField = basicForm.getByRole('textbox', { name: 'Email' })
    const buttonName = await basicForm.getByRole('button').textContent()
    expect(buttonName).toEqual('Submit')

    //To get all values of the respective locator like radio , dropdown
    const allRadioBuutonLables = await page.locator('nb-radio').allTextContents();
    expect(allRadioBuutonLables).toContain('Option 1')

    // to get values from input field
    await emailField.fill('test@test.com')
    const emailFiledValue = await emailField.inputValue()
    expect(emailFiledValue).toEqual('test@test.com')

    //to get and verify attributes values
    const placeHolderValue = await emailField.getAttribute('placeholder')
    expect(placeHolderValue).toEqual('Email')
})


test(' Assertions' , async({page})=>{

    //General assertion
    const basicFormBtn = page.locator('nb-card').filter({ hasText: "Basic form" }).locator('button')
    const textcontent = await basicFormBtn.textContent()
    expect(textcontent).toEqual('Submit')

    //locator assestions

    await expect(basicFormBtn).toHaveText('Submit')

    //Soft Assertion
    await expect.soft(basicFormBtn).toHaveText('Submit')

    await basicFormBtn.click()

})