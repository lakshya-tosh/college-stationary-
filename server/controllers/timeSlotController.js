import TimeSlot from '../models/TimeSlot.js';

// @desc    Get available time slots for a date
// @route   GET /api/admin/time-slots
// @access  Private (Admin/Staff)
export const getTimeSlots = async (req, res) => {
  try {
    const { date } = req.query;
    const query = { isAvailable: true };

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }

    const timeSlots = await TimeSlot.find(query).sort({ date: 1, startTime: 1 });

    res.status(200).json({
      success: true,
      count: timeSlots.length,
      data: timeSlots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get available time slots for customers (public)
// @route   GET /api/bookings/time-slots
// @access  Public
export const getAvailableTimeSlots = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Date parameter is required'
      });
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const timeSlots = await TimeSlot.find({
      date: { $gte: startOfDay, $lte: endOfDay },
      isAvailable: true
    }).sort({ startTime: 1 });

    // Filter out fully booked slots
    const availableSlots = timeSlots.filter(slot => slot.bookedCount < slot.capacity);

    res.status(200).json({
      success: true,
      count: availableSlots.length,
      data: availableSlots.map(slot => ({
        _id: slot._id,
        date: slot.date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        capacity: slot.capacity,
        bookedCount: slot.bookedCount,
        remainingCapacity: slot.capacity - slot.bookedCount
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


