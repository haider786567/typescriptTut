// =============================================
// 1. TYPE INFERENCE
// =============================================
// TypeScript automatically infers types from values
let inferredString = "Hello";          // inferred: string
let inferredNumber = 42;               // inferred: number
let inferredBoolean = true;            // inferred: boolean
let inferredArray = [1, 2, 3];         // inferred: number[]

// Use case: API response handling where the shape is obvious
function fetchUser() {
  return { id: 1, name: "Alice" };     // return type inferred
}

const user = fetchUser();
console.log("Inferred user:", user.name);

// =============================================
// 2. TYPE ANNOTATIONS
// =============================================
// Explicitly telling TypeScript the type — required for params & empty vars
let annotatedName: string = "Bob";
let annotatedAge: number;
annotatedAge = 25;

// Use case: function parameters need explicit types
function greet(name: string, age: number): string {
  return `Hello, I'm ${name} and I'm ${age} years old.`;
}

console.log(greet(annotatedName, annotatedAge));

// Use case: empty variable that gets assigned later
let config: { host: string; port: number };
config = { host: "localhost", port: 3000 };
console.log("Server config:", config);

// =============================================
// 3. PRIMITIVE TYPES
// =============================================
const str: string = "TypeScript";
const num: number = 3.14;
const bool: boolean = false;
const n: null = null;
const u: undefined = undefined;
const sym: symbol = Symbol("unique");
const big: bigint = 9007199254740991n;

console.log("Primitives:", str, num, bool, n, u, sym, big);

// Use case: strict validation of primitive values
function processInput(input: string | number | boolean): void {
  if (typeof input === "string") {
    console.log(`String input (${input.length} chars): ${input}`);
  } else if (typeof input === "number") {
    console.log(`Number input (squared): ${input * input}`);
  } else {
    console.log(`Boolean input: ${input ? "yes" : "no"}`);
  }
}

processInput("hello");
processInput(7);
processInput(true);

// =============================================
// 4. ENUMS
// =============================================
// Numeric enum — auto-increments from 0
enum Direction {
  North,
  East,
  South,
  West,
}

// String enum — explicit values, better for debugging/serialization
enum HttpStatus {
  Ok = "OK",
  NotFound = "NOT_FOUND",
  InternalError = "INTERNAL_ERROR",
}

// Use case: representing direction in a game or navigation system
function move(direction: Direction): void {
  const dirNames = ["North", "East", "South", "West"];
  console.log(`Moving ${dirNames[direction]}`);
}

move(Direction.North);
move(Direction.East);

// Use case: HTTP response handling with enum
function handleResponse(status: HttpStatus): void {
  switch (status) {
    case HttpStatus.Ok:
      console.log("Request succeeded");
      break;
    case HttpStatus.NotFound:
      console.log("Resource not found");
      break;
    case HttpStatus.InternalError:
      console.log("Server error");
      break;
  }
}

handleResponse(HttpStatus.Ok);
handleResponse(HttpStatus.NotFound);

// =============================================
// 5. ARRAYS
// =============================================
const numbers: number[] = [10, 20, 30, 40, 50];
const names: Array<string> = ["Alice", "Bob", "Charlie"];

// Use case: processing collections of data
function sumAll(values: number[]): number {
  return values.reduce((acc, v) => acc + v, 0);
}

console.log(`Sum of numbers: ${sumAll(numbers)}`);

// Use case: readonly arrays prevent mutation
const readOnlyList: readonly string[] = ["a", "b", "c"];
// readOnlyList.push("d"); // ❌ Error: Property 'push' does not exist on type 'readonly string[]'
console.log("Readonly array:", readOnlyList);

// =============================================
// 6. TUPLES
// =============================================
// Fixed-length array where each position has a specific type
const httpResponse: [number, string] = [200, "OK"];
const userInfo: [string, number, boolean] = ["Alice", 30, true];
const coordinate: [number, number] = [10.5, -3.2];

// Use case: API response as [statusCode, statusText]
function parseResponse(response: [number, string]): void {
  const [code, text] = response;
  console.log(`Response ${code}: ${text}`);
}

parseResponse(httpResponse);

// Use case: CSV-like row data
type CsvRow = [string, number, string];
const rows: CsvRow[] = [
  ["Alice", 30, "Engineer"],
  ["Bob", 25, "Designer"],
  ["Charlie", 35, "Manager"],
];

for (const [name, age, role] of rows) {
  console.log(`${name} (${age}) — ${role}`);
}

// =============================================
// 7. any vs unknown vs never
// =============================================

// --- any (avoid in new code) ---
let anything: any = 42;
anything = "now I'm a string";
anything = { key: "value" };
// No type checking at all — defeats the purpose of TypeScript
console.log("any value:", anything);

// --- unknown (type-safe alternative to any) ---
let safeUnknown: unknown = "hello";

// ❌ Can't use without narrowing:
// safeUnknown.toUpperCase(); // Error: Object is of type 'unknown'

// ✅ Must narrow the type first:
if (typeof safeUnknown === "string") {
  console.log("Unknown narrowed to string:", safeUnknown.toUpperCase());
}

// Use case: parsing unknown API data
function parseApiData(data: unknown): void {
  if (
    data !== null &&
    typeof data === "object" &&
    "id" in data &&
    typeof (data as any).id === "number"
  ) {
    console.log("Valid API data with id:", (data as { id: number }).id);
  } else {
    console.log("Invalid API data");
  }
}

parseApiData({ id: 1, name: "test" });
parseApiData("not an object");

// --- never (values that should never occur) ---
function throwError(message: string): never {
  throw new Error(message);
}

// Use case: exhaustive switch checking
type Animal = "dog" | "cat" | "bird" | "fish";
type Sound = "bark" | "meow" | "chirp" | "blub";

function getAnimalSound(animal: Animal): Sound {
  switch (animal) {
    case "dog":
      return "bark";
    case "cat":
      return "meow";
    case "bird":
      return "chirp";
    case "fish":
      return "blub";
    default:
      // If we add a new animal and forget to handle it here,
      // TypeScript will error because it can't assign 'never' to 'Sound'
      // Actually with strict mode, we need exhaustive check:
      return animal satisfies never;
  }
}

console.log("Dog sound:", getAnimalSound("dog"));
console.log("Cat sound:", getAnimalSound("cat"));

// =============================================
// 8. UNION TYPES
// =============================================

// A value that can be one of several types
type Id = string | number;
type Result<T> =
  | { status: "success"; data: T }
  | { status: "error"; message: string };

// Use case: function accepting multiple input types
function formatId(id: Id): string {
  if (typeof id === "string") {
    return `ID: ${id.toUpperCase()}`;
  }
  return `ID: ${id.toString().padStart(6, "0")}`;
}

console.log(formatId("abc"));
console.log(formatId(42));

// Use case: discriminated union for state management
function processResult(result: Result<{ name: string }>): void {
  if (result.status === "success") {
    // TypeScript narrows the type — 'data' is available, 'message' is not
    console.log("Success:", result.data.name);
  } else {
    // Here 'message' is available, 'data' is not
    console.log("Error:", result.message);
  }
}

processResult({ status: "success", data: { name: "Alice" } });
processResult({ status: "error", message: "Something went wrong" });

console.log("\nAll concepts demonstrated successfully!");
