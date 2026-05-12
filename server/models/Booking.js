import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  orderItems: [{
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service'
    },
    customName: {
      type: String,
      trim: true
    },
    customOptions: {
      type: mongoose.Schema.Types.Mixed
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true
    },
    files: [{
      filename: String,
      originalName: String,
      path: String,
      size: Number
    }],
    specifications: {
      color: Boolean,
      sides: String,
      pages: Number,
      notes: String
    }
  }],
  timeSlot: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TimeSlot'
  },
  pickupDate: {
    type: Date,
    default: () => new Date(),
    required: [true, 'Pickup date is required']
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  paymentMethod: {
    type: String,
    enum: ['pay_on_pickup', 'online'],
    default: 'pay_on_pickup'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'ready', 'completed', 'cancelled'],
    default: 'pending'
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Indexes
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ status: 1, pickupDate: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;


