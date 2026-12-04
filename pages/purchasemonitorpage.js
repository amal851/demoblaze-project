import {expect} from '@playwright/test'
export class Monitorpurchase{
    constructor(page){
        this.page=page
        this.categories=page.locator('//a[text()="CATEGORIES"]')
       this.monitors=page.locator('//a[text()="Monitors"]')
        this.selectmonitor=page.locator('//a[text()="Apple monitor 24"]')
        this.addcartmonitor=page.locator('//a[text()="Add to cart"]')
        this.cartclick=page.locator('//a[@id="cartur"]')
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
    await this.page.goto('https://www.demoblaze.com/')
}
async clickcategory(){
    await this.categories.click()
}
    async monitorclick(){
        await this.monitors.click()
    }
    async monitorselect(){
        await this.selectmonitor.click()
    }

    async add(){
        await this.addcartmonitor.click()
    }
    async assertiontopro(){
        await this.page.on('dialog',async dialogue=>{
            expect(dialogue(message)).toBe('Product added.')
dialogue.accept()
        })
    }

    async cartcl(){
        await this.cartclick.click()
    }

    async orderplace(){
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

async  assertion2(){
   await expect (this.page.getByText('Thank you for your purchase!')).toBeVisible()

}

}