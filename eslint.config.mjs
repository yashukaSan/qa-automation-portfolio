import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import playwright from 'eslint-plugin-playwright'
import prettier from 'eslint-config-prettier'

export default tseslint.config(
    {ignore: ['playwright-report', 'test-results', 'node_modules'] },
    js.config.recommended,
    ...tseslint.config.recommended,
    { ...playwright.config['flat/recommended'], files: ['tests/**']},
    prettier,
);