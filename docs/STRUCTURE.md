# Project Structure

## Folder and file tree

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

## Purpose of each file

| File | Purpose |
|---|---|
| `index.html` | Semantic page layout, form fields, statistics, controls, and student table. Loads the stylesheet and JavaScript. |
| `css/style.css` | Theme, responsive card and table layout, interactive states, and grade colors. |
| `js/script.js` | Student model operations, validation, local storage, rendering, search, sorting, statistics, and CSV file handling. |
| `java-source/StudentRecordManager/Student.java` | Original Java student model from the supplied source archive; retained for reference. |
| `java-source/StudentRecordManager/StudentManager.java` | Original Java CRUD, sorting, statistics, and CSV persistence logic. |
| `java-source/StudentRecordManager/Main.java` | Original Java console menu and input handling. |
| `java-source/StudentRecordManager/README.md` | README from the original Java console project. |
| `README.md` | Project introduction, features, local use, and documentation links. |
| `docs/STRUCTURE.md` | File overview, function list, and Java-to-JavaScript mapping. |
| `docs/ARCHITECTURE.md` | Application layers, data model, design choices, and architecture diagrams. |
| `docs/WORKFLOW.md` | User action flows, flowcharts, sequence, and error handling. |
| `docs/HOSTING.md` | Free static hosting instructions and deployment troubleshooting. |

## Functions in `js/script.js`

| Function | Description |
|---|---|
| `loadStudents()` | Load saved records or initialize sample records on first use. |
| `saveStudents()` | Store the complete record list in localStorage. |
| `validateStudent()` | Validate required fields, unique ID, ranges, and CSV-compatible text. |
| `getGrade()` | Calculate the letter grade from marks. |
| `addStudent()` | Append a validated student and persist it. |
| `updateStudent()` | Update a student's name, age, course, and marks while keeping its ID. |
| `deleteStudent()` | Remove one student by ID and persist the list. |
| `findStudentById()` | Find a record by numeric ID. |
| `getVisibleStudents()` | Filter by the live search and apply the chosen sort order. |
| `updateStatistics()` | Recalculate and display total, average, and topper. |
| `escapeHtml()` | Encode special HTML characters in record text before rendering markup. |
| `getGradeClass()` | Map a grade to its color-badge class. |
| `renderTable()` | Render the filtered and sorted records or the empty-state row. |
| `renderApp()` | Refresh the table and statistics together. |
| `showMessage()` | Display a success, error, or informational message. |
| `clearMessage()` | Hide the current feedback message. |
| `resetForm()` | Reset form values and leave edit mode. |
| `startEditing()` | Populate the form from a record and enter update mode. |
| `handleFormSubmit()` | Validate submitted form data and call add or update. |
| `handleTableAction()` | Handle table Edit and confirmed Delete button clicks. |
| `createCsv()` | Serialize records as headerless Java-compatible CSV rows. |
| `exportCsv()` | Download the records as `students.csv`. |
| `parseCsv()` | Parse CSV rows, including quoted fields and escaped quotes. |
| `importCsv()` | Validate and append all records from an imported CSV file atomically. |
| `initializeApp()` | Load data, render the initial page, and connect event listeners. |

Small arrow callbacks are used for array transformations and event handlers; their surrounding named operation describes their purpose.

## Java class and method mapping

| Java class or method | Web version |
|---|---|
| `Student` fields and constructor | Plain JavaScript student object: `{ id, name, age, course, marks }`. |
| `Student.getGrade()` | `getGrade(marks)` |
| `Student.toCsv()` | `createCsv()` serializes each student in the same field order. |
| `Student.fromCsv()` | `parseCsv()` reads CSV fields; `validateStudent()` converts and validates them into student objects. |
| `StudentManager.addStudent()` | `addStudent(student)` |
| `StudentManager.getAll()` | The in-memory `students` array, displayed by `renderTable()`. |
| `StudentManager.findById()` | `findStudentById(id)` |
| `StudentManager.searchByName()` | Name and ID filtering inside `getVisibleStudents()`. |
| `StudentManager.updateStudent()` | `updateStudent(id, updatedStudent)` |
| `StudentManager.deleteStudent()` | `deleteStudent(id)` |
| `StudentManager.sortByMarks()` / `sortByName()` | Sort branches in `getVisibleStudents()`. |
| `StudentManager.topper()` / `averageMarks()` | `updateStatistics()` |
| `StudentManager.loadFromFile()` / `saveToFile()` | `loadStudents()` / `saveStudents()` using localStorage instead of a local file. |
| `Main.java` menu and input helpers | HTML form and buttons, event handlers, and browser validation messages. |
| `Main.viewAll()` / search actions | `renderTable()` and live `getVisibleStudents()` filtering. |
| `Main.sortMenu()` / `showStatistics()` | Sort selector and statistics cards. |
