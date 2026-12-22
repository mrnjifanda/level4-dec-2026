const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, unique: true },
    location: { type: String, trim: true, default: '' },
    capacity: {
        type: Number,
        required: true,
        min: 1,
        validate: { validator: Number.isInteger, message: 'capacity must be a whole number' }
    }
}, { timestamps: true });

module.exports = mongoose.model('Classroom', classroomSchema);
