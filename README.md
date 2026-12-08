# Unit_test_in_TS

## Different types of unit tests

- **Unit Test**

Test one small piece of code in isolation.

Example: Does a function correctly calculate the total price of an order?

Fast, numerous, and usually don't require a database or browser.


- **Integration tests**

Test whether several pieces work together.

Example: Does the task service correctly save a task to the database?

May use a real database, HTTP server, or other infrastructure.


- **Functional / end-to-end tests**

Test whether the application behaves correctly from the user's perspective.

Example: Can a user open the application, create a task, and see it in the task list?

Usually exercise the application through its UI or public API.

### A key distinction

- A unit test asks:

Does this function produce the correct result?

- An integration test asks:

Do these components work correctly together?

- A functional test asks:

Can the user accomplish the intended task?


# TypeScript Testing Guide

## 1. Testing Libraries

| Library | What it does |
|---|---|
| Vitest | Runs tests, provides assertions, mocks, and test utilities. |
| Jest | An alternative test runner with similar capabilities. |
| Testing Library | Tests UI components through the way users interact with them. |
| Playwright | Automates a real browser for end-to-end tests. |
| Supertest | Sends HTTP requests to a Node.js server during API tests. |
| MSW | Intercepts network requests and provides mock API responses. |

### How the libraries fit together

Your TypeScript code can be tested using different tools depending on what you want to verify.

| Library | Purpose |
|---|---|
| Vitest | Runs unit and integration tests. |
| Testing Library | Tests UI components. |
| Supertest | Tests HTTP endpoints. |
| Playwright | Tests a running application in a browser. |

---

## 2. Running Tests with Vitest

### Watch mode

```bash
npm test
```

Starts Vitest in watch mode. It reruns tests as you edit files.

### Run tests once

```bash
npm run test:run
```

Runs the tests once and exits. This is useful for CI pipelines.

---

## 3. Vitest Syntax

| Syntax | Meaning |
|---|---|
| `describe()` | Groups related tests into a suite. |
| `test()` or `it()` | Defines one test case. |
| `expect()` | Takes the actual result you want to check. |
| `toBe()` | Asserts that the actual value equals the expected value. |

You can use `it()` instead of `test()`. They do the same thing.

**Documentation:** [Vitest — Writing Tests](https://main.vitest.dev/guide/learn/writing-tests)

---

## 4. Assertions

Assertions are used to verify that the actual result matches the expected result.

| Assertion | What it checks |
|---|---|
| `toBe()` | Strict equality for primitive values and reference identity for objects. |
| `toEqual()` | Equality of object or array contents. |
| `toStrictEqual()` | More exact object equality, including certain structural differences. |
| `toBeTruthy()` | Value is truthy. |
| `toBeFalsy()` | Value is falsy. |
| `toBeNull()` | Value is `null`. |
| `toThrow()` | A function throws an error. |
| `toContain()` | An array or string contains a value. |

---

## 5. How to Decide What to Test

A common beginner mistake is to write tests only for the happy path.

Instead, consider three categories.

### Happy path

The input is valid and the operation succeeds.

**Example:** Adding a task with a valid title.

### Edge cases

The input is unusual but potentially valid.

**Examples:**
- An empty task list.
- A one-character title.
- A very long title.

### Error cases

The operation should fail in a controlled way.

**Examples:**
- Creating a task with a blank title.
- Accessing a nonexistent task.

---

## 6. Mocks, Spies, and Stubs

A **mock** is a replacement for a real dependency that lets us control its behavior during a test.

For example, instead of contacting a real server, we can make `fetch()` return a predictable response.

Vitest provides `vi.fn()` and `vi.spyOn()` for creating mocks and spies.

| Concept | Description |
|---|---|
| Mock | Replaces or simulates behavior. |
| Spy | Observes calls to a function, including arguments and call count. |
| Stub | Provides a controlled replacement, usually returning a fixed value. |

---

## 7. Integration Testing

### Installing Supertest

```bash
npm install express
npm install -D supertest @types/supertest
```

Supertest allows you to test the actual HTTP request/response behavior.

You aren't directly calling the controller function. You're interacting with the application through its HTTP interface.

> **Important:** An example using an in-memory array keeps the code simple. In a real application, you should reset the database or create isolated test data before each test. Otherwise, tests can interfere with one another.

### What should an integration test verify?

#### For a service connected to a database

- Does the service correctly save data?
- Does the repository correctly retrieve the saved data?
- Are database constraints handled correctly?
- Does a transaction roll back when something fails?
- Are relationships between entities stored correctly?

#### For HTTP APIs

- HTTP status codes.
- Response structure and values.
- Validation errors.
- Authentication and authorization.
- Interaction with the real service or database when appropriate.

### When should you mock dependencies?

A good guideline:

| Test | Database | External API |
|---|---|---|
| Unit test of business logic | Mock | Mock |
| Service integration test | Real test database | Usually mock |
| Repository integration test | Real test database | Not applicable |
| API integration test | Depends on what you're testing | Usually mock |
| End-to-end test | Test database or isolated environment | Real or controlled test service |

---

## 8. Functional Testing

Now let's test a complete feature.

Imagine a web application with a task form:

1. The user enters a title.
2. The user clicks **Create task**.
3. The application sends a request to the API.
4. The task appears in the list.

This is an excellent candidate for a functional test.

There are two common ways to do it.

### Option A: API-level functional tests

You test a feature through its HTTP interface, without opening a browser.

This allows you to verify the behavior of an application through its API.

### Option B: Browser-based functional tests with Playwright

Install Playwright:

```bash
npm init playwright@latest
```

Playwright allows you to automate a real browser and test complete user journeys.

**Documentation:** [Playwright — Writing Tests and Interactions](https://playwright.dev/docs/writing-tests#interactions)

