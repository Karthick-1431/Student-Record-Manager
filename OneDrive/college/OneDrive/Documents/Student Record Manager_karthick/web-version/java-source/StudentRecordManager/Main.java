import java.util.List;
import java.util.Scanner;

/**
 * UI class: menu-driven console interface.
 */
public class Main {
    private static final Scanner sc = new Scanner(System.in);
    private static final StudentManager manager = new StudentManager("students.csv");

    public static void main(String[] args) {
        int choice;
        do {
            showMenu();
            choice = readInt("Enter your choice: ");
            switch (choice) {
                case 1: addStudent(); break;
                case 2: viewAll(); break;
                case 3: searchById(); break;
                case 4: searchByName(); break;
                case 5: updateStudent(); break;
                case 6: deleteStudent(); break;
                case 7: sortMenu(); break;
                case 8: showStatistics(); break;
                case 0: System.out.println("Data saved. Goodbye!"); break;
                default: System.out.println("Invalid choice. Try again.");
            }
        } while (choice != 0);
    }

    private static void showMenu() {
        System.out.println("\n===== STUDENT RECORD MANAGER =====");
        System.out.println("1. Add Student");
        System.out.println("2. View All Students");
        System.out.println("3. Search by ID");
        System.out.println("4. Search by Name");
        System.out.println("5. Update Student");
        System.out.println("6. Delete Student");
        System.out.println("7. Sort Students");
        System.out.println("8. Statistics");
        System.out.println("0. Exit");
        System.out.println("==================================");
    }

    // ---------- Menu actions ----------
    private static void addStudent() {
        int id = readInt("Enter ID: ");
        if (manager.findById(id) != null) {
            System.out.println("A student with this ID already exists.");
            return;
        }
        String name = readNonEmpty("Enter name: ");
        int age = readIntInRange("Enter age (1-100): ", 1, 100);
        String course = readNonEmpty("Enter course: ");
        double marks = readDoubleInRange("Enter marks (0-100): ", 0, 100);

        manager.addStudent(new Student(id, name, age, course, marks));
        System.out.println("Student added successfully.");
    }

    private static void viewAll() {
        printTable(manager.getAll());
    }

    private static void searchById() {
        int id = readInt("Enter ID to search: ");
        Student s = manager.findById(id);
        if (s == null) System.out.println("No student found with ID " + id);
        else printTable(List.of(s));
    }

    private static void searchByName() {
        String key = readNonEmpty("Enter name (or part of it): ");
        printTable(manager.searchByName(key));
    }

    private static void updateStudent() {
        int id = readInt("Enter ID of student to update: ");
        Student s = manager.findById(id);
        if (s == null) {
            System.out.println("No student found with ID " + id);
            return;
        }
        System.out.println("Leave a field blank to keep the current value.");

        System.out.print("New name [" + s.getName() + "]: ");
        String name = sc.nextLine().trim();

        System.out.print("New age [" + s.getAge() + "]: ");
        String ageStr = sc.nextLine().trim();

        System.out.print("New course [" + s.getCourse() + "]: ");
        String course = sc.nextLine().trim();

        System.out.print("New marks [" + s.getMarks() + "]: ");
        String marksStr = sc.nextLine().trim();

        try {
            Integer age = ageStr.isEmpty() ? null : Integer.valueOf(ageStr);
            Double marks = marksStr.isEmpty() ? null : Double.valueOf(marksStr);
            if (age != null && (age < 1 || age > 100)) throw new NumberFormatException();
            if (marks != null && (marks < 0 || marks > 100)) throw new NumberFormatException();

            manager.updateStudent(id,
                    name.isEmpty() ? null : name,
                    age,
                    course.isEmpty() ? null : course,
                    marks);
            System.out.println("Student updated successfully.");
        } catch (NumberFormatException e) {
            System.out.println("Invalid age or marks. Update cancelled.");
        }
    }

    private static void deleteStudent() {
        int id = readInt("Enter ID of student to delete: ");
        Student s = manager.findById(id);
        if (s == null) {
            System.out.println("No student found with ID " + id);
            return;
        }
        System.out.print("Delete " + s.getName() + "? (y/n): ");
        if (sc.nextLine().trim().equalsIgnoreCase("y")) {
            manager.deleteStudent(id);
            System.out.println("Student deleted.");
        } else {
            System.out.println("Deletion cancelled.");
        }
    }

    private static void sortMenu() {
        System.out.println("1. Sort by marks (high to low)");
        System.out.println("2. Sort by name (A-Z)");
        int c = readInt("Choose: ");
        if (c == 1) manager.sortByMarks();
        else if (c == 2) manager.sortByName();
        else { System.out.println("Invalid choice."); return; }
        printTable(manager.getAll());
    }

    private static void showStatistics() {
        if (manager.getAll().isEmpty()) {
            System.out.println("No records available.");
            return;
        }
        Student top = manager.topper();
        System.out.println("Total students : " + manager.getAll().size());
        System.out.printf("Average marks  : %.2f%n", manager.averageMarks());
        System.out.println("Topper         : " + top.getName() + " (" + top.getMarks() + ")");
    }

    // ---------- Display helper ----------
    private static void printTable(List<Student> list) {
        if (list.isEmpty()) {
            System.out.println("No records found.");
            return;
        }
        String line = "+-------+----------------------+------+-----------------+---------+-------+";
        System.out.println(line);
        System.out.println(String.format("| %-5s | %-20s | %-4s | %-15s | %-7s | %-5s |",
                "ID", "Name", "Age", "Course", "Marks", "Grade"));
        System.out.println(line);
        for (Student s : list) System.out.println(s);
        System.out.println(line);
    }

    // ---------- Input helpers (prevent crashes on bad input) ----------
    private static int readInt(String prompt) {
        while (true) {
            System.out.print(prompt);
            try {
                return Integer.parseInt(sc.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid whole number.");
            }
        }
    }

    private static int readIntInRange(String prompt, int min, int max) {
        while (true) {
            int v = readInt(prompt);
            if (v >= min && v <= max) return v;
            System.out.println("Value must be between " + min + " and " + max + ".");
        }
    }

    private static double readDoubleInRange(String prompt, double min, double max) {
        while (true) {
            System.out.print(prompt);
            try {
                double v = Double.parseDouble(sc.nextLine().trim());
                if (v >= min && v <= max) return v;
                System.out.println("Value must be between " + min + " and " + max + ".");
            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid number.");
            }
        }
    }

    private static String readNonEmpty(String prompt) {
        while (true) {
            System.out.print(prompt);
            String s = sc.nextLine().trim();
            if (!s.isEmpty() && !s.contains(",")) return s;
            System.out.println("Input cannot be empty or contain commas.");
        }
    }
}
