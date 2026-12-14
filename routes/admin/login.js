
var express = require('express');
var router = express.Router();

var usuariosModel = require('../../models/usuariosModel');

// Mostrar formulario de login
router.get('/', function(req, res, next) {
    res.render('admin/login', {
        layout: 'admin/layout'
    });
});

// Procesar el login
router.post('/', async function(req, res, next) {
    var usuario = req.body.usuario;
    var password = req.body.password;

    var user = await usuariosModel.getUserByUsernameAndPassword(
        usuario,
        password
    );

    if (user) {
        req.session.id_usuario = user.id;
        req.session.nombre = user.usuario;

        res.redirect('/admin/novedades');
    } else {
        res.render('admin/login', {
            layout: 'admin/layout',
            error: true
        });
    }
});
// Cerrar sesión
router.get('/logout', function(req, res, next) {
    req.session.destroy(function(err) {
        if (err) {
            return next(err);
        }

        res.redirect('/admin/login');
    });
});
module.exports = router;
