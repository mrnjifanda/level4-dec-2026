const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    enrolledAt: { type: Date, default: Date.now },
    status: {
        type: String,
        enum: ['active', 'completed', 'withdrawn'],
        default: 'active'
    }
}, { timestamps: true });

enrollmentSchema.index({ course: 1, student: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);
