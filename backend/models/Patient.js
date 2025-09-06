const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  patientId: { // This could be a student ID, staff ID, or a unique identifier
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: false,
  },
  contact: {
    type: String,
    required: false,
  },
  // You can add more fields like 'address', 'medicalHistory', etc.
  dateOfAdmission: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Patient', patientSchema);