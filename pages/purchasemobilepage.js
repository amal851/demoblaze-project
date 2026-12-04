
import {expect} from '@playwright/test'
export class Productpurchase{
    constructor(page){
        this.page=page
        this.phoneselect1=page.locator('//a[text()="Samsung galaxy s6"]')
        this.addtocart1=page.locator('//a[text()="Add to cart"]')
        this.cart=page.locator('//a[@id="cartur"]')
          this.placeorder=page.locator('//button[text()="Place Order"]')
         this.name=page.locator('//input[@id="name"]')
          this.country=page.locator('//input[@id="country"]')
this.city=page.locator('//input[@id="city"]')
this.card=page.locator('//input[@id="card"]')
this.month=page.locator('//input[@id="month"]')
this.year=page.locator('//input[@id="year"]')
this.purchase=page.locator('//button[text()="Purchase"]')

    }

    async navigatetoapp(){
        await this.page.goto('https://www.demoblaze.com')
    }

    async phoneselect(){
        await this.phoneselect1.click()
    }

    async addtocart(){
        await this.addtocart1.click()
    }

    async assertiontoclickok(){
        
      await   this.page.on('dialog',async dialogue=>{
        expect(dialogue(message)).toBe('Product added.')
        dialogue.accept()

        })
    }
    async  clickcart(){
        await this.cart.click()

    }
    async placeorderclick(){
        await this.placeorder.click()
    }
    async purchasedetails(name,country,city,card,month,year){
        await this.name.fill(name)
            await this.country.fill(country)
            await this.city.fill(city)
            await this.card.fill(card)
            await this.month.fill(month)
            await this.year.fill(year)
            await this.purchase.click()
        
    }
    async assertionthanku(){
        await expect(this.page.getByText('Thank you for your purchase!')).toBeVisible()
    }

}