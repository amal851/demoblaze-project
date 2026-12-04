import {test,expect} from '@playwright/test'
import { Signup } from '../pages/signuppage'
import data from '../utils/signupcredential.json'with {type:'json'}

test.only('signup enter data click signup', async({page})=>{
const signup=new Signup(page)
const usernamevalue=data.username
const passwordvalue=data.password
await signup.navigatetoapp()
await signup.signupdetails(usernamevalue,passwordvalue)
await signup.assertionalert()
    
})

test('sign up enter data close',async({page})=>{
    const signup1=new Signup(page)
    const usernamevalue=data.username
    const passwordvalue=data.password
    await signup1.navigatetoapp()
    await signup1.signupdetailclose(usernamevalue,passwordvalue)
    await signup1.assertionclose()
})