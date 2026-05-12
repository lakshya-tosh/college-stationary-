import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  createService,
  updateService,
  deleteService,
  getAllBookings,
  updateBookingStatus,
  createTimeSlot,
  updateTimeSlot,
  deleteTimeSlot
} from '../controllers/adminController.js';
import { getTimeSlots } from '../controllers/timeSlotController.js';

const router = express.Router();

// All admin routes require authentication and staff/admin role
router.use(protect);
router.use(authorize('staff', 'admin'));

// Services routes
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Bookings routes
router.get('/bookings', getAllBookings);
router.put('/bookings/:id/status', updateBookingStatus);

// Time slots routes
router.get('/time-slots', getTimeSlots);
router.post('/time-slots', createTimeSlot);
router.put('/time-slots/:id', updateTimeSlot);
router.delete('/time-slots/:id', deleteTimeSlot);

export default router;


