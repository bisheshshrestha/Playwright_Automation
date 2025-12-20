import { test, expect } from "@playwright/test";

let context;
let page;
//before Hook
test.beforeAll(async ({ browser }) => {
  context = await browser.newContext();
  
  await context.tracing.start({
    snapshots: true,
    screenshots: true,
  });
  page = await context.newPage()
});

test.afterAll(async () => {
  await context.tracing.stop({ path: "test1_trace.zip" });
});

test("record demo test", async ({}) => {
  //tracing
  //   await context.tracing.start({
  //     snapshots: true,
  //     screenshots: true,
  //   });

  await page.locator("body").click();
  await page.goto("https://www.saucedemo.com/");
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
  await page.getByRole("button", { name: "Open Menu" }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();

  //   await context.tracing.stop({path: 'test1_trace.zip'})
});
