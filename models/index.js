const Category = require('./Category');
const Product = require('./Product');

// Relasi: 1 Category memiliki banyak Product
Category.hasMany(Product, { foreignKey: 'category_id' });
Product.belongsTo(Category, { foreignKey: 'category_id' });

module.exports = { Category, Product };