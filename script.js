// =========================
// Lesson 3.1 - let & const
// =========================

const fullName = "Jason Tordilla";
let yearLevel = 3;
let section = "D";

console.log(fullName);
console.log(yearLevel);
console.log(section);

yearLevel = 4;

console.log(yearLevel);

const university = "East Systems College of Rizal";
let semester = "1st Semester";
const favoriteLanguage = "JavaScript";

console.log(university);
console.log(semester);
console.log(favoriteLanguage);

// =========================
// Lesson 3.2 - Data Types
// =========================

const student = {
    fullName: "Jason Tordilla",
    age: 22,
    birthDate: "2004-03-21",
    course: "BSIT",
    isEnrolled: true,
    subjects: [
        "Programming",
        "Networking",
        "Web Development",
        "Database"
    ]
};

console.log(student.fullName);
console.log(student.subjects[2]);

console.log(typeof student);
console.log(typeof student.fullName);
console.log(typeof student.age);
console.log(typeof student.isEnrolled);
console.log(typeof student.subjects);

console.log(Array.isArray(student.subjects));
