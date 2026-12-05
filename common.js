// Code used by all pages

// ---------- Save and load (in the browser) ----------
var db = JSON.parse(localStorage.getItem("simpleDB")) || START;

function save() {
  localStorage.setItem("simpleDB", JSON.stringify(db));
}
save();

// ---------- Small helpers ----------
function get(id) { return document.getElementById(id); }

// read an input, and remove < > so nobody can type HTML
function value(id) { return get(id).value.replace(/[<>]/g, "").trim(); }

function getCourse(code) { return db.courses.find(c => c.code == code); }
function getStudents() { return db.users.filter(u => u.role == "student"); }
function seatsLeft(c) { return c.seats - getStudents().filter(s => s.courses.includes(c.code)).length; }
function time(c) { return c.days.join(", ") + " " + c.start + ":00 - " + c.end + ":00"; }

function totalHours(s) {
  var total = 0;
  for (var code of s.courses) total += getCourse(code).hours;
  return total;
}

// send a notification to a student
function notify(s, text) { s.messages.unshift(text); }

// ---------- Login and menu ----------
function logout() {
  localStorage.removeItem("userId");
  location.href = "index.html";
}

function startPage(role) {
  var user = db.users.find(u => u.id == localStorage.getItem("userId"));
  if (!user || user.role != role) location.href = "index.html";

  var menu = '<a href="dashboard.html">Dashboard</a><a href="courses.html">Courses</a>' +
             '<a href="schedule.html">My Schedule</a><a href="profile.html">Profile</a>';
  if (role == "admin") menu = '<a href="admin-courses.html">Courses</a><a href="admin-students.html">Students</a>';

  document.body.insertAdjacentHTML("afterbegin", "<nav>" + menu + '<a href="#" onclick="logout()">Logout</a></nav>');
  return user;
}

// ---------- Registration rules ----------
function isConflict(a, b) {
  var sameDay = a.days.some(day => b.days.includes(day));
  return sameDay && a.start < b.end && b.start < a.end;
}

// returns the problem, or "" if the student can register
function checkRules(s, c) {
  if (!db.open) return "Registration is closed";
  if (s.courses.includes(c.code)) return "Already registered";
  if (s.passed.includes(c.code)) return "You already passed this course";
  for (var code of c.needs) {
    if (!s.passed.includes(code)) return "Missing prerequisite " + code;
  }
  for (var code of s.courses) {
    if (isConflict(c, getCourse(code))) return "Time conflict with " + code;
  }
  if (totalHours(s) + c.hours > 18) return "Maximum is 18 credit hours";
  return "";
}

function addToStudent(s, c) {
  s.courses.push(c.code);
  s.confirmed = false;
  c.waiting = c.waiting.filter(id => id != s.id);
  notify(s, "You are registered in " + c.code);
}

function register(s, code) {
  var c = getCourse(code);
  var problem = checkRules(s, c);
  if (problem == "" && seatsLeft(c) <= 0) problem = "Course is full";

  if (problem == "") addToStudent(s, c);
  else notify(s, code + " rejected: " + problem);
  save();
  alert(problem || "Registered successfully");
}

function drop(s, code) {
  if (!db.open) return alert("Registration is closed");
  s.courses = s.courses.filter(x => x != code);
  s.confirmed = false;
  notify(s, "You dropped " + code);
  fillSeats(getCourse(code));
  save();
}

// ---------- Waitlist ----------
function joinWaitlist(s, code) {
  var c = getCourse(code);
  var problem = checkRules(s, c);
  if (problem != "") return alert(problem);
  c.waiting.push(s.id);
  notify(s, "You joined the waitlist of " + code);
  save();
}

// when a seat is empty, register the next waiting student
function fillSeats(c) {
  for (var id of [...c.waiting]) {
    var s = db.users.find(u => u.id == id);
    if (seatsLeft(c) > 0 && checkRules(s, c) == "") addToStudent(s, c);
  }
}

// Register, Drop or Waitlist button
function button(s, c) {
  if (s.passed.includes(c.code)) return "Passed";
  if (c.waiting.includes(s.id)) return "In waitlist";
  var action = "register", text = "Register";
  if (seatsLeft(c) <= 0) { action = "joinWaitlist"; text = "Join waitlist"; }
  if (s.courses.includes(c.code)) { action = "drop"; text = "Drop"; }
  return `<button onclick="${action}(user, '${c.code}'); show()">${text}</button>`;
}
