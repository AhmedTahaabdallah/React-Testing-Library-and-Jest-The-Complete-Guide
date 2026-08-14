# React Testing Library & Jest Playground

![React](https://img.shields.io/badge/React-19-blue)
![Jest](https://img.shields.io/badge/Jest-Latest-red)
![React%20Testing%20Library](https://img.shields.io/badge/React%20Testing%20Library-Latest-orange)
![MSW](https://img.shields.io/badge/MSW-Latest-purple)
![Status](https://img.shields.io/badge/Status-Completed-success)

A practical repository for learning and experimenting with **React Testing Library, Jest, and MSW** through real-world testing scenarios and practical examples.

This repository contains the practical examples and concepts covered while completing the course:

**React Testing Library and Jest: The Complete Guide**

The goal was not only to learn testing syntax, but to understand how to build reliable, maintainable, and user-focused tests for real-world React applications.

---

## ✅ Course Completed

**React Testing Library and Jest: The Complete Guide**

The course has been completed, and the main concepts have been implemented through practical examples in this repository.

---

## 📚 Topics Covered

### Testing Fundamentals

- Element Query System
- Understanding ARIA Roles
- Jest Matchers
- Querying Elements by Labels
- Getting Help with Query Functions
- Query Function Escape Hatches
- Query Function Fallbacks
- Testing Table Contents
- Avoiding unnecessary `beforeEach`

### React `act()`

- Understanding the `act()` function
- How React Testing Library handles `act()`
- Using `act()` with React Testing Library
- Understanding `act(...)` warnings
- Handling asynchronous updates
- Understanding when `act()` is required

### Async Testing

- Async/Await
- Handling asynchronous updates
- Understanding `act(...)` warnings
- Synchronizing assertions with UI updates
- Testing asynchronous component behavior

### Mocking

- Jest Mock Functions
- Mocking dependencies
- Testing component behavior with mocked functions

### Data Fetching & API Mocking

- Mocking API Requests with MSW
- Request Handlers
- Testing Data Fetching
- Inspecting Component State
- Fake Routes
- Reusable Mock Server Setup
- Reusable `createServer` Function

### Authentication Testing

- Testing Authentication
- Testing authenticated and unauthenticated states
- Understanding Test Execution Order
- Scoping Test Hooks
- Limiting Test Execution
- Debugging Tests
- API Caching Issues
- Test Isolation

---

## 🧠 Key Learnings

Throughout the course, the focus was not only on writing assertions, but also on understanding how reliable tests should be designed.

### User-focused Testing

Tests should focus on how users interact with the application rather than testing implementation details.

### Test Isolation

Each test should be as independent as possible.

Shared state, API caching, or previous test execution should not unexpectedly affect another test.

### Asynchronous Testing

Modern React applications contain many asynchronous operations.

Understanding `async/await`, `act()`, and asynchronous UI updates is essential for writing reliable tests.

### API Mocking

Using **MSW** makes it possible to test API-driven components without depending on real backend services.

### Authentication

Authentication scenarios require testing different application states, including authenticated and unauthenticated users.

### Debugging

Understanding how to debug tests is just as important as writing them.

---

## 🛠️ Tech Stack

- React 19
- React Testing Library
- Jest
- MSW (Mock Service Worker)
- JavaScript

---

## 🎯 Project Goals

- Build a strong foundation in frontend testing.
- Learn how to write tests from the user's perspective.
- Understand effective element querying strategies.
- Understand React state updates during testing.
- Learn when and why `act()` is required.
- Practice asynchronous testing.
- Mock API requests without relying on real backend services.
- Test authentication flows.
- Understand test execution order and hook scoping.
- Build isolated and reliable tests.
- Learn how to debug failing tests.
- Understand API caching and test isolation.
- Build reusable testing infrastructure.
- Write maintainable and reliable tests.
- Apply testing principles to real-world React applications.

---

## 🚀 Next Step

The next step is to apply the concepts learned in this course to more advanced scenarios, especially:

- Testing React Query
- Testing Server State
- Testing Query Hooks
- Testing Mutations
- Testing Cache Updates
- Testing Query Invalidation
- Testing asynchronous server-state behavior

The goal is to move from learning individual testing techniques to applying them in realistic React applications.

---

## 📌 Repository Status

**Course: Completed ✅**

This repository will continue to evolve as the testing concepts are applied to more advanced React scenarios.

More practical examples will be added as I continue learning and applying testing best practices.