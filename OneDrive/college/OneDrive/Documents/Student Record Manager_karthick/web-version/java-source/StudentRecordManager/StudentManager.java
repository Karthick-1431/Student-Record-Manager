import java.io.*;
import java.util.*;

/**
 * Logic class: performs all CRUD operations and handles file storage.
 */
public class StudentManager {
    private final List<Student> students = new ArrayList<>();
    private final String fileName;

    public StudentManager(String fileName) {
        this.fileName = fileName;
        loadFromFile();
    }

    // ---------- CREATE ----------
    public boolean addStudent(Student s) {
        if (findById(s.getId()) != null) {
            return false; // duplicate ID
        }
        students.add(s);
        saveToFile();
        return true;
    }

    // ---------- READ ----------
    public List<Student> getAll() {
        return students;
    }

    public Student findById(int id) {
        for (Student s : students) {
            if (s.getId() == id) return s;
        }
        return null;
    }

    public List<Student> searchByName(String keyword) {
        List<Student> result = new ArrayList<>();
        for (Student s : students) {
            if (s.getName().toLowerCase().contains(keyword.toLowerCase())) {
                result.add(s);
            }
        }
        return result;
    }

    // ---------- UPDATE ----------
    public boolean updateStudent(int id, String name, Integer age, String course, Double marks) {
        Student s = findById(id);
        if (s == null) return false;
        if (name != null) s.setName(name);
        if (age != null) s.setAge(age);
        if (course != null) s.setCourse(course);
        if (marks != null) s.setMarks(marks);
        saveToFile();
        return true;
    }

    // ---------- DELETE ----------
    public boolean deleteStudent(int id) {
        Student s = findById(id);
        if (s == null) return false;
        students.remove(s);
        saveToFile();
        return true;
    }

    // ---------- EXTRA FEATURES ----------
    public void sortByMarks() {
        students.sort((a, b) -> Double.compare(b.getMarks(), a.getMarks()));
    }

    public void sortByName() {
        students.sort(Comparator.comparing(s -> s.getName().toLowerCase()));
    }

    public Student topper() {
        if (students.isEmpty()) return null;
        return Collections.max(students, Comparator.comparingDouble(Student::getMarks));
    }

    public double averageMarks() {
        if (students.isEmpty()) return 0;
        double sum = 0;
        for (Student s : students) sum += s.getMarks();
        return sum / students.size();
    }

    // ---------- FILE HANDLING ----------
    private void saveToFile() {
        try (PrintWriter pw = new PrintWriter(new FileWriter(fileName))) {
            for (Student s : students) {
                pw.println(s.toCsv());
            }
        } catch (IOException e) {
            System.out.println("Error saving data: " + e.getMessage());
        }
    }

    private void loadFromFile() {
        File f = new File(fileName);
        if (!f.exists()) return; // first run: no file yet
        try (BufferedReader br = new BufferedReader(new FileReader(f))) {
            String line;
            while ((line = br.readLine()) != null) {
                if (line.trim().isEmpty()) continue;
                try {
                    students.add(Student.fromCsv(line));
                } catch (Exception e) {
                    System.out.println("Skipping bad line: " + line);
                }
            }
        } catch (IOException e) {
            System.out.println("Error loading data: " + e.getMessage());
        }
    }
}
