const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String, required: true },
    deliveryAddress: { type: String, required: true },
    eta: { type: String, default: 'Standard Delivery' },
    paymentMethod: { type: String, default: 'UPI / Card' },
    items: [
      {
        productId: String,
        title: String,
        price: Number,
        quantity: { type: Number, default: 1 },
        selectedSize: { type: String, default: 'Standard' },
        paymentMode: { type: String, default: 'full' },
      },
    ],
    fullOrderValue: { type: Number, required: true },
    payableToday: { type: Number, required: true },
    remainingBalance: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Processing',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);