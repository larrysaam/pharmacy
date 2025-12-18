const Product = require('../models/Product');

const autoOrderProducts = async () => {
  try {
    const productsToOrder = await Product.find({ $expr: { $lte: ['$quantity', '$minimumStock'] } });
    
    if (productsToOrder.length > 0) {
      // In a real application, you would integrate with a supplier's API here.
      // For now, we'll just log the products that need to be reordered.
      console.log('--- Automatic Restocking Order ---');
      productsToOrder.forEach(product => {
        console.log(`Ordering ${product.name} (ID: ${product._id}). Current stock: ${product.quantity}, Minimum stock: ${product.minimumStock}`);
        // Example: You might update the product quantity here to simulate a restock for demonstration purposes.
        // product.quantity += 50;
        // await product.save();
      });
      console.log('---------------------------------');
      return { success: true, message: 'Automatic restocking process initiated.', orderedProducts: productsToOrder };
    } else {
      return { success: true, message: 'No products require restocking at this time.' };
    }
  } catch (error) {
    console.error('Error during automatic restocking:', error);
    return { success: false, message: 'Failed to initiate automatic restocking.' };
  }
};

module.exports = { autoOrderProducts };
