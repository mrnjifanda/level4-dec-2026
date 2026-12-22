const mongoose = require('mongoose');

const courseInstructorSchema = new mongoose.Schema({
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'Instructor', required: true }
}, { timestamps: true });

courseInstructorSchema.index({ course: 1, instructor: 1 }, { unique: true });

module.exports = mongoose.model('CourseInstructor', courseInstructorSchema);
