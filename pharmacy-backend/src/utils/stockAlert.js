const Product = require('../models/Product');
const StockAlert = require('../models/StockAlert');

const checkStockLevels = async () => {
  try {
    const products = await Product.find({});
    for (const product of products) {
      // Check for low stock
      if (product.quantity <= product.minimumStock) {
        const existingAlert = await StockAlert.findOne({ productId: product._id, alertType: 'LOW_STOCK', resolved: false });
        if (!existingAlert) {
          await StockAlert.create({
            productId: product._id,
            alertType: 'LOW_STOCK'
          });
        }
      }

      // Check for expiration
      const now = new Date();
      const expirationDate = new Date(product.expirationDate);
      const thirtyDaysFromNow = new Date(now.setDate(now.getDate() + 30));

      if (expirationDate <= thirtyDaysFromNow) {
        const existingAlert = await StockAlert.findOne({ productId: product._id, alertType: 'EXPIRATION', resolved: false });
        if (!existingAlert) {
          await StockAlert.create({
            productId: product._id,
            alertType: 'EXPIRATION'
          });
        }
      }
    }
  } catch (error) {
    console.error('Error checking stock levels:', error);
  }
};

module.exports = { checkStockLevels };
