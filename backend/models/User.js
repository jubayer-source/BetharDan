const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['medical_admin', 'varsity_admin', 'doctor', 'pharmacist'],
    required: true
  },
  session: {
    type: String,
    enum: ['2024-25', '2023-24', '2022-23', '2021-22', '2020-21', '2019-20'],
    required: true
  }
});

module.exports = mongoose.model('User', userSchema);