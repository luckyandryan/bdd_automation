const { Given, When, Then } = require('@cucumber/cucumber');

Given('the user opens the app', async function () {
    const mainScreenTitle = await $('//*[@resource-id="com.saucelabs.mydemoapp.android:id/titleTV"]');
    await mainScreenTitle.waitForDisplayed({
        timeout: 1000,
        timeoutMsg: 'Products page did not appear after app launch'
    });
});

Given('the user is on the Products page', async () => {
    const productTitle = await $('//android.widget.ImageView[@content-desc="App logo and name"]');
    await productTitle.waitForDisplayed({ timeout: 1000 });
});

Then('the app title should be visible', async () => {
    const appTitle = await $('//android.view.ViewGroup[@resource-id="com.saucelabs.mydemoapp.android:id/header"]');
    await appTitle.waitForDisplayed({ timeout: 1000 });
    expect(await appTitle.isDisplayed()).toBe(true);
});

Then('the menu icon should be visible', async () => {
    const menuIcon = await $('//android.widget.ImageView[@content-desc="View menu"]');
    await menuIcon.waitForDisplayed({ timeout: 1000 });
    expect(await menuIcon.isDisplayed()).toBe(true);
});

Then('the following product titles should be visible', async (dataTable) => {
    const titles = dataTable.raw().flat();
    for (const title of titles) {
        const el = await $(`//*[@resource-id='com.saucelabs.mydemoapp.android:id/titleTV' and @text='${title}']`);
        await el.waitForDisplayed();
        expect(await el.isDisplayed()).toBe(true);
    }
});

Then('the rating stars should be visible for each product', async () => {
    const ratingStars = await $$('(//android.view.ViewGroup[@resource-id="com.saucelabs.mydemoapp.android:id/rattingV"])[1]');
    for (const star of ratingStars) {
        await star.waitForDisplayed();
        expect(await star.isDisplayed()).toBe(true);
    }
});

Then('the following product titles should NOT be visible', async (dataTable) => {
    const titles = dataTable.raw().flat();
    for (const title of titles) {
        const el = await $(`//*[@resource-id='com.saucelabs.mydemoapp.android:id/titleTV' and @text='${title}']`);
        expect(await el.isExisting()).toBe(false);
    }
});

Then('the following product prices should be visible', async (dataTable) => {
    const prices = dataTable.raw().flat();
    for (const price of prices) {
        const el = await $(`//*[@resource-id='com.saucelabs.mydemoapp.android:id/priceTV' and @text='${price}']`);
        await el.waitForDisplayed();
        expect(await el.isDisplayed()).toBe(true);
    }
});

Then('the cart button should be visible', async () => {
    const cartButton = await $('//android.widget.ImageView[@content-desc="Displays number of items in your cart"]');
    await cartButton.waitForDisplayed({ timeout: 1000 });
    expect(await cartButton.isDisplayed()).toBe(true);
});

Then('the following product prices should NOT be visible', async (dataTable) => {
    const prices = dataTable.raw().flat();
    for (const price of prices) {
        const el = await $(`//*[@resource-id='com.saucelabs.mydemoapp.android:id/priceTV' and @text='${price}']`);
        expect(await el.isExisting()).toBe(false);
    }
});

When('the user clicks on the first product image', async () => {
    const productImg = await $('(//*[@resource-id="com.saucelabs.mydemoapp.android:id/productIV"])[1]');
    await productImg.click();
});

When('the user clicks on a non-existent product image', async () => {
    const productImg = await $('//*[@resource-id="com.saucelabs.mydemoapp.android:id/productIV" and @text="Fake"]');
    let clicked = false;
    try {
        await productImg.click();
        clicked = true;
    } catch (err) {
        clicked = false;
    }
    expect(clicked).toBe(false);
});

Then('the product detail page should open', async () => {
    const detailTitle = await $('//android.widget.TextView[@resource-id="com.saucelabs.mydemoapp.android:id/productTV"]');
    await detailTitle.waitForDisplayed({ timeout: 1000 });
    expect(await detailTitle.isDisplayed()).toBe(true);
});

Then('the product detail page should NOT open', async () => {
    const detailPage = await $('//*[@resource-id="com.saucelabs.mydemoapp.android:id/productDetailLayout"]');
    const isDisplayed = await detailPage.isDisplayed().catch(() => false);
    expect(isDisplayed).toBe(false);
});

Given('the user is on the Product detail page', async () => {
    const detailTitle = await $('//android.widget.ImageView[@content-desc="Displays selected product"]');
    await detailTitle.waitForDisplayed({ timeout: 1000 });
});

Then('the product detail title should be visible', async () => {
    const detailTitle = await $('//android.widget.TextView[@resource-id="com.saucelabs.mydemoapp.android:id/productTV" and @text="Sauce Labs Backpack"]');
    await detailTitle.waitForDisplayed({ timeout: 1000 });
    expect(await detailTitle.isDisplayed()).toBe(true);
});

Then('the product rating should be visible with 5 stars', async function () {
    const starsContainer = await driver.$(
        "//*[@resource-id='com.saucelabs.mydemoapp.android:id/rattingLL']"
    );
    await starsContainer.waitForDisplayed({ timeout: 1000 });
    this.stars = await starsContainer.$$("//android.widget.ImageView");
    expect(this.stars.length).toBe(5, 'There should be 5 stars');
});

When('the user tries to set quantity to 0', async function () {
    const decreaseQtyButton = await driver.$(
        "//android.widget.ImageView[@content-desc='Decrease item quantity']"
    );
    await decreaseQtyButton.click();
});

Then('the add to cart button should be disabled', async function () {
    const addToCartButton = await driver.$(
        "//android.widget.Button[@content-desc='Tap to add product to cart']"
    );
    expect(await addToCartButton.isEnabled()).toBe(false);
});

When('the user clicks on increase quantity button {int} times', async function (times) {
    const increaseQtyButton = await driver.$(
        "//android.widget.ImageView[@content-desc='Increase item quantity']"
    );
    await increaseQtyButton.waitForDisplayed({ timeout: 1000 });
    for (let i = 0; i < times; i++) {
        await increaseQtyButton.click();
    }
});

Then('the user clicks add to cart button', async function () {
    const addToCartButton = await driver.$(
        "//android.widget.Button[@content-desc='Tap to add product to cart']"
    );
    await addToCartButton.waitForDisplayed({ timeout: 1000 });
    await addToCartButton.click();
});

Then('user click cart button', async function () {
    const cartButton = await driver.$(
        "//android.widget.RelativeLayout[@content-desc='View cart']"
    );
    await cartButton.waitForDisplayed({ timeout: 1000 });
    await cartButton.click();
});

Then('the cart page should open with {int} item', async function (quantity) {
    const cartTitle = await driver.$(
        `//android.widget.TextView[@resource-id='com.saucelabs.mydemoapp.android:id/itemsTV' and @text='${quantity} Item${quantity > 1 ? 's' : ''}']`
    );
    await cartTitle.waitForDisplayed({ timeout: 1000 });
    expect(await cartTitle.isDisplayed()).toBe(true);
});

When('the user clicks remove button for the item in cart', async function () {
    const removeButton = await driver.$(
        "//android.widget.TextView[@content-desc='Removes product from cart']"
    );
    await removeButton.waitForDisplayed({ timeout: 1000 });
    await removeButton.click();
});

Then('the cart should be empty with message', async function (dataTable) {
    const [message] = dataTable.raw().flat();
    const emptyCartMessage = await driver.$(
        `//android.widget.TextView[@text='${message}']`
    );
    await emptyCartMessage.waitForDisplayed({ timeout: 1000 });
    expect(await emptyCartMessage.isDisplayed()).toBe(true);
});

Then('the proceed to checkout button should be visible', async function () {
    const checkoutButton = await driver.$(
        "//android.widget.Button[@content-desc='Confirms products for checkout']"
    );
    const isDisplayed = await checkoutButton.isDisplayed().catch(() => false);
    expect(isDisplayed).toBe(true);
});

Then('the proceed to checkout button should NOT be visible', async function () {
    const checkoutButton = await driver.$(
        "//android.widget.Button[@content-desc='Confirms products for checkout']"
    );
    const isDisplayed = await checkoutButton.isDisplayed().catch(() => false);
    expect(isDisplayed).toBe(false);
});