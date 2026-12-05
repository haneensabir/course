// Functions shared by all pages: storage, login, navigation and registration rules.

// ---------- Storage ----------
let db = JSON.parse(localStorage.getItem('crs_db')) || JSON.parse(JSON.stringify(START_DATA));
function save() { localStorage.setItem('crs_db', JSON.stringify(db)); }
save();

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
// Makes user text safe before putting it inside HTML
const esc = text => String(text ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const findCourse = code => db.courses.find(c => c.code === code);
const students = () => db.users.filter(u => u.role === 'student');
const enrolledCount = code => students().filter(s => s.registered.includes(code)).length;
const seatsLeft = c => c.capacity - enrolledCount(c.code);
const totalHours = s => s.registered.reduce((sum, code) => sum + findCourse(code).hours, 0);
const timeText = c => `${c.days.join(' & ')} ${c.start}:00 - ${c.end}:00`;

function toast(message, ok = true) {
  let box = $('toast');
  if (!box) { box = document.createElement('div'); box.id = 'toast'; document.body.appendChild(box); }
  box.textContent = message;
  box.style.background = ok ? '#15803d' : '#b91c1c';
  box.style.display = 'block';
  clearTimeout(box.timer);
  box.timer = setTimeout(() => box.style.display = 'none', 4000);
}

// REQ-16: notifications
function notify(s, message) {
  s.notifications.unshift({ message, date: new Date().toLocaleString() });
}

// ---------- Login and navigation ----------
function currentUser() {
  return db.users.find(u => u.id === Number(localStorage.getItem('crs_user')));
}

function logout() {
  localStorage.removeItem('crs_user');
  location.href = 'index.html';
}

// Call at the top of every page: checks the role and draws the navigation bar
function startPage(role) {
  const user = currentUser();
  if (!user || user.role !== role) {
    location.replace('index.html');
    throw new Error('Not logged in');
  }
  const links = role === 'admin'
    ? [['admin-courses.html', 'Courses'], ['admin-students.html', 'Students']]
    : [['dashboard.html', 'Dashboard'], ['courses.html', 'Courses'], ['schedule.html', 'My Schedule'], ['profile.html', 'Profile']];
  const page = location.pathname.split('/').pop();
  document.body.insertAdjacentHTML('afterbegin',
    `<nav><strong>Course Registration</strong>
      ${links.map(([url, text]) => `<a href="${url}" class="${url === page ? 'active' : ''}">${text}</a>`).join('')}
      <a href="#" onclick="logout()">Logout (${esc(user.name)})</a></nav>`);
  return user;
}

// ---------- Registration rules ----------
const overlap = (a, b) => a.days.some(d => b.days.includes(d)) && a.start < b.end && b.start < a.end;

// Returns the reason the student cannot take the course, or '' if allowed
function checkRules(s, c) {
  if (!db.registrationOpen) return 'Registration window is closed.';
  if (s.registered.includes(c.code)) return 'You are already registered in this course.';
  if (s.passed.includes(c.code)) return 'You already passed this course.';
  const missing = c.prereqs.filter(p => !s.passed.includes(p));          // REQ-07
  if (missing.length) return 'Missing prerequisites: ' + missing.join(', ');
  const clash = s.registered.map(findCourse).find(other => overlap(c, other)); // REQ-08
  if (clash) return 'Time conflict with ' + clash.code;
  if (totalHours(s) + c.hours > MAX_HOURS) return `You cannot exceed ${MAX_HOURS} credit hours.`; // REQ-09
  return '';
}

function addCourse(s, c, message) {
  s.registered.push(c.code);
  s.confirmed = false;
  c.waitlist = c.waitlist.filter(id => id !== s.id);
  notify(s, message);
}

// REQ-03 + REQ-06: register
function registerCourse(s, code) {
  const c = findCourse(code);
  let error = checkRules(s, c);
  if (!error && seatsLeft(c) <= 0) error = 'Course is full. You can join the waitlist.';
  if (error) {
    notify(s, `Registration rejected for ${code}: ${error}`);
    save();
    return toast(error, false);
  }
  addCourse(s, c, `Registration confirmed for ${code}.`);
  save();
  toast('Registered in ' + code);
}

// REQ-03: drop
function dropCourse(s, code) {
  if (!db.registrationOpen) return toast('Registration window is closed.', false);
  s.registered = s.registered.filter(x => x !== code);
  s.confirmed = false;
  notify(s, `You dropped ${code}.`);
  fillSeats(findCourse(code));
  save();
  toast('Dropped ' + code);
}

// REQ-13: waitlist
function joinWaitlist(s, code) {
  const c = findCourse(code);
  const error = checkRules(s, c);
  if (error) return toast(error, false);
  if (!c.waitlist.includes(s.id)) c.waitlist.push(s.id);
  notify(s, `You joined the waitlist of ${code}.`);
  save();
  toast('Added to waitlist');
}

function leaveWaitlist(s, code) {
  const c = findCourse(code);
  c.waitlist = c.waitlist.filter(id => id !== s.id);
  save();
  toast('Removed from waitlist');
}

// When seats open, enroll waiting students in order (skip those who break a rule)
function fillSeats(c) {
  if (!db.registrationOpen) return;
  for (const id of [...c.waitlist]) {
    if (seatsLeft(c) <= 0) break;
    const s = db.users.find(u => u.id === id);
    const error = checkRules(s, c);
    if (error) notify(s, `A seat opened in ${c.code} but you were not enrolled: ${error}`);
    else addCourse(s, c, `A seat opened: you were enrolled in ${c.code} from the waitlist.`);
  }
}

// The Register / Drop / Waitlist button for a course
function actionButton(s, c) {
  const btn = (fn, text, color = '') =>
    `<button class="${color}" onclick="${fn}(user, '${c.code}'); render()">${text}</button>`;
  if (s.registered.includes(c.code)) return btn('dropCourse', 'Drop', 'red');
  if (s.passed.includes(c.code)) return '<span class="small">Passed</span>';
  if (c.waitlist.includes(s.id)) return btn('leaveWaitlist', 'Leave waitlist', 'gray');
  if (seatsLeft(c) <= 0) return btn('joinWaitlist', 'Join waitlist', 'gray');
  return btn('registerCourse', 'Register', 'green');
}
