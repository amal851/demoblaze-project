import {test,expect} from '@playwright/test'

import { Login } from '../pages/loginpage'
import data from '../utils/logincredential.json'with {type:'json'}

test('with valid credentials',async({page})=>{
const usernamevalue=data.validusername
const passwordvalue=data.validpassword
const login=new Login(page)
await login.navigatetoapp()
await login.logindetails(usernamevalue,passwordvalue)
await login.loginclick()

const result=await login.assertion1()
console.log(result)

})

test.only('login with valid username and invalid password',async({page})=>{
    const usernamevalue=data.invalidusername
    const passwordvalue=data.validpassword
    const login =new Login(page)
    await login.navigatetoapp()
    await login.logindetails(usernamevalue,passwordvalue)
    await login.assertion2()
} )

test('valid username and invalid password',async({page})=>{
    const login=new Login(page)
    const usernamevalue=data.validusername
    const passwordvalue=data.invalidpassword
    await login.navigatetoapp()
    await login.logindetails(usernamevalue,passwordvalue)
    await login.assertion3()

})

test('invalid username and invalid password',async({page})=>{
    const login=new Login(page)
    const usernamevalue=data.invalidusername
    const passwordvalue=data.invalidpassword
    await login.navigatetoapp()
    await login.logindetails(usernamevalue,passwordvalue)
    await login.assertion4()
})




