const app = require('./app');
const logger = require('./config/log');

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Microservicio Habitaciones escuchando en puerto ${PORT}`);
    logger.info(`Microservicio Habitaciones escuchando en puerto ${PORT}`);
});