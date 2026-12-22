const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    classroom: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom', required: true },
    startsAt: { type: Date, required: true },
    endsAt: {
        type: Date,
        required: true,
        validate: {
            validator(value) {
                return !this.startsAt || value > this.startsAt;
            },
            message: 'endsAt must be later than startsAt'
        }
    }
}, { timestamps: true });

module.exports = mongoose.model('Schedule', scheduleSchema);
