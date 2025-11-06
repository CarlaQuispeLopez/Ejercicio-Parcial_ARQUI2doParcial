const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');
const logger = require('../config/log');
const verifyToken = require('../middleware/VerifyToken');

router.get('/', verifyToken, async (req, res) => {
    try {
        logger.info('GET /api/v1/reservas');
        
        const reservas = await Reserva.find().sort({ fecha_reserva: -1 });
        res.json(reservas);
    } catch (error) {
        logger.error('Error al listar reservas: ' + error.message);
        res.status(500).json({ error: 'Error al obtener reservas' });
    }
});

router.get('/:id', verifyToken, async (req, res) => {
    try {
        logger.info('GET /api/v1/reservas/:id');
        
        const reserva = await Reserva.findById(req.params.id);

        if (!reserva) {
            return res.status(404).json({ message: 'Reserva no encontrada' });
        }

        res.json(reserva);
    } catch (error) {
        logger.error('Error al obtener reserva: ' + error.message);
        res.status(500).json({ error: 'Error al obtener reserva' });
    }
});

router.post('/', verifyToken, async (req, res) => {
    try {
        logger.info('POST /api/v1/reservas');
        
        const { habitacion_id, fecha_entrada, fecha_salida, total_a_pagar } = req.body;

        const nuevaReserva = new Reserva({
            habitacion_id,
            usuario_id: req.userId,
            fecha_entrada,
            fecha_salida,
            total_a_pagar,
            estado_reserva: 'pendiente'
        });

        await nuevaReserva.save();

        res.status(201).json({
            message: 'Reserva creada exitosamente',
            reserva: nuevaReserva
        });
    } catch (error) {
        logger.error('Error al crear reserva: ' + error.message);
        res.status(500).json({ error: 'Error al crear reserva' });
    }
});

router.put('/:id', verifyToken, async (req, res) => {
    try {
        logger.info('PUT /api/v1/reservas/:id');
        
        const { fecha_entrada, fecha_salida, estado_reserva, total_a_pagar } = req.body;

        const reserva = await Reserva.findByIdAndUpdate(
            req.params.id,
            {
                fecha_entrada,
                fecha_salida,
                estado_reserva,
                total_a_pagar
            },
            { new: true }
        );

        if (!reserva) {
            return res.status(404).json({ message: 'Reserva no encontrada' });
        }

        res.json({
            message: 'Reserva actualizada exitosamente',
            reserva
        });
    } catch (error) {
        logger.error('Error al actualizar reserva: ' + error.message);
        res.status(500).json({ error: 'Error al actualizar reserva' });
    }
});

router.delete('/:id', verifyToken, async (req, res) => {
    try {
        logger.info('DELETE /api/v1/reservas/:id');
        
        const reserva = await Reserva.findByIdAndDelete(req.params.id);

        if (!reserva) {
            return res.status(404).json({ message: 'Reserva no encontrada' });
        }

        res.json({ message: 'Reserva eliminada exitosamente' });
    } catch (error) {
        logger.error('Error al eliminar reserva: ' + error.message);
        res.status(500).json({ error: 'Error al eliminar reserva' });
    }
});

router.get('/usuario/:usuarioId', verifyToken, async (req, res) => {
    try {
        logger.info('GET /api/v1/reservas/usuario/:usuarioId');
        
        const reservas = await Reserva.find({ usuario_id: req.params.usuarioId })
            .sort({ fecha_reserva: -1 });

        res.json(reservas);
    } catch (error) {
        logger.error('Error al obtener reservas del usuario: ' + error.message);
        res.status(500).json({ error: 'Error al obtener reservas' });
    }
});

module.exports = router;