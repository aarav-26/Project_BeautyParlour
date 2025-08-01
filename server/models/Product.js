import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['makeup', 'skincare', 'haircare', 'tools', 'accessories']
  },
  description: String,
  price: {
    type: Number,
    required: true
  },
  costPrice: {
    type: Number,
    required: true
  },
  currentStock: {
    type: Number,
    required: true,
    default: 0
  },
  minStockLevel: {
    type: Number,
    default: 10
  },
  maxStockLevel: {
    type: Number,
    default: 100
  },
  unit: {
    type: String,
    enum: ['piece', 'ml', 'grams', 'set'],
    default: 'piece'
  },
  supplier: {
    name: String,
    contact: String,
    email: String
  },
  expiryDate: Date,
  batchNumber: String,
  barcode: String,
  image: String,
  isActive: {
    type: Boolean,
    default: true
  },
  usageTracking: [{
    date: Date,
    quantityUsed: Number,
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service'
    },
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment'
    }
  }],
  restockHistory: [{
    date: Date,
    quantity: Number,
    costPerUnit: Number,
    supplier: String,
    invoiceNumber: String
  }]
}, {
  timestamps: true
});

// Check if product needs restocking
productSchema.methods.needsRestock = function() {
  return this.currentStock <= this.minStockLevel;
};

// Update stock
productSchema.methods.updateStock = function(quantity, operation = 'subtract') {
  if (operation === 'add') {
    this.currentStock += quantity;
  } else {
    this.currentStock = Math.max(0, this.currentStock - quantity);
  }
  return this.save();
};

export default mongoose.model('Product', productSchema);