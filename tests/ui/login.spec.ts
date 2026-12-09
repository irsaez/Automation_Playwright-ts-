import { test, expect } from '../../src/fixtures/test';

// Credenciales públicas de la web de demo; para tu app usa .env
const USER = process.env.APP_USER || 'standard_user';
const PASS = process.env.APP_PASSWORD || 'secret_sauce';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('login correcto @smoke', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USER, PASS);

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('contraseña incorrecta muestra error', async ({ loginPage }) => {
    await loginPage.login(USER, 'incorrecta');

    await expect(loginPage.error).toContainText('do not match');
  });

  test('añadir un producto al carrito', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USER, PASS);
    await inventoryPage.addToCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
