const mongoose = require('mongoose');
const Registration = require('../models/Registration');
const Event = require('../models/Event');

// POST /api/registrations - Register a student
const createRegistration = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    // 1. Validate all fields are mandatory
    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: 'All fields are mandatory.' });
    }

    // 2. Validate eventId format
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    // 3. Check selected event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Selected event does not exist.' });
    }

    // 4. Prevent duplicate registration for the same event
    const existingRegistration = await Registration.findOne({
      rollNumber: rollNumber.trim(),
      eventId,
    });

    if (existingRegistration) {
      return res.status(409).json({
        message: 'This student is already registered for the selected event.',
      });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });

    const populatedRegistration = await registration.populate(
      'eventId',
      'title category venue eventDate maxParticipants'
    );

    res.status(201).json(populatedRegistration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This student is already registered for the selected event.',
      });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({
      message: 'Server error while registering student.',
      error: error.message,
    });
  }
};

// GET /api/registrations - Get all registrations
const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('eventId', 'title category venue eventDate maxParticipants')
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({
      message: 'Server error while fetching registrations.',
      error: error.message,
    });
  }
};

module.exports = {
  createRegistration,
  getRegistrations,
};
