import { WelcomePage } from "./02-welcomePage";

export class HomePage extends WelcomePage{

async clickAccounts(){

    await this.page.locator('//a[text()="Accounts"]').click()
}

}