const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log('Server running');
  });
})
.catch(err => {
  console.error(err);
});
