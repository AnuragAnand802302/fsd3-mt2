const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const ALLOWED_CATEGORIES = ['Workshop', 'Seminar', 'Hackathon', 'Competition'];

// POST /api/events - Add a new event
const createEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body;

    if (
      !title ||
      !description ||
      !category ||
      !venue ||
      !eventDate ||
      maxParticipants === undefined ||
      maxParticipants === ''
    ) {
      return res.status(400).json({ message: 'All fields are mandatory.' });
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: 'Category must be one of: Workshop, Seminar, Hackathon, Competition.',
      });
    }

    const parsedMaxParticipants = Number(maxParticipants);
    if (Number.isNaN(parsedMaxParticipants) || parsedMaxParticipants < 1) {
      return res.status(400).json({
        message: 'Maximum participants must be a valid number greater than 0.',
      });
    }

    const event = await Event.create({
      title,
      description,
      category,
      venue,
      eventDate,
      maxParticipants: parsedMaxParticipants,
    });

    res.status(201).json(event);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error while creating event.', error: error.message });
  }
};

// GET /api/events - Get all events (optional search by title)
const getEvents = async (req, res) => {
  try {
    const { search } = req.query;
    const query = search
      ? { title: { $regex: search.trim(), $options: 'i' } }
      : {};

    const events = await Event.find(query).sort({ eventDate: 1, createdAt: -1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching events.', error: error.message });
  }
};

// DELETE /api/events/:id - Delete an event
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const deletedEvent = await Event.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    // Remove registrations linked to the deleted event
    await Registration.deleteMany({ eventId: id });

    res.status(200).json({ message: 'Event deleted successfully.', event: deletedEvent });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting event.', error: error.message });
  }
};

module.exports = {
  createEvent,
  getEvents,
  deleteEvent,
};
