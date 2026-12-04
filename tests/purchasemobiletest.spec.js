import {test,expect} from '@playwright/test'
import {Login} from '../pages/loginpage'
import { Productpurchase } from '../pages/purchasemobilepage'
import data1 from '../utils/purchasecredential.json' with {type:'json'}
import data from '../utils/logincredential.json'with {type:'json'}



test('purchase mobile',async({page})=>{

    const username=data.validusername
    const password=data.validpassword
    const name=data1.name
    const country=data1.country
    const city=data1.city
    const card=data1.card
    const month=data1.month
    const year=data1.year

const login=new Login(page)
const purchasemob=new Productpurchase(page)
   await purchasemob.navigatetoapp()
   await login.logindetails(username,password)
   await  login.loginclick()
   await purchasemob.phoneselect()
   await purchasemob.addtocart()
   await purchasemob.assertiontoclickok()
   await purchasemob.clickcart()
   await purchasemob.placeorderclick()
   await purchasemob.purchasedetails(name,country,city,card,month,year)
   await purchasemob.assertionthanku()



    
    

})