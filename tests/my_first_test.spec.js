const { test, expect } = require ('@playwright/test')
// import { hello, helloworld } from './demo/hello'

// console.log(hello());
// console.log(helloworld());

test('My first test', async({page}) =>{
    await page.goto('https://www.google.com')
    await expect(page).toHaveTitle('Google')
})

