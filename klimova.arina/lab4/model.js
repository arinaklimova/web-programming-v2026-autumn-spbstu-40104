export class Course {
    constructor(courseId, title, students = []) {
        this.courseId = courseId;
        this.title = title;
        this.students = [...students];
    }

    addStudent(student) {
        if (!this.students.some((s) => s.id === student.id)) {
            this.students.push(student);
        }
    }

    removeStudent(studentId) {
        this.students = this.students.filter(
            (student) => student.id !== studentId
        );
    }

    get studentCount() {
        return this.students.length;
    }
}