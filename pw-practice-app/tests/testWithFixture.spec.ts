import { test } from '../test-Options'


test(`FormLayout login with username and password`, async ({ pageManager}) => {

    await pageManager.onFormLayoutPage().LoginToFormGridWithUserNameANdPassword('test@test.com', 'password123', 'Option 1')


})

test(`Inline form's submits details`, async ({pageManager}) => {

    await pageManager.onFormLayoutPage().usingInlineformSubmitDetails('jon smit', 'jonsmit@test.cpm', true)

})
