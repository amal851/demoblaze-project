import{test,expect} from '@playwright/test'
import { Login} from '../pages/loginpage'
import { Logout} from '../pages/logoutpage'
import data from '../utils/logincredential.json'with {type:'json'}

test('logout the application',async({page})=>{
const username=data.validusername
const password=data.validpassword
   const login=new Login(page)
    const logout=new Logout(page)
await logout.navigatetoapp()
await login.logindetails(username,password)
await login.loginclick()
await logout.loout()
await logout.assertionlogout()
})
