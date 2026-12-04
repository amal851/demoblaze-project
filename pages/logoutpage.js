import {expect} from '@playwright/test'
export class Logout{
    constructor (page){
        this.page=page
        this.out=page.locator('//a[@id="logout2"]')
    }
    async navigatetoapp(){
        await this.page.goto('https://www.demoblaze.com/')
    }

    async loout(){
        await this.out.click()
    }

    async assertionlogout(){
        await expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
    }
}