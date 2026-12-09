import { test, expect } from '@playwright/test'
import { delay } from 'rxjs/operators'

test.beforeEach(async ({ page }) => {
    await page.goto("/")

})




test.describe("form layouts", () => {

    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms', { exact: true }).click();
        await page.getByText('Form Layouts', { exact: true }).click();
    })

    test('Input field valications', async ({ page }) => {

        const usingGridEmailtextbox = page.locator('nb-card', { hasText: 'Using the Grid' })
            .getByRole('textbox', { name: 'Email' });
        await usingGridEmailtextbox.fill('test@test.com')
        await usingGridEmailtextbox.clear()
        await usingGridEmailtextbox.pressSequentially('test2@test.com', { delay: 200 })
        const inputValue = await usingGridEmailtextbox.inputValue()
        expect(inputValue).toEqual('test2@test.com')
        await expect(usingGridEmailtextbox).toHaveValue('test2@test.com')

    })

    test('Radio button', async ({ page }) => {

        const usingGridForm = page.locator('nb-card', { hasText: 'Using the Grid' })
        await usingGridForm.getByLabel('Option 1').check({ force: true })
        await usingGridForm.getByRole('radio', { name: 'Option 1' }).check({ force: true })

        const radiStatus = usingGridForm.getByRole('radio', { name: 'Option 1' }).isChecked()
        expect(radiStatus).toBeTruthy()
        expect(await usingGridForm.getByRole('radio', { name: 'Option 2' }).isChecked()).toBeFalsy()
        expect(await usingGridForm.getByRole('radio', { name: 'Option 1' }).isChecked()).toBeTruthy()

    })
})


test('Check boxes', async ({ page }) => {

    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
    await page.getByRole('link', { name: 'Toastr' }).click()
    await page.getByRole('checkbox', { name: 'Hide on click' }).uncheck({ force: true })
    await page.getByRole('checkbox', { name: 'Prevent arising of duplicate toast' }).check({ force: true })

    const checkboxs = page.getByRole('checkbox')

    //creating array of all checkbox and iterate over for loop
    for (const checkbox of await checkboxs.all()) {
        // await checkbox.check({ force: true })
        // expect(await checkbox.isChecked()).toBeTruthy()
        await checkbox.uncheck({ force: true })
        expect(await checkbox.isChecked()).toBeFalsy()
    }
})


test('list values validation', async ({ page }) => {

    const dropdownMenu = page.locator('ngx-header nb-select')
    await dropdownMenu.click()

    page.getByRole('list')  //when the list has UL tags
    page.getByRole('listitem') //when the list has LI tags

    const listOPtion = page.locator('nb-option-list nb-option')
    expect(await listOPtion.allTextContents()).toContain(" Dark")
    await expect(listOPtion).toHaveText([" Light", " Dark", " Cosmic", " Corporate"])

    await listOPtion.filter({ hasText: ' Dark' }).click()
    const colheader = page.locator('nb-layout-header')
    await expect(colheader).toHaveCSS('background-color', 'rgb(34, 43, 69)')


    const colors: Record<" Light" | " Dark" | " Cosmic" | " Corporate", string> = {
        " Light": "rgb(255, 255, 255)",
        " Dark": "rgb(34, 43, 69)",
        " Cosmic": "rgb(50, 50, 89)",
        " Corporate": "rgb(255, 255, 255)"
    }

    for (const col of Object.keys(colors) as Array<keyof typeof colors>) {
        await dropdownMenu.click()
        await listOPtion.filter({ hasText: col }).click()
        await expect(colheader).toHaveCSS('background-color', colors[col])
    }
})


test('tooltips', async ({ page }) => {

    //nb-tooltip
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()

    const tooltipCart = page.locator('nb-card', { hasText: 'Tooltip Placements' })
    await tooltipCart.getByRole('button', { name: "Top" }).hover()

    const tooltipcontent = await page.locator('nb-tooltip').textContent()
    console.log(tooltipcontent)
    expect(tooltipcontent).toEqual('This is a tooltip')

})


test('Popup handlers', async ({ page }) => {


    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()


    page.on('dialog', dailog => {
        console.log(dailog.message())
        expect(dailog.message()).toEqual('Are you sure you want to delete?')
        dailog.dismiss()
    })

    const smartTable = page.locator('nb-card', { hasText: 'Smart Table' });
    // Find row containing email
    const row = smartTable.locator('tbody tr', { hasText: 'mdo@gmail.com' });

    // Click delete icon in that row
    await row.locator('.nb-trash').click();


})



test('Webtable handlers', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    const targetedRow = page.getByRole('row', { name: 'mdo@gmail.com' })
    await targetedRow.locator('.nb-edit').click()

    await page.locator('input-editor').getByPlaceholder('Age').clear()
    await page.locator('input-editor').getByPlaceholder('Age').fill('35')
    await page.locator('.nb-checkmark').click()

    // get the based on any sepefic values of the rows
    await page.locator('.ng2-smart-pagination-nav').getByText('2').click()
    const targetedRowId = page.getByRole('row', { name: '11' }).filter({ has: page.locator('td').nth(1).getByText('11') })
    await targetedRowId.locator('.nb-edit').click()
    await page.locator('input-editor').getByPlaceholder('E-mail').clear()
    await page.locator('input-editor').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('.nb-checkmark').click()
    await expect(targetedRowId.locator('td').nth(5)).toHaveText('test@test.com')

    //3- test filter on table data

    const ages = ["20", "30", "40", "43", "200"]

    for (let age of ages) {
        await page.locator('input-filter').getByPlaceholder('Age').clear()
        await page.locator('input-filter').getByPlaceholder('Age').fill(age)
        await page.waitForTimeout(500)
        const rows = page.locator('tbody tr');
        

        // ✅ Get full table text
        const tableText = (await page.locator('table').textContent()) ?? '';

        if (tableText.includes('No data found')) {

            // ✅ Empty state validation
            await expect(page.locator('table')).toContainText('No data found');

        } else {

            const rowCount = await rows.count();
            for (let i = 0; i < rowCount; i++) {
                const cellValue = (await rows.nth(i).locator('td').last().textContent()) ?? '';
                expect(cellValue.trim()).toBe(age);
            }
        }
    }

})


test('DatePicker handlers 2', async ({ page }) => {

    await page.getByText('Forms').click();
    await page.getByText('Datepicker').click();

    const calendarInput = page.getByPlaceholder('Form Picker');
    await calendarInput.click();

    // ✅ Prepare dynamic date
    const date = new Date();
    date.setDate(date.getDate() + 7);

    const expectedDate = date.getDate().toString();
    const expectedMonthShort = date.toLocaleString('en-US', { month: 'short' });
    const expectedMonthLong = date.toLocaleString('en-US', { month: 'long' });
    const expectedYear = date.getFullYear();

    const expectedValue = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;
    const expectedMonthYear = `${expectedMonthLong} ${expectedYear}`;

    // ✅ Navigate to correct month
    let calendarHeader = (await page.locator('nb-calendar-view-mode').textContent()) ?? '';

    while (!calendarHeader.includes(expectedMonthYear)) {
        await page.locator('[data-name="chevron-right"]').click();
        await page.waitForTimeout(200); // small sync wait
        calendarHeader = (await page.locator('nb-calendar-view-mode').textContent()) ?? '';
    }

    // ✅ Select correct date (dynamic & stable)
    await page.locator('nb-calendar-day-cell').getByText(expectedDate, { exact: true }).nth(0).click();

    // ✅ Validate input value
    await expect(calendarInput).toHaveValue(expectedValue);
});




test('slider demo' , async ({page})=>{

    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate(node=>{
        node.setAttribute('cx','232.630')
        node.setAttribute('cy','232.630')
    })
    await tempGauge.click()

    //Mouse movement
        const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        await tempBox.scrollIntoViewIfNeeded()
        const box = await tempBox.boundingBox()
        if (!box) throw new Error('Unable to get bounding box for temperature dragger')
        const x = box.x + box.width / 2
        const y = box.y + box.height / 2

        await page.mouse.move(x,y)
        await page.mouse.down()

        await page.mouse.move(x+100,y)
        await page.mouse.move(x+100,y+100)
        await page.mouse.up()
        await expect(tempBox).toContainText('30')
})

