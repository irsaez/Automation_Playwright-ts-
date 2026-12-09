import { test, expect } from '@playwright/test';

test('GET /posts/1 devuelve el post @smoke', async ({ request }) => {
  const response = await request.get('/posts/1');

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: 1, userId: 1 });
});
