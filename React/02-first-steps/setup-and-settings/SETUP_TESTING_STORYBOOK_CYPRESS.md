# Setup Guide — Jest + Testing Library, Storybook (Vite), and Cypress

This document explains, step-by-step, how to add and set up the following developer tooling in this Vite + React + TypeScript project:

- Jest + React Testing Library (unit + integration tests)
- Storybook (Vite builder) for component-driven development
- Cypress (end-to-end and optionally component testing)

Each section contains the commands to run (zsh-compatible), example configuration files and recommended package.json scripts. Assume you are at the project root (`/media/inex/Dev/.../02-first-steps`).

---

## Quick notes & assumptions

- Project uses Vite + React + TypeScript (based on repo files like `vite.config.ts`, `tsconfig.json`).
- Package manager: these instructions use `npm`. If you use `yarn` or `pnpm` adapt commands accordingly.
- We'll show Jest configured with `ts-jest` + `jsdom`. Alternative: `vitest` integrates more tightly with Vite but you specifically requested Jest.
- Storybook 7+ (Vite builder) config is shown.
- Cypress 12+ examples are provided.

If you want me to apply these changes automatically (install packages, add files), tell me and I'll do it.

---

## 1) Jest + React Testing Library

Goal: run `npm test` to execute unit and integration tests for `.test.(ts|tsx|js|jsx)` files, using TypeScript.

1. Install dev dependencies

```zsh
npm install -D jest @types/jest ts-jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

2. Create a Jest config file `jest.config.ts` at project root (example):

```ts
// jest.config.ts
import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/src/**/*.(test|spec).{ts,tsx,js,jsx}'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  moduleNameMapper: {
    // If you use path aliases from tsconfig, map them here. Example:
    // '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};

export default config;
```

3. Add `src/setupTests.ts` to set up jest-dom and any global test helpers:

```ts
// src/setupTests.ts
import '@testing-library/jest-dom/extend-expect';

// Optionally configure global mocks here
```

4. Add scripts to `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

5. Example test (create `src/__tests__/App.test.tsx`):

```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders app heading', () => {
  render(<App />);
  expect(screen.getByText(/learn/i)).toBeInTheDocument();
});
```

6. Run tests

```zsh
npm run test
```

Notes & edge cases

- If you use CSS modules or static assets imported in components, you may need to mock them via `moduleNameMapper` in `jest.config.ts` (map `.css` to `identity-obj-proxy` or similar and static assets to `<rootDir>/__mocks__/fileMock.js`).
- Large projects sometimes prefer Babel + `babel-jest` instead of `ts-jest` for faster incremental runs.

---

## 2) Storybook (Vite builder)

Goal: run Storybook with `npm run storybook`, see stories at `http://localhost:6006`.

1. Install Storybook dependencies (Storybook 7+ with Vite builder)

```zsh
npx sb@latest init --builder @storybook/builder-vite
```

This command does a lot automatically: it installs Storybook, creates a `.storybook` folder, example stories, and adds scripts. If you prefer a manual install, see the manual steps below.

Manual install (alternative):

```zsh
npm install -D @storybook/react @storybook/builder-vite @storybook/addon-essentials
```

2. Expected entries added to `package.json` (if `sb init` ran):

```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  }
}
```

3. Example `.storybook/main.ts` (if you need to create or adapt it):

```ts
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx|js|jsx|mdx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
```

4. Example `.storybook/preview.ts`:

```ts
import '../src/index.css'; // if you need global CSS in stories

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
};
```

5. Add a simple story to `src/components/Button.stories.tsx`:

```tsx
import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta: Meta<typeof Button> = {
  title: 'Example/Button',
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: 'Click me',
  },
};
```

6. Run Storybook

```zsh
npm run storybook
```

Notes

- `sb init` attempts to detect Vite and configure Storybook automatically. If your project uses TypeScript path aliases, you may need to add alias config in `.storybook/main.ts` or a `viteFinal` to adjust the Vite config for Storybook.
- To include MDX docs, add `@storybook/mdx` and update `stories` globs to include `.mdx`.

---

## 3) Cypress (end-to-end + optional component testing)

Goal: run Cypress test runner and execute e2e tests in `cypress/e2e`. Optionally set up Cypress Component Testing for React components.

1. Install Cypress

```zsh
npm install -D cypress
```

2. Add scripts to `package.json`:

```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run"
  }
}
```

3. Initialize Cypress folder structure (first time)

```zsh
npx cypress open
```

This will open the Cypress app and scaffold `cypress/` folder and `cypress.config.ts` (if using latest Cypress) with examples.

4. Example `cypress.config.ts` for a Vite app (basic):

```ts
// cypress.config.ts
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173', // default Vite dev server port (change if you use a different port)
    setupNodeEvents(on, config) {
      // implement node event listeners here if needed
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}'
  }
});
```

5. Example E2E test `cypress/e2e/home.cy.ts`:

```ts
describe('Home page', () => {
  it('loads and shows content', () => {
    cy.visit('/');
    cy.contains('learn', { matchCase: false }).should('exist');
  });
});
```

6. Run your dev server (Vite) and then open Cypress

```zsh
# in one terminal
npm run dev

# in another
npm run cypress:open
```

or run headless tests:

```zsh
# make sure dev server is running (or configure baseUrl to your deployed URL)
npm run cypress:run
```

Cypress Component Testing (optional)

Cypress can also do component testing for React (mount components). Setup is bigger and requires matching the Vite setup. See official docs: https://docs.cypress.io/guides/component-testing

---

## Recommended package.json scripts (summary)

Add or merge these scripts into your `package.json`:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",

  "test": "jest",
  "test:watch": "jest --watch",

  "storybook": "storybook dev -p 6006",
  "build-storybook": "storybook build",

  "cypress:open": "cypress open",
  "cypress:run": "cypress run"
}
```

---

## Extra tips & troubleshooting

- Jest + Vite: since Jest doesn't run on Vite, some Vite-specific features (like certain plugin-processed imports) may need additional mocks. For tight integration with Vite features, consider `vitest` for future projects.
- Path aliases (tsconfig) require mapping in Jest (`moduleNameMapper`) and Storybook (`viteFinal` to add `resolve.alias`).
- CSS & assets imports in Jest: mock style imports or use `identity-obj-proxy` for CSS modules.
- Storybook + Tailwind: import Tailwind in `.storybook/preview.ts` or `preview-head.html` depending on setup.

---

## Verification checklist (what to run locally)

1. Jest: `npm run test`
2. Storybook: `npm run storybook` → open `http://localhost:6006`
3. Cypress: start dev server `npm run dev` then `npm run cypress:open` and run spec(s)

---

## Next steps I can take for you (pick any):

- Run the installs and create the recommended config files automatically in the repo.
- Add example tests and stories for a core component (e.g., `App` or `Button`).
- Configure path aliases across Jest, Storybook and Vite.

If you want me to apply the config files and install the packages now, tell me which package manager to use (`npm`/`yarn`/`pnpm`) and whether you'd like me to create the example test/story files too.
