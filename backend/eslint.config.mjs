import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import prettierConfig from 'eslint-config-prettier'

export default tseslint.config(
  js.configs.recommended,
  tseslint.configs.recommended,
  prettierConfig,
  {
    name: 'backend/files',
    files: ['src/**/*.ts', 'prisma/**/*.ts'],
    ignores: ['dist/**', 'node_modules/**'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  }
)
