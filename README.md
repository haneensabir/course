# Course Registration System

HTML + CSS + JavaScript only. No installation and no server.

## How to run
Unzip the folder and open `index.html` in Chrome or Edge.

| Account | Email | Password |
|---|---|---|
| Student | sara@uni.edu | 123456 |
| Student | omar@uni.edu | 123456 |
| Admin | admin@uni.edu | admin123 |

To reset the data: press F12, open Console, run `localStorage.clear()` and refresh.

## Files and team members
| File | Content | Member |
|---|---|---|
| index.html, css/style.css, navigation in js/common.js | Login, Sign Up, shared design | 2 |
| dashboard.html | Student dashboard | 3 |
| courses.html | Catalog, search, register | 4 |
| course.html | Course details | 5 |
| schedule.html | Timetable, drop, PDF | 6 |
| admin-courses.html | Courses and capacity | 7 |
| admin-students.html, profile.html | Students and profile | 8 |
| js/data.js, js/common.js | Data and registration rules | shared |

## Requirements
| REQ | Where |
|---|---|
| 01 | index.html |
| 02 | courses.html, course.html |
| 03 | registerCourse / dropCourse in common.js |
| 04 | schedule.html |
| 05 | admin-courses.html |
| 06 | registerCourse (seatsLeft) |
| 07, 08, 09 | checkRules in common.js (minimum hours: schedule.html) |
| 10 | courses.html |
| 11 | admin-students.html |
| 12 | admin-courses.html (Max seats) |
| 13 | joinWaitlist / fillSeats in common.js |
| 14 | profile.html |
| 15 | schedule.html |
| 16 | notify in common.js, shown in dashboard.html |

## Limitation
This is a frontend prototype: data and passwords are stored as plain text in the browser.
A real system needs a server, a database and hashed passwords.
