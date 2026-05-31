# Dynamic Poll Dashboard

## Overview

This project is a React application that integrates the Chart.js library using the React `useEffect` hook. The application allows users to vote for their favorite JavaScript framework and displays the results in a dynamic bar chart that updates in real time.

The purpose of this project is to demonstrate how React can interact with a non-React JavaScript library through side effects, state synchronization, and proper cleanup techniques.

## Features

* Vote for React, Vue, or Angular.
* Real-time vote tracking using React state.
* Dynamic bar chart visualization powered by Chart.js.
* Automatic chart updates when votes change.
* Proper use of `useEffect` for Chart.js integration.
* Cleanup function that destroys the chart instance to prevent memory leaks and rendering errors.

## Technologies Used

* React
* JavaScript (ES6+)
* Vite
* Chart.js

## Project Structure

```text
src/
├── App.jsx
├── main.jsx
├── index.css
```

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project folder:

```bash
cd poll-dashboard
```

Install dependencies:

```bash
npm install
```

Install Chart.js:

```bash
npm install chart.js
```

## Running the Application

Start the development server:

```bash
npm run dev
```

Open the URL displayed in the terminal (typically http://localhost:5173) in your browser.

## How It Works

The application maintains vote counts using React state.

When the vote state changes:

1. The `useEffect` hook runs.
2. If a Chart.js instance does not exist, a new chart is created.
3. If the chart already exists, the existing dataset is updated.
4. The chart's `.update()` method is called to refresh the visualization.

A cleanup function destroys the chart instance when the component unmounts, preventing memory leaks and duplicate chart instances.

## Test Cases

### Normal Test Cases

#### Test Case 1: Vote for React

Action:

* Click the "Vote React" button multiple times.

Expected Result:

* React vote count increases.
* React bar grows accordingly.

Result:

* Passed.

#### Test Case 2: Vote for Vue

Action:

* Click the "Vote Vue" button multiple times.

Expected Result:

* Vue vote count increases.
* Vue bar grows accordingly.

Result:

* Passed.

#### Test Case 3: Vote for Angular

Action:

* Click the "Vote Angular" button multiple times.

Expected Result:

* Angular vote count increases.
* Angular bar grows accordingly.

Result:

* Passed.

### Edge Test Cases

#### Edge Case 1: No Votes Cast

Action:

* Load the application without clicking any buttons.

Expected Result:

* All vote counts remain at zero.
* Chart displays correctly.

Result:

* Passed.

#### Edge Case 2: Rapid Voting

Action:

* Click the same voting button rapidly many times.

Expected Result:

* Vote count remains accurate.
* Chart updates correctly without errors.

Result:

* Passed.

#### Edge Case 3: Alternating Votes

Action:

* Alternate between React, Vue, and Angular votes rapidly.

Expected Result:

* All counts remain synchronized with the chart.
* No rendering issues occur.

Result:

* Passed.

## Learning Objectives

This project demonstrates:

* React state management with `useState`
* Side effects with `useEffect`
* DOM integration using `useRef`
* Synchronizing React state with external libraries
* Proper cleanup of third-party resources
* Dynamic data visualization with Chart.js

---

## Youtube
https://www.youtube.com/watch?v=NKb872KTOz0

## Author

Denniz Garza
