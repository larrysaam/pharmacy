const mongoose = require('mongoose');

const stockAlertSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  alertType: {
    type: String,
    enum: ['EXPIRATION', 'LOW_STOCK'],
    required: true
  },
  alertDate: {
    type: Date,
    default: Date.now
  },
  resolved: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const StockAlert = mongoose.model('StockAlert', stockAlertSchema);

module.exports = StockAlert;
