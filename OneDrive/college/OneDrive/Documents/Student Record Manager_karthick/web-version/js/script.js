"use strict";

// -------------------- Data storage --------------------
const STORAGE_KEY = "studentRecordManager.students.v1";
const SAMPLE_STUDENTS = [
  { id: 101, name: "Aarav Patel", age: 20, course: "Computer Science", marks: 92 },
  { id: 102, name: "Mia Chen", age: 19, course: "Information Technology", marks: 84 },
  { id: 103, name: "Noah Williams", age: 21, course: "Business Studies", marks: 76 }
];
let students = [];
let editingId = null;
let sortMode = "default";

// Load browser data, or initialize the three examples only on a first visit.
function loadStudents() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData === null) {
    // Copy sample objects so the in-memory records are separate from the template.
    // Clone each example before storing it as live application data.
    students = SAMPLE_STUDENTS.map((student) => ({ ...student }));
    saveStudents();
    return;
  }

  try {
    const parsedData = JSON.parse(savedData);
    if (!Array.isArray(parsedData)) {
      throw new Error("Saved student data is not a list.");
    }
    students = parsedData;
  } catch (error) {
    students = [];
    showMessage("Saved data could not be read. Add or import records to continue.", "error");
  }
}

// Persist the complete student list in this browser's localStorage.
function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    showMessage("Your browser could not save the changes. Check its storage settings.", "error");
    throw error;
  }
}

// -------------------- Validation --------------------
// Validate and normalize form values, returning a student or an error message.
function validateStudent(values, currentId = null, knownStudents = students) {
  const idText = String(values.id ?? "").trim();
  const name = String(values.name ?? "").trim();
  const ageText = String(values.age ?? "").trim();
  const course = String(values.course ?? "").trim();
  const marksText = String(values.marks ?? "").trim();

  if (!idText || !name || !ageText || !course || !marksText) {
    return { error: "Please fill in every field." };
  }

  const id = Number(idText);
  const age = Number(ageText);
  const marks = Number(marksText);

  if (!Number.isInteger(id)) return { error: "Student ID must be a whole number." };
  // Check each current or already-imported record for an ID collision.
  if (knownStudents.some((student) => student.id === id && student.id !== currentId)) {
    return { error: "A student with this ID already exists." };
  }
  if (name.includes(",") || course.includes(",") || /[\r\n]/.test(name) || /[\r\n]/.test(course)) {
    return { error: "Name and course cannot contain commas or line breaks because the Java CSV format uses one line per record." };
  }
  if (!Number.isInteger(age) || age < 1 || age > 100) {
    return { error: "Age must be a whole number between 1 and 100." };
  }
  if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
    return { error: "Marks must be a number between 0 and 100." };
  }

  return { student: { id, name, age, course, marks } };
}

// Calculate the letter grade using the Java project's mark thresholds.
function getGrade(marks) {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 50) return "D";
  return "F";
}

// -------------------- CRUD functions --------------------
// Add a validated student and save the updated collection.
function addStudent(student) {
  students.push(student);
  saveStudents();
}

// Update a student's editable fields without changing its ID.
function updateStudent(id, updatedStudent) {
  const student = students.find((record) => record.id === id);
  if (!student) return false;
  student.name = updatedStudent.name;
  student.age = updatedStudent.age;
  student.course = updatedStudent.course;
  student.marks = updatedStudent.marks;
  saveStudents();
  return true;
}

// Delete the student with the supplied ID and save the updated collection.
function deleteStudent(id) {
  const originalCount = students.length;
  students = students.filter((student) => student.id !== id);
  if (students.length === originalCount) return false;
  saveStudents();
  return true;
}

// Find a student by its numeric ID.
function findStudentById(id) {
  return students.find((student) => student.id === id);
}

// -------------------- Search/sort --------------------
// Return records matching the live name-or-ID search and selected sort order.
function getVisibleStudents() {
  const keyword = document.getElementById("search-input").value.trim().toLocaleLowerCase();
  // Keep the search case-insensitive while matching either the ID or name.
  // Keep only records whose ID or lowercase name contains the query.
  const filteredStudents = students.filter((student) =>
    String(student.id).includes(keyword) || student.name.toLocaleLowerCase().includes(keyword)
  );
  if (sortMode === "marks") {
    // Put higher marks before lower marks.
    return filteredStudents.sort((first, second) => second.marks - first.marks);
  }
  if (sortMode === "name") {
    // Compare names without treating letter case as significant.
    return filteredStudents.sort((first, second) => first.name.localeCompare(second.name, undefined, { sensitivity: "base" }));
  }
  return filteredStudents;
}

// -------------------- Statistics --------------------
// Calculate and display total, average, and top-scoring student.
function updateStatistics() {
  const total = students.length;
  // Reduce the list once for its total marks and once to locate the first tied topper.
  // Add each student's marks to the running total.
  const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
  // Retain the current topper unless a later student has higher marks.
  const topper = students.reduce((best, student) => student.marks > best.marks ? student : best, students[0]);

  document.getElementById("total-students").textContent = String(total);
  document.getElementById("average-marks").textContent = total ? (totalMarks / total).toFixed(2) : "0.00";
  document.getElementById("topper-name").textContent = topper ? topper.name : "—";
  document.getElementById("topper-marks").textContent = topper ? `${topper.marks} marks` : "Add a record to see the topper";
}

// -------------------- UI rendering --------------------
// Escape text before placing user-provided values into table markup.
function escapeHtml(value) {
  // Replace each HTML-sensitive character with its safe text equivalent.
  // Convert each unsafe character using the matching entity.
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

// Choose the visual badge class corresponding to a calculated grade.
function getGradeClass(grade) {
  if (grade === "A+" || grade === "A") return "grade-excellent";
  if (grade === "B" || grade === "C") return "grade-good";
  if (grade === "D") return "grade-average";
  return "grade-low";
}

// Render the currently filtered/sorted student list into the table.
function renderTable() {
  const tableBody = document.getElementById("student-table-body");
  const visibleStudents = getVisibleStudents();
  document.getElementById("record-count").textContent =
    `${visibleStudents.length} ${visibleStudents.length === 1 ? "student" : "students"}`;

  if (visibleStudents.length === 0) {
    tableBody.innerHTML = '<tr><td class="empty-cell" colspan="7">No records found</td></tr>';
    return;
  }

  // Build one escaped row of markup for every visible record.
  // Convert each student into one HTML table row.
  tableBody.innerHTML = visibleStudents.map((student) => {
    const grade = getGrade(student.marks);
    return `<tr>
      <td>${escapeHtml(student.id)}</td>
      <td class="student-name">${escapeHtml(student.name)}</td>
      <td>${escapeHtml(student.age)}</td>
      <td>${escapeHtml(student.course)}</td>
      <td>${escapeHtml(student.marks)}</td>
      <td><span class="grade-badge ${getGradeClass(grade)}">${grade}</span></td>
      <td><div class="row-actions">
        <button class="button button-small button-edit" type="button" data-action="edit" data-id="${escapeHtml(student.id)}" aria-label="Edit ${escapeHtml(student.name)}">Edit</button>
        <button class="button button-small button-delete" type="button" data-action="delete" data-id="${escapeHtml(student.id)}" aria-label="Delete ${escapeHtml(student.name)}">Delete</button>
      </div></td>
    </tr>`;
  }).join("");
}

// Refresh the table and all statistic cards after data or view changes.
function renderApp() {
  renderTable();
  updateStatistics();
}

// Show a status message and its success, error, or informational style.
function showMessage(message, type) {
  const feedback = document.getElementById("feedback");
  feedback.textContent = message;
  feedback.className = `feedback feedback-${type}`;
  feedback.hidden = false;
}

// Clear the current status message.
function clearMessage() {
  const feedback = document.getElementById("feedback");
  feedback.textContent = "";
  feedback.hidden = true;
}

// Reset the form and leave edit mode.
function resetForm() {
  document.getElementById("student-form").reset();
  document.getElementById("student-id").disabled = false;
  document.getElementById("form-title").textContent = "Add a student";
  document.getElementById("form-hint").textContent = "Enter the details below to create a student record.";
  document.getElementById("submit-button").textContent = "Add Student";
  document.getElementById("cancel-edit").hidden = true;
  editingId = null;
}

// Load the selected row into the form and switch to update mode.
function startEditing(student) {
  editingId = student.id;
  document.getElementById("student-id").value = String(student.id);
  document.getElementById("student-id").disabled = true;
  document.getElementById("student-name").value = student.name;
  document.getElementById("student-age").value = String(student.age);
  document.getElementById("student-course").value = student.course;
  document.getElementById("student-marks").value = String(student.marks);
  document.getElementById("form-title").textContent = "Update student";
  document.getElementById("form-hint").textContent = "Update the fields below. The student ID cannot be changed.";
  document.getElementById("submit-button").textContent = "Update Student";
  document.getElementById("cancel-edit").hidden = false;
  clearMessage();
  document.getElementById("student-name").focus();
  document.getElementById("student-form").scrollIntoView({ behavior: "smooth", block: "center" });
}

// Handle the add/update form submission after validation.
function handleFormSubmit(event) {
  event.preventDefault();
  const values = {
    id: document.getElementById("student-id").value,
    name: document.getElementById("student-name").value,
    age: document.getElementById("student-age").value,
    course: document.getElementById("student-course").value,
    marks: document.getElementById("student-marks").value
  };
  const result = validateStudent(values, editingId);
  if (result.error) {
    showMessage(result.error, "error");
    return;
  }

  if (editingId === null) {
    addStudent(result.student);
    showMessage("Student added successfully.", "success");
  } else {
    updateStudent(editingId, result.student);
    showMessage("Student updated successfully.", "success");
  }
  resetForm();
  renderApp();
}

// Route edit and confirmed delete actions from the student table.
function handleTableAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  const student = findStudentById(id);
  if (!student) {
    showMessage("That student record could not be found. Refresh the list and try again.", "error");
    return;
  }
  if (button.dataset.action === "edit") {
    startEditing(student);
    return;
  }
  if (button.dataset.action === "delete" && window.confirm(`Delete ${student.name}? This cannot be undone.`)) {
    if (deleteStudent(id)) {
      if (editingId === id) resetForm();
      renderApp();
      showMessage("Student deleted successfully.", "success");
    }
  }
}

// -------------------- CSV import/export --------------------
// Encode records in the Java application's headerless CSV field order.
function createCsv() {
  // The field order matches Student.toCsv() in the Java project.
  // Convert each record into the original five-column CSV line.
  return students.map((student) =>
    [student.id, student.name, student.age, student.course, student.marks].join(",")
  ).join("\r\n");
}

// Download the current student list as students.csv.
function exportCsv() {
  const csv = createCsv();
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "students.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showMessage("CSV export downloaded successfully.", "success");
}

// Parse comma-separated fields, including quoted CSV values and escaped quotes.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const source = text.replace(/^\uFEFF/, "");

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (inQuotes) {
      if (character === "\"" && source[index + 1] === "\"") {
        field += "\"";
        index += 1;
      } else if (character === "\"") {
        inQuotes = false;
      } else {
        field += character;
      }
    } else if (character === "\"" && field.length === 0) {
      inQuotes = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((value) => value.length > 0) || field.length > 0) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  if (inQuotes) throw new Error("The CSV file contains an unclosed quoted field.");
  row.push(field);
  if (row.some((value) => value.length > 0)) rows.push(row);
  return rows;
}

// Read and validate a CSV file, then merge it atomically with current records.
async function importCsv(file) {
  const rows = parseCsv(await file.text());
  if (rows.length === 0) throw new Error("The CSV file is empty.");
  const importedStudents = [];
  const combinedStudents = [...students];

  // Validate against both saved records and records already accepted in this file.
  rows.forEach((row, index) => {
    if (row.length !== 5) throw new Error(`Line ${index + 1} must contain exactly 5 fields.`);
    const result = validateStudent({
      id: row[0],
      name: row[1],
      age: row[2],
      course: row[3],
      marks: row[4]
    }, null, combinedStudents);
    if (result.error) throw new Error(`Line ${index + 1}: ${result.error}`);
    importedStudents.push(result.student);
    combinedStudents.push(result.student);
  });

  students = combinedStudents;
  saveStudents();
  renderApp();
  showMessage(`${importedStudents.length} student${importedStudents.length === 1 ? "" : "s"} imported successfully.`, "success");
}

// -------------------- Event listeners --------------------
// Connect the page controls and show a useful message if initial storage fails.
function initializeApp() {
  loadStudents();
  renderApp();
  document.getElementById("student-form").addEventListener("submit", handleFormSubmit);
  // Cancel leaves the stored record untouched and restores the add form.
  document.getElementById("cancel-edit").addEventListener("click", () => {
    resetForm();
    clearMessage();
  });
  document.getElementById("student-table-body").addEventListener("click", handleTableAction);
  document.getElementById("search-input").addEventListener("input", renderTable);
  // Update the active sort mode when the visitor chooses a different option.
  document.getElementById("sort-select").addEventListener("change", (event) => {
    sortMode = event.target.value;
    renderTable();
  });
  document.getElementById("export-button").addEventListener("click", exportCsv);
  // Open the hidden file input only when the visible import button is selected.
  document.getElementById("import-button").addEventListener("click", () => {
    document.getElementById("csv-file").click();
  });
  // Import the selected file and always clear the input so the same file can be selected again.
  document.getElementById("csv-file").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      await importCsv(file);
    } catch (error) {
      showMessage(`Import failed: ${error.message}`, "error");
    } finally {
      event.target.value = "";
    }
  });
}

document.addEventListener("DOMContentLoaded", initializeApp);
