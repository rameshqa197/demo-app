import { Page, Locator, expect } from '@playwright/test'
import { NavigationPage } from '../pageObjects/navigationPage'
import { FormLayoutPage } from '../pageObjects/formLayoutPage'
import { DatePickerPage } from '../pageObjects/datePickerPage'
import { HelperBase } from '../pageObjects/helperBase'

export class PageManager {
    
    private readonly page: Page
    private readonly navigationPage: NavigationPage
    private readonly formLayoutPage: FormLayoutPage
    private readonly datePickerPage: DatePickerPage
    private readonly helperBase: HelperBase

    constructor(page: Page) {
        this.page = page
        this.navigationPage = new NavigationPage(this.page)
        this.formLayoutPage = new FormLayoutPage(this.page)
        this.datePickerPage = new DatePickerPage(this.page)
        this.helperBase = new HelperBase(this.page)

    }

    onnavigatePage() {
        return this.navigationPage
    }

    onFormLayoutPage() {
        return this.formLayoutPage
    }

    onDatePickerPage() {
        return this.datePickerPage
    }

    onHelperBase() {
        return this.helperBase
    }


}