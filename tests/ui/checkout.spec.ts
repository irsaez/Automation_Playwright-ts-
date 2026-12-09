import { test, expect } from '../../src/fixtures/test';

// Credenciales públicas de la web de demo; para tu app usa .env
const USER = process.env.APP_USER || 'standard_user';
const PASS = process.env.APP_PASSWORD || 'secret_sauce';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(USER, PASS);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('compra completa muestra confirmación @smoke', async ({ checkoutPage, inventoryPage }) => {
    await checkoutPage.fillInformation('Ana', 'García', '28001');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('el resumen calcula subtotal, impuestos y total', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Ana', 'García', '28001');

    await expect(checkoutPage.subtotal).toHaveText('Item total: $39.98');
    await expect(checkoutPage.tax).toHaveText('Tax: $3.20');
    await expect(checkoutPage.total).toHaveText('Total: $43.18');
  });

  const camposObligatorios: { campo: string; datos: [string, string, string]; mensaje: string }[] = [
    { campo: 'nombre', datos: ['', 'García', '28001'], mensaje: 'First Name is required' },
    { campo: 'apellido', datos: ['Ana', '', '28001'], mensaje: 'Last Name is required' },
    { campo: 'código postal', datos: ['Ana', 'García', ''], mensaje: 'Postal Code is required' },
  ];

  for (const { campo, datos, mensaje } of camposObligatorios) {
    test(`${campo} vacío muestra error`, async ({ checkoutPage }) => {
      await checkoutPage.fillInformation(...datos);

      await expect(checkoutPage.error).toContainText(mensaje);
    });
  }
});
