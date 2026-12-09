/**
 * Model class: represents one student record.
 */
public class Student {
    private int id;
    private String name;
    private int age;
    private String course;
    private double marks;

    public Student(int id, String name, int age, String course, double marks) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
        this.marks = marks;
    }

    // Getters
    public int getId() { return id; }
    public String getName() { return name; }
    public int getAge() { return age; }
    public String getCourse() { return course; }
    public double getMarks() { return marks; }

    // Setters (id is not changeable)
    public void setName(String name) { this.name = name; }
    public void setAge(int age) { this.age = age; }
    public void setCourse(String course) { this.course = course; }
    public void setMarks(double marks) { this.marks = marks; }

    /** Grade based on marks. */
    public String getGrade() {
        if (marks >= 90) return "A+";
        if (marks >= 80) return "A";
        if (marks >= 70) return "B";
        if (marks >= 60) return "C";
        if (marks >= 50) return "D";
        return "F";
    }

    /** Converts the record to one CSV line for saving in a file. */
    public String toCsv() {
        return id + "," + name + "," + age + "," + course + "," + marks;
    }

    /** Creates a Student from one CSV line. */
    public static Student fromCsv(String line) {
        String[] p = line.split(",");
        return new Student(
                Integer.parseInt(p[0].trim()),
                p[1].trim(),
                Integer.parseInt(p[2].trim()),
                p[3].trim(),
                Double.parseDouble(p[4].trim()));
    }

    @Override
    public String toString() {
        return String.format("| %-5d | %-20s | %-4d | %-15s | %-7.2f | %-5s |",
                id, name, age, course, marks, getGrade());
    }
}
