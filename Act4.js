// ========================================
// ACTIVITY 1.2 OOP RECAP
// SCHOOL ENROLLMENT SYSTEM
// ========================================


// ========================================
// ABSTRACTION
// ========================================
class Person {
    constructor(name, age) {
        if (this.constructor === Person) {
            throw new Error("Person is an abstract class.");
        }

        this.name = name;
        this.age = age;
    }

    displayInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}


// ========================================
// INHERITANCE
// Person -> Student
// ========================================
class Student extends Person {
    constructor(name, age, studentId) {
        super(name, age);
        this.studentId = studentId;
    }

    study() {
        console.log(`${this.name} is studying.`);
    }

    displayStudent() {
        console.log(
            `Student: ${this.name} | Age: ${this.age} | ID: ${this.studentId}`
        );
    }
}


// ========================================
// INHERITANCE
// Person -> Teacher
// ========================================
class Teacher extends Person {
    constructor(name, age, teacherId) {
        super(name, age);
        this.teacherId = teacherId;
    }

    teach() {
        console.log(`${this.name} is teaching.`);
    }

    displayTeacher() {
        console.log(
            `Teacher: ${this.name} | Age: ${this.age} | ID: ${this.teacherId}`
        );
    }
}


// ========================================
// SUBJECT CLASS
// ========================================
class Subject {
    constructor(code, name, teacher) {
        this.code = code;
        this.name = name;
        this.teacher = teacher;
    }

    displaySubject() {
        console.log(
            `Subject: ${this.code} - ${this.name} | Teacher: ${this.teacher.name}`
        );
    }
}


// ========================================
// ENROLLMENT CLASS
// ========================================
class Enrollment {
    constructor(student, subject) {
        this.student = student;
        this.subject = subject;
    }

    enroll() {
        console.log(
            `${this.student.name} successfully enrolled in ${this.subject.name}.`
        );
    }

    displayEnrollment() {
        console.log(
            `Student: ${this.student.name} | Subject: ${this.subject.name}`
        );
    }
}


// ========================================
// OBJECT LITERAL 1
// ========================================
const school = {
    name: "ABC School",
    location: "Philippines",
    schoolYear: "2026-2027"
};


// ========================================
// OBJECT LITERAL 2
// ========================================
const enrollmentRules = {
    minimumAge: 5,
    maximumSubjects: 8,
    enrollmentOpen: true
};


// ========================================
// 3 ARRAYS
// ========================================

// Array 1
const students = [
    new Student("Juan Dela Cruz", 18, "S001"),
    new Student("Maria Santos", 19, "S002")
];

// Array 2
const teachers = [
    new Teacher("Mr. Reyes", 35, "T001"),
    new Teacher("Ms. Cruz", 30, "T002")
];

// Array 3
const subjects = [
    new Subject("CS101", "Programming", teachers[0]),
    new Subject("MATH101", "Mathematics", teachers[1])
];


// ========================================
// 4+ OBJECTS
// ========================================
const student1 = students[0];
const student2 = students[1];
const teacher1 = teachers[0];
const subject1 = subjects[0];


// ========================================
// LOOP 1 - STUDENTS
// ========================================
console.log("=== STUDENTS ===");

for (let i = 0; i < students.length; i++) {
    students[i].displayStudent();
}


// ========================================
// LOOP 2 - TEACHERS
// ========================================
console.log("\n=== TEACHERS ===");

for (let teacher of teachers) {
    teacher.displayTeacher();
}


// ========================================
// LOOP 3 - SUBJECTS
// ========================================
console.log("\n=== SUBJECTS ===");

subjects.forEach(function(subject) {
    subject.displaySubject();
});


// ========================================
// 3 CONDITIONALS
// ========================================

// Conditional 1
if (student1.age >= enrollmentRules.minimumAge) {
    console.log("\nStudent is eligible for enrollment.");
} else {
    console.log("\nStudent is not eligible for enrollment.");
}


// Conditional 2
if (enrollmentRules.enrollmentOpen) {
    console.log("Enrollment is currently open.");
} else {
    console.log("Enrollment is currently closed.");
}


// Conditional 3
if (subjects.length <= enrollmentRules.maximumSubjects) {
    console.log("Student can enroll in more subjects.");
} else {
    console.log("Maximum number of subjects reached.");
}


// ========================================
// ENROLLMENT OBJECTS
// ========================================
const enrollment1 = new Enrollment(student1, subjects[0]);
const enrollment2 = new Enrollment(student2, subjects[1]);


// ========================================
// ENROLL STUDENTS
// ========================================
console.log("\n=== ENROLLMENT ===");

enrollment1.enroll();
enrollment2.enroll();


// ========================================
// SCHOOL INFORMATION
// ========================================
console.log("\n=== SCHOOL INFORMATION ===");
console.log(`School: ${school.name}`);
console.log(`Location: ${school.location}`);
console.log(`School Year: ${school.schoolYear}`);