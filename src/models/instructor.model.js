const mongoose = require('mongoose');

const instructorSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true }
}, { timestamps: true });

module.exports = mongoose.model('Instructor', instructorSchema);
