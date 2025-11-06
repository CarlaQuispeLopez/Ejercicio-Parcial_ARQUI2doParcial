const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const ReservaController = require('./routes/ReservaController');

const app = express();

connectDB();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api/v1/reservas', ReservaController);

app.get('/', (req, res) => {
    res.json({ message: 'Microservicio de Reservas funcionando' });
});

module.exports = app;