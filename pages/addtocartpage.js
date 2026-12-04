import {expect} from '@playwright/test'
 export class Product{
constructor(page){
    this.page=page
    this.product=page.locator('//a[text()="Samsung galaxy s6"]')
    this.addcart=page.locator('//a[text()="Add to cart"]')
}

async navigatetoapp(){
await this.page.goto('https://www.demoblaze.com/')
}


async clickproduct(){
    await this.product.click()
}
async addtocart(){
    await this.addcart.click()
}

async assertiontoaddcartproduct(){
    await this.page.on('dialog', async dialogue=>{
expect (dialogue.message()).toBe('Product added.') 
await dialogue.accept()
   })
}
 }