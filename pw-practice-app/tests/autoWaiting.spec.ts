
import { test, expect } from '@playwright/test'


test.beforeEach(async ({ page },testinfo) => {

    testinfo.setTimeout(testinfo.timeout + 2000) //its increate default timeout with 2 more second
    await page.goto('http://uitestingplayground.com/ajax')
    await page.getByText('Button Triggering AJAX Request', { exact: true }).click();

})

test('Auto Waiting', async ({ page }) => {

    const sucessBtn = await page.locator('.bg-success')
    //await sucessBtn.click()

    // const textData = await sucessBtn.textContent()
    // expect(textData).toContain('Data loaded with AJAX get request.')

    //allTextContents - not supporting auto waiting concepts , so first attached the locator and then asset the same
    // await sucessBtn.waitFor({state : 'attached'}) 
    // const textData = await sucessBtn.allTextContents()   
    // expect(textData).toContain('Data loaded with AJAX get request.')


    //Assetion default timeout is 5 Second and adding timeout to attched the locator and then assert the elements
    await expect(sucessBtn).toHaveText('Data loaded with AJAX get request.', { timeout: 20000 })

})


test('Alternative waits', async ({ page }) => {

    const sucessBtn = await page.locator('.bg-success')
    //___wait for element to be load
    //await page.waitForSelector('.bg-success')

    //__wait for particular api responses
    //await page.waitForResponse('http://uitestingplayground.com/ajaxdata')

    //___wait for network calls to be completed (not recoomended)
    await page.waitForLoadState('networkidle')

    const textData = await sucessBtn.allTextContents()
    expect(textData).toContain('Data loaded with AJAX get request.')

})


test('Timesouts', async ({ page }) => {

    test.slow() //its increase 3 time timeouts
    const sucessBtn = await page.locator('.bg-success')
    await sucessBtn.click()
})



