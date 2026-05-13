const { Op } = require('sequelize');
const { Product, Category } = require('../models');

const getAllProducts = async (req, res) => {
  try {
    const { search, low_stock, page = 1, limit = 10 } = req.query;

    const where = {};

    // Search berdasarkan nama
    if (search) {
      where.name = { [Op.like]: `%${search}%` };
    }

    // Filter stok rendah (stok <= 5)
    if (low_stock === 'true') {
      where.stock = { [Op.lte]: 5 };
    }

    const offset = (page - 1) * limit;

    const { count, rows: products } = await Product.findAndCountAll({
      where,
      include: [{ model: Category, attributes: ['name'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      total: count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
      data: products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllProducts };