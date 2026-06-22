# TypeScript Core Concepts

## 1. Type Inference

TypeScript automatically infers the type of a variable based on its value. You don't always need to explicitly annotate the type.

```typescript
let name = "Alice";   // inferred as string
let age = 30;         // inferred as number
let isActive = true;  // inferred as boolean
```

**Use case:** Saves boilerplate when the type is obvious from initialization. Prefer inference over annotation for simple assignments.

---

## 2. Type Annotations

Explicitly telling TypeScript what type a variable or function parameter/return should be.

```typescript
let name: string = "Alice";
let age: number = 30;
let add: (a: number, b: number) => number = (a, b) => a + b;
```

**Use case:** Required when TypeScript cannot infer the type (e.g., function parameters, empty variables, return types you want to enforce). Also valuable for documenting intent.

---

## 3. Primitive Types

The basic building blocks: `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`.

```typescript
let str: string = "hello";
let num: number = 42;
let bool: boolean = true;
let n: null = null;
let u: undefined = undefined;
let sym: symbol = Symbol("key");
let big: bigint = 100n;
```

**Use case:** Every TypeScript program rests on these. They map directly to JavaScript runtime types.

---

## 4. Enums

A way to define a set of named constants. TypeScript offers numeric and string enums.

```typescript
enum Direction {
  Up,      // 0
  Down,    // 1
  Left,    // 2
  Right,   // 3
}

enum Status {
  Success = "SUCCESS",
  Failure = "FAILURE",
  Pending = "PENDING",
}
```

**Use case:** Group related constants (status codes, directions, days of week, roles). String enums are preferred for readability and debugging.

---

## 5. Arrays

Typed arrays ensure all elements match a specific type.

```typescript
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"];  // generic syntax
let readonlyNumbers: readonly number[] = [1, 2, 3];
```

**Use case:** Collections of homogeneous data — lists of users, IDs, scores, etc.

---

## 6. Tuples

Fixed-length arrays where each position has a specific type.

```typescript
let pair: [string, number] = ["age", 30];
let httpResponse: [number, string] = [200, "OK"];
let optional: [string, number?] = ["hello"];
```

**Use case:** Representing structured data with a fixed schema — key-value pairs, API responses, coordinates [x, y], CSV rows.

---

## 7. `any` vs `unknown` vs `never`

### `any` — opt-out of type checking
```typescript
let value: any = 42;
value = "hello";
value.toUpperCase(); // no error, but may crash at runtime
```

### `unknown` — type-safe `any`
```typescript
let value: unknown = 42;
value.toUpperCase(); // ❌ Error: Object is of type 'unknown'
if (typeof value === "string") {
  value.toUpperCase(); // ✅ narrowed to string
}
```

### `never` — represents values that never occur
```typescript
function throwError(msg: string): never {
  throw new Error(msg);  // never returns
}
function infiniteLoop(): never {
  while (true) {}  // never reaches end
}
```

**Comparison:**

| Type      | Can assign anything? | Can use methods without narrowing? | When to use                          |
|-----------|---------------------|-------------------------------------|--------------------------------------|
| `any`     | ✅ Yes              | ✅ Yes (dangerous)                  | Migration only — avoid in new code   |
| `unknown` | ✅ Yes              | ❌ No (must narrow first)           | Unknown API responses, user input     |
| `never`   | ❌ No               | N/A                                 | Exhaustive checks, unreachable code   |

**Use case for `never`:** Exhaustive switch-case checks — TypeScript will error if you miss a branch.

---

## 8. Union Types

A value that can be one of several types. Defined with `|`.

```typescript
let id: string | number;
id = "abc123";  // ✅
id = 42;        // ✅
id = true;      // ❌ Error

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "triangle"; base: number; height: number };
```

**Use case:** Values that legitimately come in multiple forms — function parameters (string | string[]), API responses (success | error), discriminated unions for state management.

---

## Cheat Sheet

| Concept       | Syntax Example                          | Best For                        |
|---------------|-----------------------------------------|---------------------------------|
| Inference     | `let x = 5`                             | Simple assignments              |
| Annotation    | `let x: number = 5`                     | Parameters, empty vars          |
| Primitives    | `string`, `number`, `boolean`           | Basic values                    |
| Enum          | `enum Color { Red, Green }`             | Named constants                 |
| Array         | `number[]`, `Array<string>`             | Homogeneous collections         |
| Tuple         | `[string, number]`                      | Fixed-schema data               |
| any           | `let x: any`                            | Migration only                  |
| unknown       | `let x: unknown`                        | Unknown data (safe)             |
| never         | `function x(): never`                   | Unreachable / exhaustive checks |
| Union         | `string \| number`                      | Multiple possible types         |
