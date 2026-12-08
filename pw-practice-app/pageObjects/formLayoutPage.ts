import { Page, Locator } from '@playwright/test'
import { HelperBase } from './helperBase'

export class FormLayoutPage extends HelperBase {


    readonly usingByformGrid: Locator
    readonly formlayoutEmail: Locator
    readonly formlayoutPassword: Locator
    readonly formlayoutRadionBtn: Locator
    readonly formlayoutSignIn: Locator
    readonly usingInlineform: Locator
    readonly usingInlineformName: Locator
    readonly usingInlineformEmail: Locator
    readonly usingInlineformRemindme: Locator
    readonly usingInlineformSubmit: Locator



    constructor(page: Page) {
        super(page)
        this.usingByformGrid = this.page.locator('nb-card', { hasText: 'Using the Grid' })
        this.usingInlineform = this.page.locator('nb-card', { hasText: 'Inline form' })
        this.formlayoutEmail = this.usingByformGrid.getByRole('textbox', { name: 'Email' })
        this.formlayoutPassword = this.usingByformGrid.getByRole('textbox', { name: 'Password' })
        this.formlayoutRadionBtn = this.usingByformGrid.getByRole('radio', { name: 'Option 1' })
        this.formlayoutSignIn = this.usingByformGrid.getByRole('button', { name: 'Sign in' })
        this.usingInlineformName = this.usingInlineform.getByPlaceholder('Jane Doe')
        this.usingInlineformEmail = this.usingInlineform.getByPlaceholder('Email')
        this.usingInlineformRemindme = this.usingInlineform.getByRole('checkbox')
        this.usingInlineformSubmit = this.usingInlineform.getByRole('button', { name: 'Submit' })

    }

    async LoginToFormGridWithUserNameANdPassword(Email: string, Password: string, optionName: string) {

        await this.formlayoutEmail.fill(Email)
        await this.formlayoutPassword.fill(Password)
        await this.usingByformGrid.getByRole('radio', { name: optionName }).check({ force: true })
        await this.formlayoutSignIn.click()
        // this.waitForNunberOfSeconds(2)

    }

    async usingInlineformSubmitDetails(Name: string, Email: string, remindme: boolean) {

        await this.usingInlineformName.fill(Name)
        await this.usingInlineformEmail.fill(Email)
        if (remindme)
            await this.usingInlineformRemindme.check({ force: true })

        await this.usingInlineformSubmit.click()

    }
}


