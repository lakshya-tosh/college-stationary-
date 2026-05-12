import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['printing', 'binding', 'stationery', 'other'],
    required: true
  },
  type: {
    type: String,
    enum: ['service', 'inventory'],
    required: true,
    default: 'service'
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  unit: {
    type: String,
    default: 'per page'
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  options: {
    color: {
      type: Boolean,
      default: false
    },
    sides: {
      type: String,
      enum: ['single', 'double'],
      default: 'single'
    }
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

const Service = mongoose.model('Service', serviceSchema);

export default Service;


