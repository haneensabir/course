// Starting data of the system
var START = {
  open: true,   // registration window
  users: [
    { id: 1, role: "admin", name: "Admin", email: "admin@uni.edu", password: "admin123" },
    { id: 2, role: "student", name: "Sara Ahmed", email: "sara@uni.edu", password: "123456",
      phone: "", passed: ["CS101", "MATH101"], courses: [], confirmed: false, messages: [] },
    { id: 3, role: "student", name: "Omar Ali", email: "omar@uni.edu", password: "123456",
      phone: "", passed: ["CS101"], courses: ["CS202"], confirmed: false, messages: [] }
  ],
  courses: [
    { code: "CS101", name: "Programming", dept: "CS", hours: 3, doctor: "Dr. Hany", days: ["Sun"], start: 8, end: 10, seats: 30, needs: [], info: "Programming basics.", waiting: [] },
    { code: "CS201", name: "Data Structures", dept: "CS", hours: 3, doctor: "Dr. Mona", days: ["Sun", "Tue"], start: 10, end: 12, seats: 30, needs: ["CS101"], info: "Lists, stacks and trees.", waiting: [] },
    { code: "CS202", name: "Database Systems", dept: "CS", hours: 3, doctor: "Dr. Karim", days: ["Mon"], start: 10, end: 12, seats: 1, needs: ["CS101"], info: "ERD and SQL.", waiting: [] },
    { code: "CS301", name: "Algorithms", dept: "CS", hours: 3, doctor: "Dr. Mona", days: ["Wed"], start: 12, end: 14, seats: 25, needs: ["CS201"], info: "Sorting and searching.", waiting: [] },
    { code: "SE301", name: "Software Engineering", dept: "SE", hours: 3, doctor: "Dr. Nour", days: ["Tue"], start: 11, end: 13, seats: 30, needs: ["CS101"], info: "UML and testing.", waiting: [] },
    { code: "MATH201", name: "Linear Algebra", dept: "Math", hours: 3, doctor: "Dr. Samir", days: ["Wed"], start: 8, end: 10, seats: 40, needs: ["MATH101"], info: "Vectors and matrices.", waiting: [] },
    { code: "IT210", name: "Networks", dept: "IT", hours: 4, doctor: "Dr. Laila", days: ["Thu"], start: 9, end: 12, seats: 30, needs: [], info: "Network basics.", waiting: [] },
    { code: "HU101", name: "Technical Writing", dept: "HU", hours: 2, doctor: "Dr. Dina", days: ["Thu"], start: 13, end: 15, seats: 50, needs: [], info: "Writing reports.", waiting: [] }
  ]
};
