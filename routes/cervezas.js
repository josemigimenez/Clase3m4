
var express = require('express');
var router = express.Router();

var cervezasModel = require('../models/cervezasModel');

// Mostrar todas las cervezas
router.get('/', async function(req, res, next) {
    try {
        var cervezas = await cervezasModel.getCervezas();
        res.json(cervezas);
    } catch (error) {
        next(error);
    }
});

// Buscar una cerveza por ID
router.get('/:id', async function(req, res, next) {
    try {
        var cerveza = await cervezasModel.getCervezaById(req.params.id);
        res.json(cerveza);
    } catch (error) {
        next(error);
    }
});

// Agregar una cerveza
router.post('/', async function(req, res, next) {
    try {
        await cervezasModel.insertCerveza(req.body);
        res.json({ mensaje: 'Cerveza agregada correctamente' });
    } catch (error) {
        next(error);
    }
});

// Modificar una cerveza
router.put('/:id', async function(req, res, next) {
    try {
        await cervezasModel.modificarCerveza(req.body, req.params.id);
        res.json({ mensaje: 'Cerveza modificada correctamente' });
    } catch (error) {
        next(error);
    }
});

// Eliminar una cerveza
router.delete('/:id', async function(req, res, next) {
    try {
        await cervezasModel.eliminarCerveza(req.params.id);
        res.json({ mensaje: 'Cerveza eliminada correctamente' });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
