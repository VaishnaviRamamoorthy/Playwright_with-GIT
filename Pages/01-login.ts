/* Actions performed for a login page
1, Launch Browser
2. Loading url
3. Click Login Button */

import { Page } from "@playwright/test"

export class LoginPage {

   page:Page // globale varibae // property


       constructor(Localpage:Page){ //here Lpage will capture/hold the value of page fixture

        //Page os the type of page fixture
        this.page=Localpage
    }


    async loadUrl(url: string) { // actionables
        await this.page.goto(url)


    }


    async enterCredentials() {
        await this.page.locator("#username").fill("demosalesmanager")
        await this.page.locator("#password").fill("crmsfa")

    }

    async clickLogin() {

        await this.page.locator(".decorativeSubmit").click()
    }


}



