const express = require('express');
const sequelize = require('./config/database');
require('./models');

const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(express.json());

app.use('/api/products', productRoutes);

const PORT = 3000;

sequelize.sync({ alter: true }).then(() => {
  console.log('Database tersinkronisasi!');
  app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
  });
});