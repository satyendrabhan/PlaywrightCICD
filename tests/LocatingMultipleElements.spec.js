const {test, expect} = require('@playwright/test')

test('All Text Links', async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    const links = await page.$$('a')
    for (let link of links){
        const pageLink = await link.textContent()
        console.log(pageLink)
    }
})

test.only('Produnct Name', async({page})=>{
    //await page.goto('https://www.demoblaze.com/')
    const products = await page.$$("//div[@id='tbodyid']//h4/a")

    for (let product of products){
        const productName = await product.textContent()
        console.log(productName)
    }
})