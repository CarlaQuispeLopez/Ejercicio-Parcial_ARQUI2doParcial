const app = require('./app');
const logger = require('./config/log');

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`Microservicio Reservas escuchando en puerto ${PORT}`);
    logger.info(`Microservicio Reservas escuchando en puerto ${PORT}`);
});