
import { expect } from '@playwright/test'
import {test} from '../test-Options'




test('Drag and drop demo', async ({ page, globalQaUrl}) => {


    await page.goto(globalQaUrl)
    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
    await frame.locator('li',{hasText :'High Tatras 2'}).dragTo(frame.locator('#trash'))


    //more preces
    await frame.locator('li',{hasText :'High Tatras 4'}).hover()
    await page.mouse.down()
    await frame.locator('#trash').hover()
    await page.mouse.up()
    const data = frame.locator('#trash li h5').allTextContents()
    console.log(data)
    await expect(frame.locator('#trash li h5')).toHaveText(["High Tatras 2","High Tatras 4"])
})