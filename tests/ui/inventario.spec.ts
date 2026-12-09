import { test, expect } from '../../src/fixtures/test';

// Credenciales públicas de la web de demo; para tu app usa .env
const USER = process.env.APP_USER || 'standard_user';
const PASS = process.env.APP_PASSWORD || 'secret_sauce';

test.describe('Inventario', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USER, PASS);
  });

  test('ordenar por nombre de Z a A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    await expect(inventoryPage.itemNames).toHaveText([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);
  });

  test('ordenar por precio de menor a mayor', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.itemPrices).toHaveText([
      '$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99',
    ]);
  });

  test('quitar un producto desde el inventario vacía el contador', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});
