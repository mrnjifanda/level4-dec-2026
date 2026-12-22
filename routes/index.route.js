const { Router } = require('express');
const router = Router();

const indexController = require('../src/controllers/index.controller');
const { requireJsonObject, validateObjectId } = require('../src/middlewares/index.middleware');

router.get('/courses', indexController.getCourses);
router.get('/courses/:courseId', validateObjectId('courseId'), indexController.getCourse);
router.post('/courses', requireJsonObject, indexController.createCourse);
router.put('/courses/:courseId', validateObjectId('courseId'), requireJsonObject, indexController.updateCourse);
router.patch('/courses/:courseId', validateObjectId('courseId'), requireJsonObject, indexController.updateCourse);
router.delete('/courses/:courseId', validateObjectId('courseId'), indexController.deleteCourse);
router.post(
    '/courses/:courseId/students',
    validateObjectId('courseId'),
    requireJsonObject,
    indexController.enrollStudent
);
router.get('/courses/:courseId/schedules', validateObjectId('courseId'), indexController.getCourseSchedules);
router.post(
    '/courses/:courseId/schedules',
    validateObjectId('courseId'),
    requireJsonObject,
    indexController.createCourseSchedule
);
router.get('/categories', indexController.getCategories);
router.post('/categories', requireJsonObject, indexController.createCategory);
router.post('/students', requireJsonObject, indexController.createStudent);
router.get('/classrooms', indexController.getClassrooms);
router.get('/classrooms/:classroomId', validateObjectId('classroomId'), indexController.getClassroom);
router.post('/classrooms', requireJsonObject, indexController.createClassroom);
router.put('/classrooms/:classroomId', validateObjectId('classroomId'), requireJsonObject, indexController.updateClassroom);
router.patch('/classrooms/:classroomId', validateObjectId('classroomId'), requireJsonObject, indexController.updateClassroom);
router.delete('/classrooms/:classroomId', validateObjectId('classroomId'), indexController.deleteClassroom);
router.put('/schedules/:scheduleId', validateObjectId('scheduleId'), requireJsonObject, indexController.updateSchedule);
router.patch('/schedules/:scheduleId', validateObjectId('scheduleId'), requireJsonObject, indexController.updateSchedule);
router.delete('/schedules/:scheduleId', validateObjectId('scheduleId'), indexController.deleteSchedule);

module.exports = router;
