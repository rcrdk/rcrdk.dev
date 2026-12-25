---
paths:
  - '**/*.tsx'
---

# React Components

Use this rule when creating or editing React components (files that export JSX). Applies to props, structure, styling, and accessibility.

## Type Definitions

- Prefer `interface` for component props types.
- Use `type` when the props shape is complex (unions, intersections, mapped types, or utility-type compositions). See [typescript](typescript.md).
- Only export prop types if they are needed in another file.
- Always wrap component props with `Readonly` to prevent accidental mutations.
  - This rule applies **only to React components**, not to utility functions or other non-component functions.
  - Example:
    ```tsx
    function Example({ prop }: Readonly<ExampleProps>) {}
    ```

## Component Structure

- Keep each component under **100 lines** — see [file-size-limits](file-size-limits.md)
- Order declarations inside the component body: hooks, derived `const` values, effects, handlers, then the returned JSX.
- Always use destructuring when accessing component props.
- Destructure values you use in render — props, hook results, and nested objects — instead of repeating property chains in JSX.
- Do not use default exports for components. Use named exports instead.
- For components that are not memoized, use function declarations (not arrow functions).
  - Example:
    ```tsx
    export function Example() {}
    ```
- For memoized components, create a non-exported function with "Component" suffix, then export a `const` without the suffix wrapped in `memo`.
  - Example:
    ```tsx
    function ExampleComponent() {}

    export const Example = memo(ExampleComponent)
    ```

## React Types

Always import React types, functions, and utilities individually from `'react'` instead of using the `React` namespace.

- ✅ Good:
  ```typescript
  import { type ReactNode, type FC, useState, useEffect } from 'react'

  interface ButtonProps {
    children: ReactNode
  }

  export const Button: FC<ButtonProps> = ({ children }) => {
    const [count, setCount] = useState(0)
    return <button>{children}</button>
  }
  ```

- ❌ Bad:
  ```typescript
  import React from 'react'

  interface ButtonProps {
    children: React.ReactNode
  }

  export const Button: React.FC<ButtonProps> = ({ children }) => {
    const [count, setCount] = React.useState(0)
    return <button>{children}</button>
  }
  ```

## Styling and Variants

- Use `cva` (class-variance-authority) when components have complex variants or multiple styling combinations.
- Use `cn` from the project's `tailwind-cn` util (`@/utils/tailwind-cn` or `@/shared/utils/tailwind-cn`) only when class names need **merging or conditionals**:
  - boolean or state-based classes (`isActive && '...'`)
  - optional `className` prop from the caller
  - conflicting Tailwind utilities that need `twMerge`
  - base + pseudo-class stacks (`hover:`, `focus:`, etc.) combined with other dynamic parts
- Do **not** wrap a single static class string in `cn` — use a plain `className="..."` attribute instead, even when the string lists many utilities.

- ✅ Good:

  ```tsx
  className="block w-full min-w-0 truncate"
  className="font-medium"

  className={cn(
    BASE_TAB_CLASSNAME,
    isActive && 'text-palette-white bg-brand-dark-blue border-brand-dark-blue pointer-events-none',
  )}

  className={cn('px-4 py-2 hover:bg-background focus-visible:ring-2', className)}

  className={cn('font-medium', className)}
  ```

- ❌ Bad:

  ```tsx
  className={cn('block w-full min-w-0 truncate')}
  className={cn('font-medium')}
  className={cn('z-50 h-auto max-w-sm justify-center py-2.75 text-center break-words')}
  ```

## Accessibility

- Always include the `aria-hidden` prop on icon elements to improve screen reader experience.
- Button elements that contain only icons must include an accessible label using `aria-label`.
  - Example:
    ```tsx
    <button aria-label="Close dialog">
      <CloseIcon aria-hidden />
    </button>
    ```

## Props Usage

- When passing a simple truthy boolean prop, omit the explicit `true` value.
  - Prefer:
    ```tsx
    <Component show />
    ```
  - Instead of:
    ```tsx
    <Component show={true} />
    ```
  - Use explicit `false` when needed:
    ```tsx
    <Component show={false} />
    ```

## JSX Conditionals

Extract conditions into named `const` values before using them in JSX, especially for conditional rendering. See also [constants-and-variables](constants-and-variables.md) for named conditions and return values.

- ✅ Good:

  ```tsx
  export function ResultsPanel({ items, isLoading, hasError }: Readonly<ResultsPanelProps>) {
    const isEmpty = items.length === 0
    const showSpinner = isLoading
    const showError = !isLoading && hasError
    const showList = !isLoading && !hasError && !isEmpty

    if (showSpinner) return <Spinner />
    if (showError) return <ErrorMessage />
    if (showList) return <ResultsList items={items} />

    return <EmptyState />
  }
  ```

  ```tsx
  export function Badge({ count, isDisabled }: Readonly<BadgeProps>) {
    const isVisible = count > 0 && !isDisabled

    return <div>{isVisible && <span>{count}</span>}</div>
  }
  ```

- ❌ Bad:

  ```tsx
  export function ResultsPanel({ items, isLoading, hasError }: Readonly<ResultsPanelProps>) {
    return (
      <div>
        {isLoading ? (
          <Spinner />
        ) : hasError ? (
          <ErrorMessage />
        ) : items.length === 0 ? (
          <EmptyState />
        ) : (
          <ResultsList items={items} />
        )}
      </div>
    )
  }
  ```

  ```tsx
  export function Badge(props: Readonly<BadgeProps>) {
    return <div>{props.count > 0 && !props.isDisabled && <span>{props.count}</span>}</div>
  }
  ```
