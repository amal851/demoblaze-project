# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logintest.spec.js >> with valid credentials
- Location: tests\logintest.spec.js:6:6

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.demoblaze.com/prod.html?idp_=6"
Received: "https://www.demoblaze.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.demoblaze.com/"

```

```yaml
- navigation:
  - link "PRODUCT STORE":
    - /url: index.html
    - img
    - text: PRODUCT STORE
  - list:
    - listitem:
      - link "Home (current)":
        - /url: index.html
    - listitem:
      - link "Contact":
        - /url: "#"
    - listitem:
      - link "About us":
        - /url: "#"
    - listitem:
      - link "Cart":
        - /url: cart.html
    - listitem:
      - link "Log in":
        - /url: "#"
    - listitem
    - listitem
    - listitem:
      - link "Sign up":
        - /url: "#"
  - list:
    - listitem
    - listitem
    - listitem
  - img "First slide"
  - button "Previous"
  - button "Next"
- link "CATEGORIES":
  - /url: ""
- link "Phones":
  - /url: "#"
- link "Laptops":
  - /url: "#"
- link "Monitors":
  - /url: "#"
- list:
  - listitem:
    - button "Previous"
  - listitem:
    - button "Next"
- heading "About Us" [level=4]
- paragraph: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
- heading "Get in Touch" [level=4]
- paragraph: "Address: 2390 El Camino Real"
- paragraph: "Phone: +440 123456"
- paragraph: "Email: demo@blazemeter.com"
- heading "PRODUCT STORE" [level=4]:
  - img
  - text: PRODUCT STORE
- contentinfo:
  - paragraph: Copyright © Product Store
```

# Test source

```ts
  1  | import{expect} from '@playwright/test'
  2  | export  class Login{
  3  |     constructor(page){
  4  |     this.page=page
  5  |     this.login=page.locator('#login2')
  6  |     this.username=page.locator('#loginusername')
  7  |     this.password=page.locator('#loginpassword')
  8  |     this.login1=page.locator('//button[text()="Log in"]')
  9  | 
  10 | }
  11 | async navigatetoapp(){
  12 |     await this.page.goto('https://www.demoblaze.com/')
  13 | }
  14 | 
  15 | async logindetails(usernamevalue,passwordvalue){
  16 | await this.login.click()
  17 | await this.username.fill(usernamevalue)
  18 | await this.password.fill(passwordvalue)
  19 | await this.login1.click()
  20 | 
  21 | }
  22 | 
  23 | async assertion1(){
> 24 |    await expect(this.page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=6')
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  25 | }
  26 |  
  27 | async assertion2(){
  28 |     await this.page.on('dialog',async dialogue=>{
  29 | expect(dialogue.message()).toBe('User does not exist.')
  30 | await dialogue.accept()
  31 |     })
  32 |     
  33 | }
  34 | 
  35 | async assertion3(){
  36 |     await this.page.on('dialog',async dialogue=>{
  37 | expect(dialogue.message()).toBe('Wrong password.')
  38 | await dialogue.accept()
  39 |     })
  40 | 
  41 | }
  42 | 
  43 | async assertion4(){
  44 |     await this.page.on('dialog',async dialogue=>{
  45 |         expect(dialogue.message()).toBe('User does not exist')
  46 |     })
  47 | }
  48 | }
```