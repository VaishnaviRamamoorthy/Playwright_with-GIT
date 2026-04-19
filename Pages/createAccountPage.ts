import { accountPage } from "./04-AccountsPage";


export class createAccountPage extends accountPage{

  async enterAccountName()
  {
    await this.page.locator("#accountName").fill("TestLeaf_Playwright")
  }
  async clickCreateBtn()
  {
    await this.page.locator(".smallSubmit").click()
  }
}