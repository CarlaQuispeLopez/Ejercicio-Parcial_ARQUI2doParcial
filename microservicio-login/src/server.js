const app = require('./app');
const logger = require('./config/log');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Microservicio Login escuchando en puerto ${PORT}`);
    logger.info(`Microservicio Login escuchando en puerto ${PORT}`);
});