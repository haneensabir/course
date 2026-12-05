// Starting data. It is saved in the browser (localStorage), so there is no server.
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
const MIN_HOURS = 12;
const MAX_HOURS = 18;

function course(code, name, dept, hours, instructor, days, start, end, capacity, prereqs, description) {
  return { code, name, dept, hours, instructor, days, start, end, capacity, prereqs, description, waitlist: [] };
}

function student(id, name, email, passed, registered) {
  return { id, role: 'student', name, email, password: '123456', phone: '', department: 'CS',
           passed, registered, confirmed: false, notifications: [] };
}

const START_DATA = {
  registrationOpen: true,
  users: [
    { id: 1, role: 'admin', name: 'Admin', email: 'admin@uni.edu', password: 'admin123' },
    student(2, 'Sara Ahmed', 'sara@uni.edu', ['CS101', 'MATH101'], []),
    student(3, 'Omar Ali', 'omar@uni.edu', ['CS101'], ['CS202'])
  ],
  courses: [
    course('CS101', 'Introduction to Programming', 'CS', 3, 'Dr. Hany', ['Sun'], 8, 10, 30, [], 'Programming basics: variables, loops and functions.'),
    course('CS201', 'Data Structures', 'CS', 3, 'Dr. Mona', ['Sun', 'Tue'], 10, 12, 30, ['CS101'], 'Arrays, lists, stacks, queues and trees.'),
    course('CS202', 'Database Systems', 'CS', 3, 'Dr. Karim', ['Mon'], 10, 12, 1, ['CS101'], 'ERD, SQL and normalization.'),
    course('CS301', 'Algorithms', 'CS', 3, 'Dr. Mona', ['Wed'], 12, 14, 25, ['CS201'], 'Sorting, searching and complexity.'),
    course('SE301', 'Software Engineering', 'SE', 3, 'Dr. Nour', ['Tue'], 11, 13, 30, ['CS101'], 'Requirements, UML and testing.'),
    course('MATH101', 'Calculus I', 'Math', 3, 'Dr. Samir', ['Mon'], 8, 10, 40, [], 'Limits, derivatives and integrals.'),
    course('MATH201', 'Linear Algebra', 'Math', 3, 'Dr. Samir', ['Wed'], 8, 10, 40, ['MATH101'], 'Vectors and matrices.'),
    course('IT210', 'Computer Networks', 'IT', 4, 'Dr. Laila', ['Thu'], 9, 12, 30, [], 'Network layers and protocols.'),
    course('HU101', 'Technical Writing', 'HU', 2, 'Dr. Dina', ['Thu'], 13, 15, 50, [], 'Writing reports and documentation.')
  ]
};
