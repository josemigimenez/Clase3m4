require('dotenv').config();
var pool = require('./models/bd');

pool.query('SELECT 1')
    .then(function(resultado) {
        console.log('Conexión exitosa con MySQL');
        process.exit();
    })
    .catch(function(error) {
        console.log('Error de conexión:', error);
        process.exit(1);
    });