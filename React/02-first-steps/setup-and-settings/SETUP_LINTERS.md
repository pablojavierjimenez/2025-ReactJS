# 🧩 Full Linting & Formatting Setup (React 19 + Vite + TS + VSCode)

Perfecto 💪 — te dejo la **guía definitiva** (actualizada a 2025) para configurar un entorno **React 19 + Vite +
TypeScript + ESLint + Stylelint + Prettier + EditorConfig + Husky**, pensado para **VSCode**. Todo en formato
**Markdown**, listo para copiar a tu `README.md`.

---

Configuración moderna y coherente para proyectos con **React 19**, **TypeScript**, **Vite**, **Storybook**, **Cypress**,
**Jest** y control de calidad con **ESLint**, **Stylelint**, **Prettier**, **EditorConfig** y **Husky**.

---

## 🪜 Step 1 — `.editorconfig`

#### 📄 Contenido del archivo

```ini
# .editorconfig
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true

[*.{js,jsx,ts,tsx}]
max_line_length = 100
quote_type = single

[*.{json,yml,yaml}]
indent_size = 2
quote_type = double

[*.md]
max_line_length = off
trim_trailing_whitespace = false

[*.{css,scss}]
indent_size = 2
quote_type = double
```

✅ **Propósito:** unifica la indentación, saltos de línea y formato base entre editores.

---

## 🪜 Step 2 — ESLint

#### 📦 Instalación

```bash
npm i -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh globals
```

#### 🧰 Script en package.json

```json
"scripts": {
  "lint": "eslint . --ext .ts,.tsx",
  "lint:eslint": "eslint . --ext ts,tsx --fix",
}
```

#### ⚙️ VSCode settings (opcional)

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "always"
  },
  "[typescript]": {
    "editor.defaultFormatter": "dbaeumer.vscode-eslint",
    "editor.formatOnSave": true
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "dbaeumer.vscode-eslint",
    "editor.formatOnSave": true
  }
}
```

#### 📄 Contenido de `eslint.config.js`

```js
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', 'node_modules']),
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['*.config.*'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
      prettier, // 👈 Desactiva reglas que chocan con Prettier
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
]);
```

✅ **Propósito:** control de buenas prácticas, seguridad, y compatibilidad con Prettier.

---

## 🪜 Step 3 — Stylelint

#### 📦 Instalación

```bash
npm i -D stylelint stylelint-config-standard stylelint-config-styled-components stylelint-config-recess-order stylelint-config-alphabetical-order postcss-styled-syntax
```

#### 🧰 Script en package.json

```json
"scripts": {
  "css:lint": "stylelint './src/**/*.{css,scss,sass,ts,tsx}'",
  "css:lint:fix": "stylelint './src/**/*.{css,scss,sass,ts,tsx}' --fix",
}
```

#### ⚙️ VSCode settings (añadir o fusionar)

```json
{
  "stylelint.validate": ["css", "scss", "typescriptreact"],
  "editor.codeActionsOnSave": {
    "source.fixAll.stylelint": "always"
  }
}
```

#### 📄 Contenido de `.stylelintrc.json`

```json
{
  "customSyntax": "postcss-styled-syntax",
  "extends": [
    "stylelint-config-standard",
    "stylelint-config-styled-components",
    "stylelint-config-recess-order",
    "stylelint-config-alphabetical-order"
  ],
  "rules": {
    "no-empty-source": null,
    "selector-class-pattern": null,
    "declaration-block-no-duplicate-properties": true,
    "color-hex-length": "short"
  }
}
```

✅ **Propósito:** ordena y valida CSS, SCSS o styled-components.

---

## 🪜 Step 4 — Prettier

#### 📦 Instalación

```bash
npm i -D prettier eslint-config-prettier stylelint-config-prettier prettier-plugin-tailwindcss
```

#### 🧰 Script en package.json

```json
"scripts": {
  "format": "prettier --write 'src/**/*.{js,ts,tsx,css,scss,md}'"
}
```

#### ⚙️ VSCode settings (añadir o fusionar)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "files.eol": "\n"
}
```

#### 📄 Contenido de `.prettierrc.json`

```json
{
  "$schema": "https://json.schemastore.org/prettierrc",
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf",
  "jsxSingleQuote": false,
  "jsxBracketSameLine": false,
  "proseWrap": "preserve",
  "htmlWhitespaceSensitivity": "css",
  "plugins": ["prettier-plugin-tailwindcss"],
  "overrides": [
    {
      "files": "*.json",
      "options": { "singleQuote": false }
    },
    {
      "files": "*.md",
      "options": { "proseWrap": "always" }
    },
    {
      "files": "*.{yml,yaml}",
      "options": { "singleQuote": false }
    }
  ]
}
```

✅ **Propósito:** mantiene formato consistente en todo el código fuente, HTML, CSS, JSON, etc.

---

## 🪜 Step 5 — Husky + Lint-Staged + Commitlint

### 📦 Instalación

```bash
npm i -D husky lint-staged @commitlint/{config-conventional,cli}
npx husky install
```

---

### 🧰 Scripts en `package.json`

```json
"scripts": {
  "prepare": "husky install"
},
"lint-staged": {
  "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
  "*.{css,scss,sass}": ["stylelint --fix", "prettier --write"],
  "*.{json,md,yml,yaml}": ["prettier --write"]
}
```

> 🔍 **Lint-Staged** sólo formatea y corrige archivos modificados en el commit, manteniendo el flujo rápido.

---

### 🪶 Crear hook de pre-commit

```bash
npx husky add .husky/pre-commit "npx lint-staged"
```

> ✅ Esto asegura que antes de cada commit, el código tocado pase por eslint, stylelint y prettier.

---

### 🧩 Validar mensajes de commit (Conventional Commits)

#### 1️⃣ Crear archivo `commitlint.config.js`

```js
export default {
  extends: ['@commitlint/config-conventional'],
};
```

#### 2️⃣ Crear hook de commit-msg

```bash
npx husky add .husky/commit-msg 'npx --no -- commitlint --edit $1'
```

> 🚦 Esto valida que los mensajes sigan el formato de **Conventional Commits**, por ejemplo:
>
> - `feat: add user profile section`
> - `fix: resolve race condition in checkout`
> - `chore: update dependencies`

---

### ✅ Resultado final:

✔ `pre-commit` → ejecuta sólo los linters y formateadores en los archivos modificados. ✔ `commit-msg` → bloquea
commits que no cumplen el formato convencional. ✔ No ralentiza el flujo de trabajo (no corre todo el linting global).

---

¿Querés que te deje también un ejemplo completo del árbol de archivos `.husky/` + el bloque final del `package.json` ya
unificado (con tus scripts actuales)? Así te queda listo para copiar.

## ✅ Resultado final

| Herramienta      | Función principal                          |
| ---------------- | ------------------------------------------ |
| **EditorConfig** | Define reglas básicas de edición           |
| **ESLint**       | Linter para JS/TS y React                  |
| **Stylelint**    | Linter para CSS/SCSS/styled-components     |
| **Prettier**     | Formateador de código consistente          |
| **Husky**        | Ejecuta hooks en commits                   |
| **Lint-Staged**  | Corre linters sólo en archivos modificados |

---

💡 **Tip:** este stack es 100% compatible con CI/CD (GitHub Actions, GitLab, etc.) y soporta Vite, Jest, Cypress,
Storybook y React 19 sin conflictos.

```

```
