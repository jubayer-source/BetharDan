const Patient = require('../models/patient.model');

exports.registerPatient = async (req, res) => {
    try {
        const newPatient = new Patient(req.body);
        await newPatient.save();
        res.status(201).json({ message: 'Patient registered successfully!' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error', details: error.message });
    }
};

exports.getPatients = async (req, res) => {
    try {
        const { query } = req.query;
        let patients;

        if (query) {
            patients = await Patient.find({
                $or: [
                    { patientName: { $regex: query, $options: 'i' } },
                    { studentId: { $regex: query, $options: 'i' } },
                    { department: { $regex: query, $options: 'i' } },
                    { session: { $regex: query, $options: 'i' } }
                ]
            }).sort({ date: -1 });
        } else {
            const oneMonthAgo = new Date();
            oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
            patients = await Patient.find({ date: { $gte: oneMonthAgo } }).sort({ date: -1 });
        }

        res.status(200).json(patients);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve patients', details: error.message });
    }
};