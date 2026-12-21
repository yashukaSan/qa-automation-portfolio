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
    |--- auth.spec.ts
    |--- shopping.spec.ts
    |--- smoke.spec.ts
|--- pages/     #Page Objects (LoginPage, ...)
    |--- components
        |--- Header.ts
    |--- CartPage.ts
    |--- CheckoutPage.ts
    |--- InvetoryPage.ts
    |--- LoginPage.ts
|--- fixtures/  #Custom Playwright fixtures
    |--- index.ts
|--- data/      #Test data (users, credentials)
    |--- users.ts
|--- utils/     #Helper functions
    |--- env.ts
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
| Checking the empty fields | checks the field that are empty on submit |
| Successful Logout | whether user return to login screen with proper logout |
| Add and Remove an Items | check the functionality which item is added and removed |
| Cart badge | cart badge shows correct number of items in the cart |
| Checkout Happy Path | correct order and checkout path |
| Chcekout Validation Errors | check whether the field at checkout page check required areas |
| Sort by name and price | sort the available items byu name, and price |
| Valid login in inventory page | chceks the landing of user at imventyory page |



## Author
**Yogesh Sahu**
[GitHub](https://github.com/yashukaSan) · [LinkedIn](https://www.linkedin.com/in/yogesh-s-12637232b)