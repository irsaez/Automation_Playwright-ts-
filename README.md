# Automatización de pruebas con Playwright y TypeScript

![Playwright](https://github.com/irsaez/Automation_Playwright-ts-/actions/workflows/playwright.yml/badge.svg)

Proyecto personal de pruebas automatizadas de UI y API sobre webs de demo:
[saucedemo.com](https://www.saucedemo.com) y [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com).

## Qué cubre

| Área | Tests | Comprobaciones |
|---|---|---|
| Login | 7 | acceso correcto, errores, usuario bloqueado, logout, añadir al carrito |
| Inventario | 3 | ordenación y quitar productos |
| Carrito | 3 | contenido, quitar y seguir comprando |
| Checkout | 5 | compra completa, importes y campos obligatorios |
| API de posts | 9 | lectura, filtros, 404, crear, modificar y borrar |

Los 18 tests de UI se ejecutan en Chromium, Firefox y WebKit.

## Diseño

- **Page Object Model:** selectores y acciones en `src/pages/`; las comprobaciones, en los tests.
- **Fixtures:** `src/fixtures/test.ts` crea los Page Objects que pide cada test.
- **Sin esperas fijas:** se usan las aserciones de Playwright, que reintentan solas.
- **Tests independientes:** se pueden ejecutar en paralelo.
- **CI:** GitHub Actions comprueba tipos y ejecuta las pruebas en cada push y Pull Request a `main`.

## Instalación (Node 22 recomendado)

    npm ci
    npx playwright install
    cp .env.example .env      # Windows: copy .env.example .env

## Uso

    npm test                       # todo
    npm run test:ui                # modo interactivo
    npm run test:smoke             # solo @smoke
    npx playwright test --project=chromium
    npx playwright test --project=api
    npm run report                 # informe HTML
    npm run typecheck

## Estructura

    src/pages/       Page Objects
    src/fixtures/    fixtures compartidas
    tests/ui/        tests de navegador
    tests/api/       tests de API
