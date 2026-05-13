const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('tugas4-sylva', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

module.exports = sequelize;