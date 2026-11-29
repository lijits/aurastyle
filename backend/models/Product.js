const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    occasion: { type: String, required: true },
    price: { type: Number, required: true },
    sizes: { type: [String], default: ['Standard'] },
    images: {
      studio: { type: String, default: '' },
      realView: { type: String, default: '' },
      fabricZoom: { type: String, default: '' },
    },
    specs: { type: Map, of: String },
    badge: { type: String, default: '' },
    rating: { type: Number, default: 4.5 },
    reviews: { type: String, default: '(12)' },
    allowPartPayment: { type: Boolean, default: false },
    minDepositPercent: { type: Number, default: 30 },
    nearHubs: { type: [String], default: ['tvm'] },
    stock: { type: Number, default: 10 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);