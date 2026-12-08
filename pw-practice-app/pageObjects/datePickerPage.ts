import { Page, Locator, expect } from '@playwright/test'
import { HelperBase } from './helperBase';

export class DatePickerPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }

    async selectCommanDatePickerDateFromToday(numbetOfDaysFromToday: number) {

        await this.page.getByText('Forms').click();
        await this.page.getByText('Datepicker').click();

        const calendarInput = this.page.getByPlaceholder('Form Picker');
        await calendarInput.click();
        const expectedValue = await this.selectDateInTHeCalender(numbetOfDaysFromToday)

        // ✅ Validate input value
        await expect(calendarInput).toHaveValue(expectedValue);
        this.waitForNunberOfSeconds(2);
    }

    async selectDatepickerWithRangeFromToday(startDateFromToday: number, EndDateFromToday: number) {
        await this.page.getByText('Forms').click();
        await this.page.getByText('Datepicker').click();

        const calendarInput = this.page.getByPlaceholder('Range Picker')
        await calendarInput.click();
        const expectedDateFromStart = await this.selectDateInTHeCalender(startDateFromToday)
        const expectedDateFromEnd = await this.selectDateInTHeCalender(EndDateFromToday)

        const expectedValue = `${expectedDateFromStart} - ${expectedDateFromEnd}`
        // ✅ Validate input value
        await expect(calendarInput).toHaveValue(expectedValue);
    }


    private async selectDateInTHeCalender(numbetOfDaysFromToday: number) {

        // ✅ Prepare dynamic date
        const date = new Date();
        date.setDate(date.getDate() + numbetOfDaysFromToday);

        const expectedDate = date.getDate().toString();
        const expectedMonthShort = date.toLocaleString('en-US', { month: 'short' });
        const expectedMonthLong = date.toLocaleString('en-US', { month: 'long' });
        const expectedYear = date.getFullYear();

        const expectedValue = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;
        const expectedMonthYear = `${expectedMonthLong} ${expectedYear}`;

        // ✅ Navigate to correct month
        let calendarHeader = (await this.page.locator('nb-calendar-view-mode').textContent()) ?? '';

        while (!calendarHeader.includes(expectedMonthYear)) {
            await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click();
            await this.page.waitForTimeout(200); // small sync wait
            calendarHeader = (await this.page.locator('nb-calendar-view-mode').textContent()) ?? '';
        }

        // ✅ Select correct date (dynamic & stable)
        await this.page.locator('nb-calendar-day-cell').getByText(expectedDate, { exact: true }).nth(0).click();
        return expectedValue;


    }
}