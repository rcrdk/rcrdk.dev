---
paths:
  - '**/*.ts'
  - '**/*.tsx'
---

# Optional Chaining

Use this rule when accessing nested properties, methods, or array elements that might be undefined or null (e.g. API data, optional config).

### Safe Property Access

- Always use optional chaining (`?.`) when accessing properties that might be undefined or null.
- This prevents runtime errors and makes the code more defensive.

- ✅ Good:
  ```typescript
  const userName = data?.user?.profile?.name
  const firstItem = array?.at(0) // prefer .at() over bracket notation
  const result = obj?.method?.()
  ```

- ❌ Bad:
  ```typescript
  const userName = data.user.profile.name // can throw error if any part is undefined
  const firstItem = array[0] // can be undefined with noUncheckedIndexedAccess
  const firstItem = array?.[0] // prefer .at() method instead
  ```

### When to Use

- Use optional chaining when:
  - Accessing nested object properties that might not exist
  - Calling methods that might be undefined
  - Accessing array elements that might not exist (use `.at()` method, see array-access rule)
  - Working with data from APIs or external sources

### Note on Array Access

- For array element access, prefer using `.at()` method instead of bracket notation. See the `array-access.md` rule for details.
