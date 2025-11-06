const express = require('express');
const bodyParser = require('body-parser');
const LoginController = require('./routes/LoginController');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api/v1/login', LoginController);

app.get('/', (req, res) => {
    res.json({ message: 'Microservicio de Login funcionando' });
});

module.exports = app;