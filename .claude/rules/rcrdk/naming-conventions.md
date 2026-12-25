---
paths:
  - '**/*.ts'
  - '**/*.tsx'
---

# Naming Conventions

Use this rule when naming props, constants, and variables. Applies to all TypeScript/JavaScript code.

- Avoid using reserved words (JavaScript/TypeScript keywords) when declaring prop and constant names.
- Use meaningful, descriptive names that clearly indicate purpose and intent.

- ✅ Good:

  ```typescript
  interface ButtonProps {
    label: string
    isDisabled: boolean
    onPress: VoidFunction
  }
  const DEFAULT_PAGE_SIZE = 10
  const isLoading = status === 'pending'
  ```

- ❌ Bad:

  ```typescript
  interface ButtonProps {
    class: string
    default: boolean
    onDelete: VoidFunction
  }
  const x = 10
  const flag = status === 'pending'
  ```
