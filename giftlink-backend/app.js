require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pinoHttp = require('pino-http');
const logger = require('pino')();

const connectToDatabase = require('./models/db');
const giftRoutes = require('./routes/giftRoutes');
const searchRoutes = require('./routes/searchRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());
app.use(cors());
app.use(pinoHttp({ logger }));

// Route wiring
app.use('/api/gifts', giftRoutes);
app.use('/api/search', searchRoutes);   // route that serves /api/search
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('GiftLink API is running');
});

// Global error handler
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).send('Internal Server Error');
});

const port = process.env.PORT || 3060;
connectToDatabase()
  .then(() => {
    logger.info('Connected to MongoDB');
    app.listen(port, () => logger.info(`Server running on port ${port}`));
  })
  .catch((e) => logger.error('Failed to connect to DB', e));

module.exports = app;
