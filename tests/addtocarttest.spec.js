import {test,expect} from '@playwright/test'
import { Login } from '../pages/loginpage'
import {Product} from '../pages/addtocartpage'
import data from '../utils/logincredential.json'with {type:'json'}

test ('Add the products to cart',async({page})=>{

    const username= data.validusername
    const password=data.validpassword
    const login=new Login(page)
    const product=new Product(page)
   await  product.navigatetoapp()
await login.logindetails(username,password)
await login.loginclick()
   await  product.clickproduct()
     await product.addtocart()
    await product.assertiontoaddcartproduct()
})







