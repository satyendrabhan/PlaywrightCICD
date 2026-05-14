const {test, expect} = require('@playwright/test')

test('Locators', async({page})=>{
    await page.goto('https://www.demoblaze.com/')
    await page.locator('id =login2').click() // By using property
    await page.locator('#loginusername').fill('satyendrabhan90')
    await page.locator('input[id="loginpassword"]').fill('Sandy@90')
    await page.getByRole('button',{name:'Log in'}).click()  
    const logOut =await page.locator('//a[@id="logout2"]') 
    await expect(logOut).toBeVisible()
    await page.pause()

})