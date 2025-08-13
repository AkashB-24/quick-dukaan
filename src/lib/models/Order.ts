import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  unitPricePaise: {
    type: Number,
    required: true,
    min: 0,
  },
});

const OrderSchema = new mongoose.Schema({
  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: [true, 'Store ID is required'],
  },
  customerPhone: {
    type: String,
    required: [true, 'Customer phone is required'],
    trim: true,
  },
  customerName: {
    type: String,
    trim: true,
  },
  paymentProvider: {
    type: String,
    enum: ['RAZORPAY', 'UPI'],
    default: 'RAZORPAY',
  },
  status: {
    type: String,
    enum: ['PENDING', 'PAID', 'CANCELLED', 'COMPLETED'],
    default: 'PENDING',
  },
  totalAmountPaise: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: 0,
  },
  razorpayOrderId: {
    type: String,
    trim: true,
  },
  items: [OrderItemSchema],
}, {
  timestamps: true,
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
