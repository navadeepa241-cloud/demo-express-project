const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

//MongoDB Connection Code
mongoose.connect('mongodb://localhost:27017/taskDB')
    .then(() => console.log('MongoDB succesfully Connected!'))
    .catch(err => console.log(err))

const logger = require('./middleware/logger');
app.use(logger);

const taskRoutes = require('./Routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

//error handling
app.use((err, req, res, next) => {
    res.status(500).json({
        message: err.message
    });
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});