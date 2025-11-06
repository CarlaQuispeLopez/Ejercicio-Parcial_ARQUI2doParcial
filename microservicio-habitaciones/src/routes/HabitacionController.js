const express = require('express');
const router = express.Router();
const db = require('../config/db');
const logger = require('../config/log');
const verifyToken = require('../middleware/VerifyToken');

router.get('/', verifyToken, async (req, res) => {
    try {
        logger.info('GET /api/v1/habitaciones');
        
        const [habitaciones] = await db.query(`
            SELECT h.*, t.nombre as tipo_nombre
            FROM habitaciones h
            INNER JOIN tipos_habitaciones t ON h.tipo_habitacion_id = t.id
            ORDER BY h.numero_habitacion
        `);

        res.json(habitaciones);
    } catch (error) {
        logger.error('Error al listar habitaciones: ' + error.message);
        res.status(500).json({ error: 'Error al obtener habitaciones' });
    }
});

router.get('/:id', verifyToken, async (req, res) => {
    try {
        logger.info('GET /api/v1/habitaciones/:id');
        
        const [habitaciones] = await db.query(`
            SELECT h.*, t.nombre as tipo_nombre, t.descripcion as tipo_descripcion
            FROM habitaciones h
            INNER JOIN tipos_habitaciones t ON h.tipo_habitacion_id = t.id
            WHERE h.id = ?
        `, [req.params.id]);

        if (habitaciones.length === 0) {
            return res.status(404).json({ message: 'Habitacion no encontrada' });
        }

        res.json(habitaciones[0]);
    } catch (error) {
        logger.error('Error al obtener habitacion: ' + error.message);
        res.status(500).json({ error: 'Error al obtener habitacion' });
    }
});

router.post('/', verifyToken, async (req, res) => {
    try {
        logger.info('POST /api/v1/habitaciones');
        
        const { numero_habitacion, tipo_habitacion_id, precio_por_noche, estado, descripcion } = req.body;

        const [result] = await db.query(
            'INSERT INTO habitaciones (numero_habitacion, tipo_habitacion_id, precio_por_noche, estado, descripcion) VALUES (?, ?, ?, ?, ?)',
            [numero_habitacion, tipo_habitacion_id, precio_por_noche, estado || 'disponible', descripcion]
        );

        res.status(201).json({
            message: 'Habitacion creada exitosamente',
            id: result.insertId
        });
    } catch (error) {
        logger.error('Error al crear habitacion: ' + error.message);
        res.status(500).json({ error: 'Error al crear habitacion' });
    }
});

router.put('/:id', verifyToken, async (req, res) => {
    try {
        logger.info('PUT /api/v1/habitaciones/:id');
        
        const { numero_habitacion, tipo_habitacion_id, precio_por_noche, estado, descripcion } = req.body;

        const [result] = await db.query(
            'UPDATE habitaciones SET numero_habitacion = ?, tipo_habitacion_id = ?, precio_por_noche = ?, estado = ?, descripcion = ? WHERE id = ?',
            [numero_habitacion, tipo_habitacion_id, precio_por_noche, estado, descripcion, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Habitacion no encontrada' });
        }

        res.json({ message: 'Habitacion actualizada exitosamente' });
    } catch (error) {
        logger.error('Error al actualizar habitacion: ' + error.message);
        res.status(500).json({ error: 'Error al actualizar habitacion' });
    }
});

router.delete('/:id', verifyToken, async (req, res) => {
    try {
        logger.info('DELETE /api/v1/habitaciones/:id');
        
        const [result] = await db.query('DELETE FROM habitaciones WHERE id = ?', [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Habitacion no encontrada' });
        }

        res.json({ message: 'Habitacion eliminada exitosamente' });
    } catch (error) {
        logger.error('Error al eliminar habitacion: ' + error.message);
        res.status(500).json({ error: 'Error al eliminar habitacion' });
    }
});

module.exports = router;