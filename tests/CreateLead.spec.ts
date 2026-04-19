
import { test } from "@playwright/test";

import { LoginPage  } from "../Pages/01-login";
import { WelcomePage } from "../Pages/02-welcomePage";
import { HomePage } from "../Pages/03-homePage";
import { LeadPage } from "../Pages/04-leadPage";
import { CreateLeadPage } from "../Pages/05-createLeadPage";
import { ViewLeadPage } from "../Pages/06-viewLeadPage";

test(`Login Page using POM`,async ({page}) => {
    
const login = new LoginPage(page) // constructor // p2352434343
await login.loadUrl("https://leaftaps.com/opentaps/control/main")
await login.enterCredentials()
await login.clickLogin()

const wp = new WelcomePage(page)
await wp.clickCRM()

const hp = new HomePage(page)
await hp.clickLead()

const lp = new LeadPage(page)
await lp.clickCreateLead()

const clp = new CreateLeadPage(page)
await clp.enterMandatoryFields()
await clp.clickSubmit()

const vp = new ViewLeadPage(page)
await vp.getFirstName()


await page.waitForTimeout(3000)


})