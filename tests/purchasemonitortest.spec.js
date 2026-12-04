import{test,expect} from '@playwright/test'
import { Login } from '../pages/loginpage'
import {Monitorpurchase} from '../pages/purchasemonitorpage'
import data  from '../utils/logincredential.json'with{type:'json'}
import data1 from '../utils/purchasecredential.json'with{type:'json'}

test('purchase monitor',async ({page})=>{
    const username=data.validusername
    const password=data.validpassword
    const name=data1.name
    const country=data1.country
    const city=data1.city
    const card=data1.card
    const month=data1.month
    const year=data1.year
    const login= new Login(page)
    const purchasemonitor =new Monitorpurchase(page)
    await purchasemonitor.navigatetoapp()
await login.logindetails(username,password)
await login.loginclick()
await purchasemonitor.clickcategory()
await purchasemonitor.monitorclick()
await purchasemonitor.monitorselect()
await purchasemonitor.add()
await purchasemonitor.assertiontopro()
await purchasemonitor.cartcl()
await purchasemonitor.orderplace()
await purchasemonitor.purchasedetails(name,country,city,card,month,year)
await purchasemonitor.assertion2()


})

