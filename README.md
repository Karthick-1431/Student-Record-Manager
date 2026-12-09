# Student Record Manager

A lightweight student-record application that runs in your browser. Manage student details, calculate grades and class statistics, and keep records saved on the current device without a server or installation.

## Features

- Add, view, search, update, and delete student records.
- Search live by student name or ID; sort by marks or name.
- Calculate grades, total students, average marks, and topper automatically.
- Validate required values, unique IDs, age (1–100), and marks (0–100).
- Save records in browser `localStorage`; load three examples on first use.
- Import and export the Java project's headerless `id,name,age,course,marks` CSV format.
- Responsive layout, grade badges, and confirmation before deleting.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6)
- Browser `localStorage` and File/Blob APIs

No frameworks, libraries, CDN links, backend, or package installation are needed. The app works offline after its files are available locally.

The original Java console project from `StudentRecordManager.zip` is also included in `java-source/StudentRecordManager/` for reference. It is not needed to run the web app.

## Screenshots

Add your screenshots here:

- `![Main dashboard](docs/screenshots/dashboard.png)`
- `![Mobile layout](docs/screenshots/mobile.png)`

## Run locally

1. Open the project or cloned repository folder (the folder containing this `README.md`).
2. Double-click `index.html` to open it in a modern browser.
3. Alternatively, open the project folder in Visual Studio Code and use the Live Server extension.

The app is static. Local browser storage is scoped to the browser and the page's origin; use the same browser and address to see the same saved records.

## How to use

1. **Add:** Fill in ID, name, age, course, and marks, then choose **Add Student**. IDs must be unique; age must be 1–100 and marks 0–100. Names and courses cannot contain commas or line breaks, matching the Java CSV format.
2. **Edit:** Choose **Edit** in a row, change the fields, and choose **Update Student**. The ID stays fixed. Choose **Cancel** to leave edit mode.
3. **Delete:** Choose **Delete** and confirm the prompt.
4. **Search:** Enter any part of a name or an ID in the search box. Results update as you type.
5. **Sort:** Choose default order, marks (high to low), or name (A–Z).
6. **Export:** Choose **Export CSV** to download `students.csv` with no header row, in the Java field order.
7. **Import:** Choose **Import CSV** and select a compatible CSV file. Imported rows are appended; the entire import is rejected if a row is invalid or an ID duplicates an existing or imported record. Imports do not replace current records.

## Folder structure

```text
Student-Record-Manager/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── java-source/
│   └── StudentRecordManager/
│       ├── Main.java
│       ├── Student.java
│       ├── StudentManager.java
│       └── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── HOSTING.md
│   ├── STRUCTURE.md
│   └── WORKFLOW.md
└── README.md
```

## Documentation

- [Project structure and Java-to-JavaScript mapping](docs/STRUCTURE.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [Application workflow](docs/WORKFLOW.md)
- [Free hosting guide](docs/HOSTING.md)

## Future improvements

- Add an option to clear or back up browser data.
- Add pagination and more filters for large student lists.
- Add automated browser tests and optional import preview.
- Add accessible theme choices and printable reports.

## Author and license

- **Author:** `[Add your name]`
- **License:** `[Choose a license, e.g. MIT]`
