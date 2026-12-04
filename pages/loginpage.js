import{expect} from '@playwright/test'
export  class Login{
    constructor(page){
    this.page=page
    this.login=page.locator('#login2')
    this.username=page.locator('#loginusername')
    this.password=page.locator('#loginpassword')
    this.login1=page.locator('//button[text()="Log in"]')

}
async navigatetoapp(){
    await this.page.goto('https://www.demoblaze.com/')
}

async logindetails(usernamevalue,passwordvalue){
await this.login.click()
await this.username.fill(usernamevalue)
await this.password.fill(passwordvalue)


}
async loginclick(){
    await this.login1.click()
}

async assertion1(){
   await expect(this.page).toHaveURL('https://www.demoblaze.com')
}
 
async assertion2(){
    await this.page.on('dialog',async dialogue=>{
expect(dialogue.message()).toBe('User does not exist.')
await dialogue.accept()
    })
    
}

async assertion3(){
    await this.page.on('dialog',async dialogue=>{
expect(dialogue.message()).toBe('Wrong password.')
await dialogue.accept()
    })

}

async assertion4(){
    await this.page.on('dialog',async dialogue=>{
        expect(dialogue.message()).toBe('User does not exist')
    })
}
}