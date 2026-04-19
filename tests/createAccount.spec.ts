import { test } from '@playwright/test'

import { LoginPage } from "../Pages/01-login"
import { WelcomePage } from "../Pages/02-welcomePage"
import { HomePage } from "../Pages/03-homePage"
import { accountPage } from "../Pages/04-AccountsPage"
import { createAccountPage } from "../Pages/createAccountPage"

test("Create Acount", async ({ page }) => {

    const login = new LoginPage(page)
    await login.loadUrl("https://leaftaps.com/opentaps/control/main")
    await login.enterCredentials()
    await login.clickLogin()

    const wp = new WelcomePage(page)
    await wp.clickCRM()

    const hp = new HomePage(page)
    await hp.clickAccounts()
  
    const ap=new accountPage(page)
    await ap.clickCreateAccount()

    const ca=new createAccountPage(page)
    await ca.enterAccountName()
    await ca.clickCreateBtn()

})