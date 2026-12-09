import { test, expect } from '@playwright/test';

test('GET /posts/1 devuelve el post @smoke', async ({ request }) => {
  const response = await request.get('/posts/1');

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: 1, userId: 1 });
});

test('GET /posts devuelve los 100 posts', async ({ request }) => {
  const response = await request.get('/posts');

  expect(response.status()).toBe(200);
  expect(await response.json()).toHaveLength(100);
});

test('filtrar por userId devuelve solo los posts de ese usuario', async ({ request }) => {
  const response = await request.get('/posts', { params: { userId: 1 } });

  expect(response.status()).toBe(200);
  const posts: { userId: number }[] = await response.json();
  expect(posts.length).toBeGreaterThan(0);
  expect(posts.every((post) => post.userId === 1)).toBe(true);
});

test('GET /posts/1/comments devuelve los comentarios del post', async ({ request }) => {
  const response = await request.get('/posts/1/comments');

  expect(response.status()).toBe(200);
  const comments: { postId: number }[] = await response.json();
  expect(comments.length).toBeGreaterThan(0);
  expect(comments.every((comment) => comment.postId === 1)).toBe(true);
});

test('GET de un post inexistente devuelve 404', async ({ request }) => {
  const response = await request.get('/posts/999999');

  expect(response.status()).toBe(404);
});

test('POST /posts crea un post @smoke', async ({ request }) => {
  const data = { title: 'Título de prueba', body: 'Contenido de prueba', userId: 1 };
  const response = await request.post('/posts', { data });

  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject({ ...data, id: 101 });
});

test('PUT /posts/1 reemplaza el post', async ({ request }) => {
  const data = { id: 1, title: 'Nuevo título', body: 'Nuevo contenido', userId: 1 };
  const response = await request.put('/posts/1', { data });

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject(data);
});

test('PATCH /posts/1 modifica solo el título', async ({ request }) => {
  const response = await request.patch('/posts/1', { data: { title: 'Solo el título' } });

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: 1, userId: 1, title: 'Solo el título' });
});

test('DELETE /posts/1 responde correctamente', async ({ request }) => {
  const response = await request.delete('/posts/1');

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({});
});
