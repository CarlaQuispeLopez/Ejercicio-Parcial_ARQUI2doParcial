const express = require('express');
const bodyParser = require('body-parser');
const HabitacionController = require('./routes/HabitacionController');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api/v1/habitaciones', HabitacionController);

app.get('/', (req, res) => {
    res.json({ message: 'Microservicio de Habitaciones funcionando' });
});

module.exports = app;