# PART B: PRACTICES

## Project Objective

The main objective is to develop a web application that facilitates the management of courses, students, instructors and schedules in a professional training center. The application must allow a smooth interaction between different users (administrators, instructors, students) and offer features to efficiently manage daily operations.

## Key Features

### 1. Course Management

- Create, update and delete courses.
- Associate courses with categories or areas of expertise.
- Manage schedules and classrooms.

### 2. Student Management

- Register students with detailed profiles.
- Track course enrollments.
- History of courses taken and performance.

### 3. Instructor Management

- Register and manage instructor profiles.
- Associate instructors with the courses they teach.
- Track student evaluations and feedback.

### 4. Scheduling and Timetables

- Manage calendars for courses and events.
- Notifications for schedule changes.
- Integrate personal calendars for students and instructors.

### 5. User Portal

- Dashboard for each type of user (administrator, instructor, student).
- Access to relevant information and management tools.
- Internal messaging system for communication.

### 6. Reports and Analytics

- Generate reports on enrollment, attendance, and performance.
- Analyze trends to improve training programs.

## Work to Do

### Part 1: Database Design

1. Identify the main entities needed for the system, such as:
    - Courses: Includes course details, category, and duration.
    - Students: Personal information, course history.
    - Instructors: Contact details, courses taught.
    - Enrollments: Link between students and courses.
    - Schedules: Details of course sessions.
2. Draw an ERD showing the relationships between these entities.
3. Make sure to include the appropriate primary and foreign keys for each entity.

### Part 2: Creation of models

- Create all the models representing the entities of your ERD

### Part 3: Developing endpoints for the following features

- Implement endpoints to add, edit, and delete courses.
- Make sure courses can be associated with categories.
- Add the ability to manage schedules and classrooms for each course.

## Running the API

Install dependencies and make sure MongoDB is running locally:

```powershell
npm install
$env:MONGODB_URI = "mongodb://127.0.0.1:27017/course_management"
npm run dev
```

The API listens on port 3000 by default. Set `$env:PORT` to use another port.

### Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET, POST | `/api/categories` | List or create course categories |
| GET, POST | `/api/courses` | List or create courses |
| GET, PUT, PATCH, DELETE | `/api/courses/:courseId` | Read, update, or delete a course |
| POST | `/api/students` | Create a student |
| POST | `/api/courses/:courseId/students` | Enroll an existing student with `{ "studentId": "..." }` |
| GET, POST | `/api/classrooms` | List or create classrooms |
| GET, PUT, PATCH, DELETE | `/api/classrooms/:classroomId` | Read, update, or delete a classroom |
| GET, POST | `/api/courses/:courseId/schedules` | List or add a course schedule |
| PUT, PATCH, DELETE | `/api/schedules/:scheduleId` | Update or delete a schedule |

Course creation expects `title` and `durationHours`; `description` and `category` are optional.
Schedule creation expects `classroomId`, `startsAt`, and `endsAt` (ISO 8601 date strings).

## Generating the ER diagram

Run `docs/analysis.sql` on your MySQL server. In MySQL Workbench, use **Database > Reverse Engineer**,
select the `course_management` schema, then arrange the EER diagram and export it as a PNG to
`docs/analysis.png`. The entity and relationship notes are in `docs/analysis.txt`.
