const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  quantity: { type: Number, default: 1 },
  images: [{ type: String }],
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['available', 'claimed', 'picked', 'delivered'], default: 'available' },
  pickupLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], index: '2dsphere' } // [lng, lat]
  },
  expiryAt: { type: Date }
}, { timestamps: true });

DonationSchema.index({ pickupLocation: '2dsphere' });

module.exports = mongoose.model('Donation', DonationSchema);
