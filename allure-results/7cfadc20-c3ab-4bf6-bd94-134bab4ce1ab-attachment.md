# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logintest.spec.js >> with valid credentials
- Location: tests\logintest.spec.js:6:6

# Error details

```
ReferenceError: Loginpage is not defined
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | import { Login } from '../pages/loginpage'
  4  | import data from '../utils/logincredential.json'with{type:'json'}
  5  | 
  6  | test.only('with valid credentials',async({page})=>{
  7  |     const usernamevalue=data.validusername
  8  | const passwordvalue=data.validpassword
> 9  | const login=new Loginpage(page)
     |             ^ ReferenceError: Loginpage is not defined
  10 | await login.navigatetoapp()
  11 | await login.logindetails()
  12 | await login.assertion1()
  13 | 
  14 | })
  15 | 
  16 | 
  17 | 
  18 | 
  19 | 
```