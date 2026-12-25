---
paths:
  - '**/*.ts'
  - '**/*.tsx'
---

# Constants and Variables

### Magic Numbers and Constants

When a function or component contains magic numbers, extract them as constants above the function where they are used, using `SCREAMING_SNAKE_CASE`:

- Timing values: `const DEBOUNCE_TIME = 5000`
- Time calculations: `const ONE_HOUR = 1000 * 60 * 60`
- Large numbers: `const ONE_MILLION = 1_000_000` (use numeric separators for readability)
- Default values: `const MAX_IMAGES = 4`
- Configuration values: `const DEFAULT_TIMEOUT = 3000`

This applies even when the value is used only once — magic numbers and non-obvious literals always deserve a named constant.

### ClassName constants

Extract Tailwind/class strings to `SCREAMING_SNAKE_CASE` **only when the same string is used more than once in the same file**.

- Keep single-use class strings inline on `className`.
- Do **not** wrap a static single-use class in `cn()`.
- Inline classes work better with Tailwind IntelliSense, sorting, hover previews.

**Exception:** magic numbers and non-obvious literals still get named constants even when used once — this relaxation applies to **class strings only**.

- ✅ Good:

  ```tsx
  const INFO_ICON_CLASSNAME = 'text-subtitle size-4.5 shrink-0'

  <FilledMapPinIcon className={INFO_ICON_CLASSNAME} />
  <FilledMapPinIcon className={INFO_ICON_CLASSNAME} />
  <Text className="font-medium" />
  <TooltipAbsolute className="z-50 h-auto max-w-sm justify-center py-2.75 text-center break-words" />
  <span className={cn(hasFilterGap && 'mt-2')} />

  const ONE_MILLION = 1_000_000
  const isPriceInMillions = value >= ONE_MILLION
  ```

- ❌ Bad:

  ```tsx
  const RESUME_TEXT_CLASSNAME = 'font-medium'

  <Text className={cn(RESUME_TEXT_CLASSNAME, className)} />
  <Text className={cn('font-medium')} />
  <span className={cn('mt-2')} />

  if (value >= 1_000_000) return `${value / 1_000_000}mi`
  ```

### Intermediate Values

For calculations, formatting, and intermediate values within a function, create constants in `camelCase` within the function scope. This improves readability and makes the code self-documenting:

- Template strings: `const formattedValue = `${value}px``
- Calculations: `const total = a + b`
- Function results: `const rounded = Math.ceil(value)`
- Boolean conditions: `const isDesktop = variant === 'desktop'`
- Complex expressions: `const hasValidData = data && data.length > 0`

### Named Return Values

Do not return the result of another function or expression directly. Assign it to a `const` first, then return that value.

**Exception — object literals:** returning a plain object literal at the `return` statement is allowed. Do not introduce an intermediate `const` only to wrap the return value.

- ✅ Good:

  ```typescript
  const formattedTotal = formatCurrency(total)
  return formattedTotal

  const activeItems = items.filter((item) => item.isActive)
  return activeItems

  return { text, segments: resumeSegments }
  ```

- ❌ Bad:

  ```typescript
  return formatCurrency(total)
  return items.filter((item) => item.isActive)

  const filtersResume = { text, segments: resumeSegments }
  return filtersResume
  ```

### Named Conditions

Extract complex or multi-part conditions into a descriptive `const` before using them in `if`, loops, or JSX. Name the constant after the intent, not the mechanics.

- ✅ Good:

  ```typescript
  const canSubmit = isValid && !isSubmitting && hasChanges
  if (canSubmit) submitForm()

  const isEligibleForDiscount = user?.isActive && orderTotal >= MIN_ORDER_VALUE
  ```

  ```tsx
  const showEmptyState = !isLoading && items.length === 0
  if (showEmptyState) return <EmptyState />
  ```

- ❌ Bad:

  ```typescript
  if (isValid && !isSubmitting && hasChanges) submitForm()
  if (user?.isActive && orderTotal >= MIN_ORDER_VALUE) applyDiscount()
  ```

Prefer returning the constant (or a value derived from it) rather than inlining the expression at the return — except for object literals (see exception above).
