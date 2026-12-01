// @ts-check
//small change, just to check validity of new github keys
import { test, expect } from '@playwright/test';
import { YourStorePage } from '../pages/your_store_page.ts';
import { SpecialOffersPage } from '../pages/special_offers_page.ts';
test.describe('Your Store Site', () => {
  test('has title', async ({ page }) => {
    const yourStorePage = new YourStorePage(page);
    await yourStorePage.gotoYourStorePage();
    await yourStorePage.expectToHaveTitle();
  });
  test('click special link and continue', async ({ page }) => {
    const yourStorePage = new YourStorePage(page); 
    const specialOffersPage = new SpecialOffersPage(page);
    await yourStorePage.gotoYourStorePage();
    await yourStorePage.expectToHaveTitle();
    await yourStorePage.clickSpecialHot();
    await specialOffersPage.expectToHaveTitle();
    await specialOffersPage.nospecialOfferProductsMessage.waitFor({ state: 'visible', timeout: 2000 });
    //console.log("Is 'No special offer products' message visible? " + await specialOffersPage.nospecialOfferProductsMessage.isVisible());
    if (await specialOffersPage.nospecialOfferProductsMessage.isVisible()) {
       await specialOffersPage.clickContinue();
       await yourStorePage.expectToHaveTitle();
    }
  });
  test('search for special offer product or search something different otherwise', async ({ page }) => {
    const yourStorePage = new YourStorePage(page);
    const specialOffersPage = new SpecialOffersPage(page);
    await yourStorePage.gotoYourStorePage();
    await yourStorePage.clickSpecialHot();
    await specialOffersPage.expectToHaveTitle();
    await specialOffersPage.nospecialOfferProductsMessage.waitFor({ state: 'visible', timeout: 2000 });
    //console.log("Is 'No special offer products' message visible? " + await specialOffersPage.nospecialOfferProductsMessage.isVisible());
    if (await specialOffersPage.nospecialOfferProductsMessage.isVisible()) {
       //console.log("first product links special offers page: " + await specialOffersPage.firstProductCategoryLink.count()); //for debugging purposes
       await specialOffersPage.clickContinue();
       await yourStorePage.expectToHaveTitle();
       //await yourStorePage.page.waitForTimeout(1000); // Wait for 1 second for debugging purposes
       //console.log("first product links your store page: " + await yourStorePage.firstProductCategoryLink.count());
       await yourStorePage.clickFirstProductCategoryLink();
       await yourStorePage.expectNotToHaveTitle(); //tempory solution, as title of product page is unknown
       //await yourStorePage.page.waitForTimeout(1000); // Wait for 1 second for debugging purposes
       //console.log("first product links your store page: " + await yourStorePage.firstProductCategoryLink.count());
    }
    else {
       await specialOffersPage.clickFirstProductCategoryLink();
       //currently there is no special offer product to see, so we cannot continue with writing this test
    }
  });
}); 