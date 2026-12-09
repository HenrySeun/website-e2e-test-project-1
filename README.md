# Playwright website-e2e-test-project-1

## Overview

This project contains an end-to-end (E2E) test automation framework built with **Playwright and JavaScript** to validate website functionality, user interactions, and application behaviour.

The project focuses on developing reliable automated test cases, implementing assertions, working with locators, and organising test scripts using Playwright's testing capabilities.

## Tech Stack

- **Playwright** – End-to-end test automation.
- **JavaScript** – Test scripting and programming logic.
- **Node.js** – JavaScript runtime environment.
- **Git & GitHub** – Version control and source code management.

## Project Structure

```text
Playwright TODO Project/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── Fixtures/
│
├── tests/
│   ├── example.spec.js
│   ├── fixturesDemo.spec.ts
│   └── to_demo.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Testing Coverage

The project includes test scenarios covering:

- Page navigation and loading.
- Page title validation.
- Element visibility assertions.
- Locator strategies using `getByRole()`.
- User interactions and element clicking.
- Test organisation using Playwright's `test()` function.
- Assertions using Playwright's `expect()` API.
- JavaScript fundamentals and test data handling.
- Fixtures and reusable test configurations.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HenrySeun/website-e2e-test-project-1.git
```

### 2. Navigate to the Project Directory

```bash
cd website-e2e-test-project-1
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run a Specific Test File

```bash
npx playwright test tests/example.spec.js
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run Tests in UI Mode

```bash
npx playwright test --ui
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

## Test Reports

After executing the test suite, generate and view the HTML report using:

```bash
npx playwright show-report
```

Playwright generates test results and execution reports to help identify failed tests and investigate issues.

## Version Control

Git is used to manage project changes and maintain version history.

The `.gitignore` file excludes generated reports, test results, installed dependencies, and environment files from version control.

## Project Objectives

- Develop maintainable end-to-end automation tests.
- Validate website functionality through automated testing.
- Improve test coverage and execution reliability.
- Apply reusable testing practices.
- Establish a foundation for continuous integration and continuous testing.

## Author

**Henry Obada**

QA Automation | Playwright | JavaScript | Software Testing
