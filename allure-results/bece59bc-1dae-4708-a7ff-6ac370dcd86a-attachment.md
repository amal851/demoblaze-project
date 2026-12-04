# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logintest.spec.js >> login with valid username and invalid password
- Location: tests\logintest.spec.js:16:6

# Error details

```
TypeError: Cannot read properties of undefined (reading 'login')
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | import { Login } from '../pages/loginpage'
  4  | import data from '../utils/logincredential.json'with {type:'json'}
  5  | 
  6  | test('with valid credentials',async({page})=>{
  7  | const usernamevalue=data.validusername
  8  | const passwordvalue=data.validpassword
  9  | const login=new Login(page)
  10 | await login.navigatetoapp()
  11 | await login.logindetails(usernamevalue,passwordvalue)
  12 | await login.assertion1()
  13 | 
  14 | })
  15 | 
  16 | test.only('login with valid username and invalid password',async({page})=>{
  17 |     const usernamevalue=data.invalidusername
  18 |     const passwordvalue=data.validpassword
  19 |     const login =new Login(page)
> 20 |     await this.login.navigatetoapp()
     |                ^ TypeError: Cannot read properties of undefined (reading 'login')
  21 |     await this.login.logindetails()
  22 |     await this.login.assertion2()
  23 | } )
  24 | 
  25 | 
  26 | 
  27 | 
  28 | 
```