import mongoose from 'mongoose';

const timeSlotSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Date is required']
  },
  startTime: {
    type: String,
    required: [true, 'Start time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)']
  },
  endTime: {
    type: String,
    required: [true, 'End time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)']
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: 1,
    default: 10
  },
  bookedCount: {
    type: Number,
    default: 0,
    min: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for remaining capacity
timeSlotSchema.virtual('remainingCapacity').get(function() {
  return Math.max(0, this.capacity - this.bookedCount);
});

// Index for efficient queries
timeSlotSchema.index({ date: 1, startTime: 1 });

const TimeSlot = mongoose.model('TimeSlot', timeSlotSchema);

export default TimeSlot;


