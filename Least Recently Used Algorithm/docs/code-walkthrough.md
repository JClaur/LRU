# Least Recently Used (LRU) Algorithm

## Documentation

## 1. What This Project Does

This project is a small web app that demonstrates the **Least Recently Used (LRU)** page replacement algorithm.

The user can:

- enter a frame count
- enter a page sequence
- load sample data
- run the system
- see the result in a horizontal output table
- see the total number of page hits and page faults

In short:

- **HTML** builds the page structure
- **CSS** styles the page
- **JavaScript** controls the logic and interaction

## 2. Project Files

The project is now organized into a small static-app structure:

### `index.html`

This is the page structure and the single browser entry point.

It defines:

- the title
- the input fields
- the buttons
- the output table area
- the summary area
- the explanation section

### `assets/css/`

This folder contains the split stylesheets.

- `tokens.css` defines reusable variables such as colors and shadows
- `base.css` contains global page rules
- `layout.css` handles app sections and shared page structure
- `components.css` styles controls, banners, buttons, and summary cards
- `table.css` contains system table styling
- `responsive.css` contains media queries

### `assets/js/`

This folder contains the split browser scripts.

- `config.js` stores fixed text, sample data, and patterns
- `dom.js` caches important HTML elements
- `ui.js` contains small UI helper functions
- `validation.js` handles parsing and validation
- `lru.js` contains the LRU replacement logic
- `render.js` prepares and renders output
- `app.js` connects everything together and initializes the page

### `docs/code-walkthrough.md`

This file explains the project for students and beginners.

## 3. High-Level Flow of the App

When the page loads, this is the general flow:

1. The browser reads `index.html`
2. CSS files from `assets/css/` are loaded in order
3. JavaScript files from `assets/js/` are loaded in order
4. `dom.js` gets references to important HTML elements
5. `app.js` attaches event listeners to buttons and inputs
6. The page starts in an empty state
7. The user types data or loads a sample
8. The user clicks `Run`
9. JavaScript validates the input
10. JavaScript runs the LRU simulation
11. The output table and summary are rendered

## 4. Structure of `index.html`

The HTML file is divided into clear sections with short comments.

### Intro Section

This section contains:

- the main title
- a short explanation of what the app does

### Feedback Section

These are:

- `sampleNote`
- `alert`

Purpose:

- `sampleNote` shows helpful notes when a sample is loaded
- `alert` shows validation errors

### Controls Section

This section contains the inputs:

- `Frame Count`
- `Page Sequence`
- sample selector
- `Run` button
- `Reset` button

### Simulation Output Section

This section contains the table body:

- `stepsBody`

Purpose:

- show the page replacement steps for the current run

### Run Summary Section

This contains:

- `summaryCards`

Purpose:

- display the total page hits
- display the total page faults

### Learning Notes Section

This is the "How LRU Works" part.

It is implemented as a collapsible dropdown using the native HTML `details` and `summary` elements, so the explanation can stay available without taking up space all the time.

## 5. Structure of `assets/js/`

The JavaScript code is organized into sections by responsibility.

This is important because it makes the code easier to read and maintain.

The sequence is:

1. `config.js`
2. `dom.js`
3. `ui.js`
4. `validation.js`
5. `lru.js`
6. `render.js`
7. `app.js`

All scripts share a single namespace:

```js
window.LruApp;
```

This allows the app to stay compatible with direct browser loading without needing a bundler or ES modules.

## 6. `config.js`

This section stores fixed values used by the app.

Examples:

- the page-sequence validation pattern
- the hit marker `*`
- repeated UI text
- placeholder HTML
- sample data

## 7. `dom.js`

This file grabs HTML elements from the page and stores them in one place.

Instead of repeatedly searching the HTML every time, the rest of the scripts reuse these references.

## 8. `ui.js`

This file contains small helper functions that only manage the page state.

Examples:

- showing or clearing banners
- enabling or disabling the Run button
- removing invalid styling
- restoring placeholder output

These functions do not run the LRU algorithm.

## 9. `validation.js`

This file prepares the user input before the simulation starts.

Important tasks:

- normalize letter pages to uppercase
- parse the typed page sequence into an array
- validate frame count and sequence format
- support quiet validation while the user is typing

## 10. `lru.js`

This is the most important logic file.

It contains:

- `findLeastRecentlyUsedFrame(lastUsedSteps)`
- `simulateLruPageReplacement(frameCount, pages)`

This file decides which frame should receive each page and counts hits and faults.

## 11. `render.js`

This file prepares data for the UI and renders it into HTML.

It contains:

- `buildOutputRows(steps, frameCount)`
- `renderOutputTable(rows)`
- `renderSummary(summary)`

## 12. `app.js`

This file connects everything together.

It:

- runs validation
- calls the LRU simulation
- prepares output rows
- renders the table and summary
- loads sample data
- resets the app
- attaches event listeners
- initializes the page

This file also keeps the page behavior compatible with direct browser loading by relying on the shared `window.LruApp` namespace instead of modules.

## 13. Structure of `assets/css/`

The CSS is also grouped by purpose.

This makes it easier to scan than a single large stylesheet.

The page uses a single solid background color, while cards and panels reuse shared color variables from `tokens.css` for a more consistent surface appearance.

## 14. Beginner Glossary

### DOM

The browser's representation of the HTML page.

JavaScript can read and change it.

### Function

A reusable block of code that performs a task.

### Array

A list of values.

Example:

```js
["1", "2", "3"];
```

### Object

A structure that stores related values using named properties.

Example:

```js
{
  hits: 4,
  faults: 9
}
```

### Event Listener

Code that waits for something to happen, like a click or typing.

### Validation

Checking whether the user input follows the required rules.

### Render

Showing data on the screen by creating HTML.

## 15. Example Walkthrough

Suppose the user enters:

- frame count: `3`
- page sequence: `1 2 3 2 4`

### Step 1: page `1`

- not in memory
- page fault
- place `1` in frame 1

### Step 2: page `2`

- not in memory
- page fault
- place `2` in frame 2

### Step 3: page `3`

- not in memory
- page fault
- place `3` in frame 3

### Step 4: page `2`

- already in frame 2
- page hit
- show `*` in frame 2 for that column

### Step 5: page `4`

- not in memory
- page fault
- memory is full
- replace the least recently used frame

This step-by-step process is exactly what the code simulates.

## 16. Why the Code Is Structured This Way

This project follows a good beginner-friendly pattern:

- input handling is separate from algorithm logic
- algorithm logic is separate from rendering
- repeated text is stored in one place
- UI updates are handled by small helper functions
- files are grouped by responsibility

This is better than writing everything in one large file because:

- it is easier to read
- it is easier to debug
- it is easier to modify later
