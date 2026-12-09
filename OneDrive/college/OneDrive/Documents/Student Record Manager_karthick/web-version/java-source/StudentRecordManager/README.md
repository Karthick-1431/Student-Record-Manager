# Student Record Manager (Java Console Project)

A menu-driven console application that performs CRUD operations on student
records. Data is saved automatically to `students.csv`.

## Features
- Create: add a student (ID, name, age, course, marks)
- Read: view all, search by ID, search by name
- Update: edit any field (blank = keep old value)
- Delete: remove with confirmation
- Extras: sort by marks/name, grade calculation, statistics (total, average, topper)
- Input validation and persistent file storage

## Project Structure
| File | Role |
|------|------|
| Student.java | Model (data + grade + CSV conversion) |
| StudentManager.java | Logic (CRUD, sorting, statistics, file I/O) |
| Main.java | User interface (menu and input handling) |

## How to Run
```
javac *.java
java Main
```
Requires JDK 11 or higher.

## Java Concepts Used
Classes and objects, encapsulation, ArrayList, Collections, Comparator and
lambdas, exception handling, File I/O (BufferedReader/PrintWriter),
try-with-resources, static methods, String formatting.

## Possible Improvements
JDBC + MySQL storage, Swing/JavaFX GUI, login system, export to PDF/Excel.
