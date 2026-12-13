# QA Automation Portfolio

End to End test automatioln built with **Playwright** and **TypeScript**, using the Page Object Model (POM) and custom fixtures. The tests run against [SauceDemo](https://www.saucedemo.com), a public demo e-commerce site.

![CI](https://github.com/yashukaSan/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)

## Tech Stack
- Playwright ('@playwright/test')
- TypeScript (strict mode)
- ESLint with 'eslint-plugin-playwright', and Prettier
- GitHub Actions for CI

## Project Structure

```
|--- tests/     #test specs
|--- pages/     #Page Objects (LoginPage, ...)
|--- fixtures/  #Custom Playwright fixtures
|--- data/      #Test data (users, credentials)
|--- utils/     #Helper functions
|--- playwright.config.ts
|--- .gitignore
|--- .prettierrc
|--- eslint.config.mjs
|--- package-lock.json
|--- package.json
|--- README.md
```

## Getting Started

**Prerequisite:** Node.js 18 or later

```bash
git clone https://github.com/yashukaSan/qa-automation-portfolio.git
cd qa-automation-portfolio
npm install
npx playwright install
```

## Running Tests

```bash
npm test                                    # all tests, all 3 browsers
npx playwright test --project=chromium      # a singlebrowser
npx playwright test --headed                # watch the browser
npx playwright test --ui                    # UI mode
npx playwright test show-report             #open the HTML report 
```

## Code Quality
``` bash
npm run lint
npm run typecheck
npm format
```

## Test Coverage

| Test | What it checks |
|---|---|
|Valid Login| A Standard user lands on the inventory page |
|Locked-out user | A locked-out user sees an error and stays on the login page |
| Inventory count | The inventory page shows 6 items |


## Author
**Yogesh Sahu**
[GitHub](https://github.com/yashukaSan) · [LinkedIn](https://www.linkedin.com/in/yogesh-s-12637232b)