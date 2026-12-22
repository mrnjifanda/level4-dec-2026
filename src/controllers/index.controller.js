const mongoose = require('mongoose');
const Category = require('../models/category.model');
const Classroom = require('../models/classroom.model');
const Course = require('../models/course.model');
const CourseInstructor = require('../models/courseInstructor.model');
const Enrollment = require('../models/enrollment.model');
const Schedule = require('../models/schedule.model');
const Student = require('../models/student.model');

const courseFields = ['title', 'description', 'durationHours', 'category'];
const classroomFields = ['name', 'location', 'capacity'];
const scheduleFields = ['classroomId', 'startsAt', 'endsAt'];

async function findCategoryError(categoryId) {
    if (categoryId === undefined || categoryId === null) {
        return null;
    }
    if (typeof categoryId !== 'string' || !mongoose.isObjectIdOrHexString(categoryId)) {
        return 'category must be a valid MongoDB ObjectId or null';
    }
    if (!await Category.exists({ _id: categoryId })) {
        return 'Category not found';
    }
    return null;
}

function pickCourseFields(body) {
    const unknownFields = Object.keys(body).filter(field => !courseFields.includes(field));
    if (unknownFields.length > 0) {
        return { error: `Unsupported course field(s): ${unknownFields.join(', ')}` };
    }

    return {
        data: Object.fromEntries(
            courseFields
                .filter(field => Object.prototype.hasOwnProperty.call(body, field))
                .map(field => [field, body[field]])
        )
    };
}

function pickFields(body, allowedFields, entityName) {
    const unknownFields = Object.keys(body).filter(field => !allowedFields.includes(field));
    if (unknownFields.length > 0) {
        return { error: `Unsupported ${entityName} field(s): ${unknownFields.join(', ')}` };
    }

    return {
        data: Object.fromEntries(
            allowedFields
                .filter(field => Object.prototype.hasOwnProperty.call(body, field))
                .map(field => [field, body[field]])
        )
    };
}

async function findClassroomError(classroomId) {
    if (typeof classroomId !== 'string' || !mongoose.isObjectIdOrHexString(classroomId)) {
        return 'classroomId must be a valid MongoDB ObjectId';
    }
    if (!await Classroom.exists({ _id: classroomId })) {
        return 'Classroom not found';
    }
    return null;
}

exports.getCourses = async (req, res, next) => {
    try {
        const courses = await Course.find().populate('category').sort({ createdAt: -1 });
        res.json(courses);
    } catch (error) {
        next(error);
    }
};

exports.getCourse = async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.courseId).populate('category');
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        next(error);
    }
};

exports.createCourse = async (req, res, next) => {
    try {
        const result = pickCourseFields(req.body);
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        const categoryError = await findCategoryError(result.data.category);
        if (categoryError) {
            return res.status(categoryError === 'Category not found' ? 404 : 400).json({ error: categoryError });
        }
        const course = await Course.create(result.data);
        res.status(201).json(course);
    } catch (error) {
        next(error);
    }
};

exports.updateCourse = async (req, res, next) => {
    try {
        const result = pickCourseFields(req.body);
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({ error: 'Provide at least one supported course field to update' });
        }
        const categoryError = await findCategoryError(result.data.category);
        if (categoryError) {
            return res.status(categoryError === 'Category not found' ? 404 : 400).json({ error: categoryError });
        }

        const course = await Course.findByIdAndUpdate(req.params.courseId, result.data, {
            new: true,
            runValidators: true
        }).populate('category');

        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        next(error);
    }
};

exports.deleteCourse = async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.courseId);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        await Promise.all([
            Enrollment.deleteMany({ course: course._id }),
            CourseInstructor.deleteMany({ course: course._id }),
            Schedule.deleteMany({ course: course._id })
        ]);
        await course.deleteOne();
        res.status(204).end();
    } catch (error) {
        next(error);
    }
};

exports.createStudent = async (req, res, next) => {
    try {
        const allowedFields = ['firstName', 'lastName', 'email'];
        const unknownFields = Object.keys(req.body).filter(field => !allowedFields.includes(field));
        if (unknownFields.length > 0) {
            return res.status(400).json({ error: `Unsupported student field(s): ${unknownFields.join(', ')}` });
        }
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (error) {
        next(error);
    }
};

exports.getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.json(categories);
    } catch (error) {
        next(error);
    }
};

exports.createCategory = async (req, res, next) => {
    try {
        const result = pickFields(req.body, ['name', 'description'], 'category');
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        const category = await Category.create(result.data);
        res.status(201).json(category);
    } catch (error) {
        next(error);
    }
};

exports.getClassrooms = async (req, res, next) => {
    try {
        const classrooms = await Classroom.find().sort({ name: 1 });
        res.json(classrooms);
    } catch (error) {
        next(error);
    }
};

exports.getClassroom = async (req, res, next) => {
    try {
        const classroom = await Classroom.findById(req.params.classroomId);
        if (!classroom) {
            return res.status(404).json({ error: 'Classroom not found' });
        }
        res.json(classroom);
    } catch (error) {
        next(error);
    }
};

exports.createClassroom = async (req, res, next) => {
    try {
        const result = pickFields(req.body, classroomFields, 'classroom');
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        const classroom = await Classroom.create(result.data);
        res.status(201).json(classroom);
    } catch (error) {
        next(error);
    }
};

exports.updateClassroom = async (req, res, next) => {
    try {
        const result = pickFields(req.body, classroomFields, 'classroom');
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({ error: 'Provide at least one supported classroom field to update' });
        }
        const classroom = await Classroom.findByIdAndUpdate(req.params.classroomId, result.data, {
            new: true,
            runValidators: true
        });
        if (!classroom) {
            return res.status(404).json({ error: 'Classroom not found' });
        }
        res.json(classroom);
    } catch (error) {
        next(error);
    }
};

exports.deleteClassroom = async (req, res, next) => {
    try {
        const classroom = await Classroom.findById(req.params.classroomId);
        if (!classroom) {
            return res.status(404).json({ error: 'Classroom not found' });
        }
        if (await Schedule.exists({ classroom: classroom._id })) {
            return res.status(409).json({ error: 'Cannot delete a classroom assigned to a schedule' });
        }
        await classroom.deleteOne();
        res.status(204).end();
    } catch (error) {
        next(error);
    }
};

exports.getCourseSchedules = async (req, res, next) => {
    try {
        const courseExists = await Course.exists({ _id: req.params.courseId });
        if (!courseExists) {
            return res.status(404).json({ error: 'Course not found' });
        }
        const schedules = await Schedule.find({ course: req.params.courseId })
            .populate('classroom')
            .sort({ startsAt: 1 });
        res.json(schedules);
    } catch (error) {
        next(error);
    }
};

exports.createCourseSchedule = async (req, res, next) => {
    try {
        const result = pickFields(req.body, scheduleFields, 'schedule');
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        const courseExists = await Course.exists({ _id: req.params.courseId });
        if (!courseExists) {
            return res.status(404).json({ error: 'Course not found' });
        }
        const classroomError = await findClassroomError(result.data.classroomId);
        if (classroomError) {
            return res.status(classroomError === 'Classroom not found' ? 404 : 400).json({ error: classroomError });
        }

        const schedule = await Schedule.create({
            course: req.params.courseId,
            classroom: result.data.classroomId,
            startsAt: result.data.startsAt,
            endsAt: result.data.endsAt
        });
        await schedule.populate('classroom');
        res.status(201).json(schedule);
    } catch (error) {
        next(error);
    }
};

exports.updateSchedule = async (req, res, next) => {
    try {
        const result = pickFields(req.body, scheduleFields, 'schedule');
        if (result.error) {
            return res.status(400).json({ error: result.error });
        }
        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({ error: 'Provide at least one supported schedule field to update' });
        }

        const existingSchedule = await Schedule.findById(req.params.scheduleId);
        if (!existingSchedule) {
            return res.status(404).json({ error: 'Schedule not found' });
        }
        if (result.data.classroomId !== undefined) {
            const classroomError = await findClassroomError(result.data.classroomId);
            if (classroomError) {
                return res.status(classroomError === 'Classroom not found' ? 404 : 400).json({ error: classroomError });
            }
        }

        for (const field of ['startsAt', 'endsAt']) {
            if (result.data[field] !== undefined &&
                (typeof result.data[field] !== 'string' || Number.isNaN(Date.parse(result.data[field])))) {
                return res.status(400).json({ error: `${field} must be a valid ISO 8601 date string` });
            }
        }
        const startsAt = result.data.startsAt === undefined
            ? existingSchedule.startsAt
            : new Date(result.data.startsAt);
        const endsAt = result.data.endsAt === undefined
            ? existingSchedule.endsAt
            : new Date(result.data.endsAt);
        if (endsAt <= startsAt) {
            return res.status(400).json({ error: 'endsAt must be later than startsAt' });
        }

        const update = { ...result.data };
        if (update.classroomId !== undefined) {
            update.classroom = update.classroomId;
            delete update.classroomId;
        }
        const schedule = await Schedule.findByIdAndUpdate(req.params.scheduleId, update, {
            new: true,
            runValidators: true
        }).populate('classroom');
        if (!schedule) {
            return res.status(404).json({ error: 'Schedule not found' });
        }
        res.json(schedule);
    } catch (error) {
        next(error);
    }
};

exports.deleteSchedule = async (req, res, next) => {
    try {
        const schedule = await Schedule.findByIdAndDelete(req.params.scheduleId);
        if (!schedule) {
            return res.status(404).json({ error: 'Schedule not found' });
        }
        res.status(204).end();
    } catch (error) {
        next(error);
    }
};

exports.enrollStudent = async (req, res, next) => {
    try {
        const unknownFields = Object.keys(req.body).filter(field => field !== 'studentId');
        if (unknownFields.length > 0) {
            return res.status(400).json({ error: `Unsupported enrollment field(s): ${unknownFields.join(', ')}` });
        }
        const { studentId } = req.body;
        if (typeof studentId !== 'string' || !mongoose.isObjectIdOrHexString(studentId)) {
            return res.status(400).json({ error: 'studentId must be a valid MongoDB ObjectId' });
        }

        const [course, student] = await Promise.all([
            Course.findById(req.params.courseId),
            Student.findById(studentId)
        ]);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        const enrollment = await Enrollment.create({ course: course._id, student: student._id });
        await enrollment.populate(['course', 'student']);
        res.status(201).json(enrollment);
    } catch (error) {
        next(error);
    }
};