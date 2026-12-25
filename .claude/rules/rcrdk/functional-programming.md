---
paths:
  - '**/*.ts'
  - '**/*.tsx'
---

# Functional Programming

Prefer a functional approach over imperative code. Favor expressions and immutable data transformations.

## Variables

- Use `const` when the binding does not need reassignment
- Avoid reassigning variables (`x = ...` multiple times)
- Avoid shared mutable variables between functions

- ✅ Good:

  ```typescript
  const activeUsers = users.filter((user) => user.isActive)
  const total = items.reduce((sum, item) => sum + item.price, 0)
  ```

- ❌ Bad:

  ```typescript
  let result = []
  for (const user of users) {
    if (user.isActive) result.push(user)
  }

  let total = 0
  for (const item of items) total = total + item.price
  ```

## Immutability

- Do not mutate arrays (`push`, `pop`, `splice`, in-place `sort`, `reverse`)
- Do not mutate objects (`obj.prop = ...`, `delete obj.prop`)
- Do not modify props or data received as arguments
- Prefer `map`, `filter`, `reduce`, `find`, `some`, and `every` over `for` and `forEach` when producing new values

- ✅ Good:

  ```typescript
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name))
  const updated = { ...user, name: 'Jane' }
  const withItem = [...items, newItem]
  ```

- ❌ Bad:

  ```typescript
  items.sort((a, b) => a.name.localeCompare(b.name))
  user.name = 'Jane'
  items.push(newItem)
  ```

## Expressions over statements

- Avoid conditionals that mutate intermediate state (`if (...) result = ...`)
- Prefer expressions and composition over long sequential logic
- Keep functions pure when possible — same input, same output, no side effects

### Single-return functions

Non-component functions that only return an expression should use arrow functions with implicit return. React components follow [react-components](react-components.md) conventions (function declarations).

- ✅ Good:

  ```typescript
  export const double = (n: number) => n * 2
  export const getActiveUsers = (users: User[]) => users.filter((user) => user.isActive)
  export const formatPrice = (price: number) => formatCurrency(price)
  ```

- ❌ Bad:

  ```typescript
  export function double(n: number) {
    return n * 2
  }

  export const getActiveUsers = (users: User[]) => {
    return users.filter((user) => user.isActive)
  }
  ```

When a function needs intermediate variables or multiple steps, use a block body with named `const` values instead of implicit return.

- ✅ Good:

  ```typescript
  const label = isActive ? 'Active' : 'Inactive'

  const formatPrice = (price: number) => formatCurrency(price)
  const withTax = (price: number) => price * 1.1
  const formatPriceWithTax = (price: number) => formatPrice(withTax(price))
  ```

- ❌ Bad:

  ```typescript
  let label
  if (isActive) label = 'Active'
  else label = 'Inactive'
  ```

## React

- Avoid side effects inside render
- Do not manually sync derived values — compute them from state or props
- Avoid direct DOM manipulation when a React solution exists; use `useRef` only when necessary

- ✅ Good:

  ```typescript
  const fullName = `${firstName} ${lastName}`
  const visibleItems = items.filter((item) => item.isVisible)
  ```

- ❌ Bad:

  ```typescript
  const [fullName, setFullName] = useState('')

  useEffect(() => {
    setFullName(`${firstName} ${lastName}`)
  }, [firstName, lastName])
  ```
