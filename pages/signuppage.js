import{expect} from '@playwright/test'
export class Signup{
    constructor (page){
        this.page=page
        this.signup=page.locator('#signin2')
        this.username=page.locator('#sign-username')
        this.password=page.locator('#sign-password')
        this.signup2=page.locator('//button[text()="Sign up"]')
        this.closebutton=page.locator('#signInModal').getByText('Close')
    }
    async navigatetoapp(){
        await this.page.goto('https://www.demoblaze.com/')
    }

    async signupdetails(usernamevalue,passwordvalue){
        await this.signup.click()
        await this.username.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        await this.signup2.click()
    }

    async signupdetailclose(usernamevalue,passwordvalue){
      await this.signup.click()
      await this.username.fill(usernamevalue)
      await this.password.fill(passwordvalue)
      await this.closebutton.click()
    }


    async assertionalert(){
        await this.page.on('dialog',async dialogue=>{
            expect(dialogue(message)).toBe('Sign up successful')
            await dialogue.accept()
        })
    }

    async assertionclose(){
        await expect(this.page).toHaveURL('https://www.demoblaze.com/')
    }



}