# Application Workflow

## From opening the page to each action

### Page load

1. The browser reads `index.html`, then loads `css/style.css` and `js/script.js`.
2. On `DOMContentLoaded`, `initializeApp()` checks localStorage.
3. If the storage key does not exist, three sample students are saved. Otherwise the saved JSON list is loaded.
4. The table and statistics are rendered, then form, search, sort, CSV, and table listeners are connected.

### Add

1. Enter all five values and submit **Add Student**.
2. `validateStudent()` trims and checks the fields, integer ID uniqueness, age range, marks range, and Java CSV text compatibility.
3. If valid, `addStudent()` appends the new record and `saveStudents()` persists it.
4. The form resets, the table and statistic cards refresh, and a success message appears.

### Edit/update

1. Click **Edit** for a row. Its values populate the form and the ID becomes read-only.
2. Change the desired fields and submit **Update Student**, or choose **Cancel**.
3. Validation runs while allowing the existing ID. `updateStudent()` updates name, age, course, and marks.
4. The data is saved and the view refreshes.

### Delete

1. Click **Delete** for a record.
2. The browser asks for confirmation with the student's name.
3. Cancel leaves the data unchanged. Confirm removes the record, saves it, and refreshes the table and statistics.

### Search and sort

- Typing in the search field filters immediately by partial, case-insensitive name or ID.
- Choosing a sort option sorts the currently filtered view by marks descending or name A–Z.
- Default order shows the underlying insertion/import order. Search and sort do not change saved data.

### Export

1. Click **Export CSV**.
2. The app writes each row as `id,name,age,course,marks`, with no header, and downloads `students.csv`.

### Import

1. Click **Import CSV** and choose a file.
2. The parser reads the Java-compatible five-field rows.
3. Every row is validated against existing records and earlier rows in the selected file.
4. If any row is invalid or repeats an ID, the full import is rejected and an error names the row.
5. If all rows pass, they are appended and saved together; then the table and statistics refresh.

## Add operation flowchart (ASCII)

```text
 [Fill form] -> [Submit] -> [Validate fields]
                                  |
                    +-------------+-------------+
                    |                           |
               invalid input                 valid input
                    |                           |
          [Show error; stop]            [Append student]
                                                |
                                       [Save localStorage]
                                                |
                                  [Render table + statistics]
                                                |
                                      [Show success message]
```

## Add operation flowchart (Mermaid)

```mermaid
flowchart TD
  A[Fill form] --> B[Submit]
  B --> C[Validate fields]
  C -->|Invalid| D[Show error and stop]
  C -->|Valid| E[Append student]
  E --> F[Save to localStorage]
  F --> G[Render table and statistics]
  G --> H[Show success message]
```

## Edit operation flowchart (ASCII)

```text
 [Click Edit] -> [Load row into form; lock ID]
                         |
                   [Submit changes]
                         |
                   [Validate values]
                    /           \
             invalid             valid
               |                   |
        [Show error]       [Update existing row]
                                   |
                            [Save and render]
```

## Edit operation flowchart (Mermaid)

```mermaid
flowchart TD
  A[Click Edit] --> B[Load row into form and lock ID]
  B --> C[Submit changes]
  C --> D[Validate values]
  D -->|Invalid| E[Show error]
  D -->|Valid| F[Update existing row]
  F --> G[Save and render]
```

## Delete operation flowchart (ASCII)

```text
 [Click Delete] -> [Ask for confirmation]
                         /       \
                      Cancel    Confirm
                        |          |
                     [Stop] [Remove record]
                                  |
                         [Save and render]
                                  |
                         [Show success]
```

## Delete operation flowchart (Mermaid)

```mermaid
flowchart TD
  A[Click Delete] --> B{Confirm deletion?}
  B -->|No| C[Leave data unchanged]
  B -->|Yes| D[Remove record]
  D --> E[Save and render]
  E --> F[Show success]
```

## Import operation flowchart (ASCII)

```text
 [Choose CSV] -> [Parse file] -> [Validate all rows and IDs]
                                      /          \
                                any invalid     all valid
                                    |              |
                             [Reject whole file] [Append all]
                                                     |
                                             [Save and render]
```

## Import operation flowchart (Mermaid)

```mermaid
flowchart TD
  A[Choose CSV file] --> B[Parse rows]
  B --> C[Validate fields and unique IDs]
  C -->|Any row invalid| D[Reject entire import and show row error]
  C -->|All rows valid| E[Append all imported records]
  E --> F[Save and render]
```

## Add Student sequence diagram

```mermaid
sequenceDiagram
  actor User
  participant Form as HTML form
  participant JS as JavaScript logic
  participant Store as localStorage
  participant View as Table and statistics
  User->>Form: Click Add Student
  Form->>JS: Submit field values
  JS->>JS: Validate fields and duplicate ID
  JS->>Store: Save updated student array
  JS->>View: Re-render table
  JS->>View: Recalculate statistics
  JS-->>User: Show success message
```

## Invalid input handling

```text
 [Submit form / import row]
            |
      [Run validation]
            |
   +--------+---------+----------+---------+
   |                  |          |         |
 required missing   ID exists  age invalid marks invalid
   |                  |          |         |
   +------------------+----------+---------+
                      |
             [Show specific error]
                      |
          [Do not save or change records]
```

The same validation is used for form submissions and CSV import. Import errors include the CSV line number. Browser storage failures are reported in the page feedback rather than being presented as a successful save.
