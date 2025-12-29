import { test, expect } from "@playwright/test";

test("Selectors Demo", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  // await page.pause();

  // using any object property
  await page.click("id=user-name");
  await page.locator("[id=user-name]").fill("Bishesh");
  await page.locator('[id="user-name"]').fill("Shrestha");

  // using CSS Selector
  //#login-button
  await page.locator("#login-button").click();

  // using XPath
  await page.locator('xpath=//input[@name="user-name"]').fill("Playwright");
  await page.locator('//input[@name="password"]').fill("Password");

  //using Text
  await page.locator("text=LOGIN").click();
  await page.locator('input:has-text("LOGIN")').click;
});
