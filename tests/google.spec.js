const {test, expect} = require('@playwright/test')

test('My First test', async({page})=>{
    await page.goto('https://www.google.com/')
    const url = await page.url()
    console.log('Title is '+url)
})