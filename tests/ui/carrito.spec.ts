import { test, expect } from '../../src/fixtures/test';

// Credenciales públicas de la web de demo; para tu app usa .env
const USER = process.env.APP_USER || 'standard_user';
const PASS = process.env.APP_PASSWORD || 'secret_sauce';

test.describe('Carrito', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(USER, PASS);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
  });

  test('el carrito muestra el producto añadido', async ({ cartPage }) => {
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);
  });

  test('quitar un producto desde el carrito', async ({ cartPage, inventoryPage }) => {
    await cartPage.removeProduct('Sauce Labs Backpack');

    await expect(cartPage.itemNames).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('seguir comprando conserva el carrito', async ({ page, cartPage, inventoryPage }) => {
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
