import Booking from '../models/Booking.js';
import TimeSlot from '../models/TimeSlot.js';
import Service from '../models/Service.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res) => {
  try {
    const { orderItems, timeSlotId, pickupDate, paymentMethod, notes } = req.body;

    // Validation
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order items are required'
      });
    }

    let timeSlot = null;
    if (timeSlotId) {
      // Check time slot availability
      timeSlot = await TimeSlot.findById(timeSlotId);
      if (!timeSlot || !timeSlot.isAvailable) {
        return res.status(400).json({
          success: false,
          message: 'Time slot not available'
        });
      }

      if (timeSlot.bookedCount >= timeSlot.capacity) {
        return res.status(400).json({
          success: false,
          message: 'Time slot is fully booked'
        });
      }
    }

    // Calculate total amount and validate services
    let totalAmount = 0;
    const normalizedItems = [];
    for (const item of orderItems) {
      const { service: serviceId, customName, customOptions, quantity, price, files, specifications } = item;

      if (!quantity || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Each order item must have a quantity of at least 1'
        });
      }

      let resolvedService = null;
      let unitPrice = price;

      if (serviceId) {
        resolvedService = await Service.findById(serviceId);
        if (!resolvedService || !resolvedService.isAvailable) {
          return res.status(400).json({
            success: false,
            message: `Service ${serviceId} not found or unavailable`
          });
        }
        unitPrice = resolvedService.price;
      } else if (!customName) {
        return res.status(400).json({
          success: false,
          message: 'Custom order items must include a customName'
        });
      }

      if (unitPrice == null || unitPrice < 0) {
        return res.status(400).json({
          success: false,
          message: 'Each order item must include a valid price'
        });
      }

      totalAmount += unitPrice * quantity;
      normalizedItems.push({
        service: resolvedService ? resolvedService._id : undefined,
        customName,
        customOptions,
        quantity,
        price: unitPrice,
        files,
        specifications
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      orderItems: normalizedItems,
      timeSlot: timeSlot ? timeSlot._id : undefined,
      pickupDate: pickupDate ? new Date(pickupDate) : new Date(),
      totalAmount,
      paymentMethod: paymentMethod || 'pay_on_pickup',
      notes
    });

    // Update time slot booked count
    if (timeSlot) {
      timeSlot.bookedCount += 1;
      await timeSlot.save();
    }

    // Populate booking details
    await booking.populate('orderItems.service');
    await booking.populate('timeSlot');
    await booking.populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('orderItems.service')
      .populate('timeSlot')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
export const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('orderItems.service')
      .populate('timeSlot')
      .populate('user', 'name email phone');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking or is staff/admin
    if (booking.user._id.toString() !== req.user.id && 
        !['staff', 'admin'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this booking'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


