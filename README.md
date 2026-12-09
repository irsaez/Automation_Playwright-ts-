# playwright-automation

Playwright + TypeScript con Page Object Model, fixtures, tests de UI y API, y CI.

## Instalación (Node 22 recomendado)

    npm ci
    npx playwright install
    cp .env.example .env      # Windows: copy .env.example .env

## Uso

    npm test                       # todo
    npm run test:ui                # modo interactivo
    npm run test:smoke             # solo @smoke
    npx playwright test --project=chromium
    npm run report                 # informe HTML
    npm run typecheck

## Estructura

    src/pages/       Page Objects
    src/fixtures/    fixtures compartidas
    tests/ui/        tests de navegador
    tests/api/       tests de API

Los tests de ejemplo usan saucedemo.com y jsonplaceholder.typicode.com.
