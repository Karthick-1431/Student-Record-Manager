# Architecture

## Overview

Student Record Manager is a client-side, single-page static application. The browser loads `index.html`, styles it with CSS, and runs `script.js`. No server, framework, database, or network connection is required. It can be opened locally or deployed to any static web host.

The original Java implementation is retained under `java-source/StudentRecordManager/` for comparison. These source files are reference material only; the browser application does not compile or execute them.

## Layers

| Layer | Files | Responsibility |
|---|---|---|
| Presentation | `index.html`, `css/style.css` | Show the form, statistics, search/sort controls, messages, and student table. |
| Logic | `js/script.js` | Validate input, perform CRUD, calculate grades/statistics, filter/sort, and process CSV. |
| Data | Browser `localStorage` | Persist the full student list on the current browser and origin. |

## Architecture diagram (ASCII)

```text
 +----------------------+       user input/actions
 | Browser / Visitor    | ----------------------------+
 +----------------------+                             |
          |                                            v
          | loads                             +----------------------+
          +----------------------------------> | Presentation layer   |
                                                | index.html + CSS    |
                                                +----------+-----------+
                                                           |
                                                form/events | render
                                                           v
                                                +----------------------+
                                                | Logic layer          |
                                                | script.js            |
                                                +-----+-----------+----+
                                                      |           |
                                        save/load     |           | CSV files
                                                      v           v
                                             +---------------+  Download/
                                             | localStorage  |  upload
                                             +---------------+
```

## Architecture diagram (Mermaid)

```mermaid
flowchart TD
  Visitor[Browser visitor] -->|opens| HTML[Presentation: HTML and CSS]
  HTML -->|events and form values| Logic[Logic: JavaScript]
  Logic -->|render results| HTML
  Logic <-->|load and save JSON| Storage[(Browser localStorage)]
  Logic -->|download or parse| CSV[CSV files]
  CSV -->|selected file| Logic
```

## Data model

Each student is a plain JavaScript object:

| Field | Type | Rule |
|---|---|---|
| `id` | Number (integer) | Required and unique among current records. It stays fixed when editing. |
| `name` | String | Required after trimming; commas and line breaks are not accepted so rows remain compatible with the original Java CSV reader. |
| `age` | Number (integer) | Required; inclusive range 1–100. |
| `course` | String | Required after trimming; commas and line breaks are not accepted for Java CSV compatibility. |
| `marks` | Number | Required; finite value in the inclusive range 0–100. Decimal marks are allowed. |

Grade is derived rather than stored: 90+ is A+, 80–89.99 is A, 70–79.99 is B, 60–69.99 is C, 50–59.99 is D, and below 50 is F. `localStorage` uses the key `studentRecordManager.students.v1` and stores a JSON array. Three sample records are written only when this key does not exist.

## Component interaction

1. `initializeApp()` reads browser storage, renders initial records, and attaches listeners.
2. Form submission calls `validateStudent()`, then `addStudent()` or `updateStudent()`.
3. A successful data operation calls `saveStudents()`; `renderApp()` updates the table and statistic cards.
4. Search and sort change only the displayed view; they do not reorder or modify the stored array.
5. Table actions locate a student by ID. Edit reuses the form; Delete asks for browser confirmation.
6. CSV export serializes records in the original Java order. CSV import validates every row and duplicate ID before appending the import as one operation.

## Java console version and web version

| Topic | Java console version | Browser web version |
|---|---|---|
| User interface | Numbered text menu and console prompts | HTML form, table, cards, and buttons |
| Student representation | `Student` class with getters/setters | Plain object with `id`, `name`, `age`, `course`, and `marks` |
| Business logic | `StudentManager` methods | Functions in `js/script.js` |
| Persistent data | `students.csv` in the program's working directory | JSON in browser `localStorage`; CSV remains available for transfer |
| Search | Separate ID and partial-name menu actions | One live case-insensitive name-or-ID field |
| Sorting | Mutates the manager's list | Sorts a filtered display copy; default insertion order remains intact |
| Input errors | Console messages and repeat prompts | Inline feedback messages |
| Hosting | Requires a Java runtime to execute | Static files run in a browser or static host |

## Design decisions

- **No dependencies:** standard browser APIs make the app simple to open offline and deploy to free static hosting.
- **Local persistence:** `localStorage` replaces the Java program's file storage without introducing a backend. Data belongs to the current browser and origin; it is not shared or synchronized.
- **Headerless CSV:** import/export preserves the Java project order `id,name,age,course,marks`, with one record per line and no header.
- **Non-destructive imports:** imported rows are appended only if all rows are valid and have unique IDs. This avoids silently replacing local records.
- **Derived grades and statistics:** these values are calculated from marks and the current list, so they cannot become stale after updates.
- **Safe table rendering:** user-controlled strings are HTML-escaped before insertion into the table.
- **Immutable IDs while editing:** matches the original Java update operation, which looks up a record by ID and updates other fields only.
