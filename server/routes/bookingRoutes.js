import express from 'express';
import { createBooking, getMyBookings, getBooking } from '../controllers/bookingController.js';
import { getAvailableTimeSlots } from '../controllers/timeSlotController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public route for getting available time slots
router.get('/time-slots', getAvailableTimeSlots);

// Protected routes
router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/:id', protect, getBooking);

export default router;
