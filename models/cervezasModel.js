var pool = require('./bd');

// Mostrar todas las cervezas
function getCervezas() {
    return pool.query('SELECT * FROM cervezas');
}

// Mostrar una cerveza por su ID
function getCervezaById(id) {
    return pool.query('SELECT * FROM cervezas WHERE id = ?', [id]);
}

// Agregar una cerveza
function insertCerveza(obj) {
    return pool.query('INSERT INTO cervezas SET ?', [obj]);
}

// Modificar una cerveza
function modificarCerveza(obj, id) {
    return pool.query('UPDATE cervezas SET ? WHERE id = ?', [obj, id]);
}

// Eliminar una cerveza
function eliminarCerveza(id) {
    return pool.query('DELETE FROM cervezas WHERE id = ?', [id]);
}

module.exports = {
    getCervezas,
    getCervezaById,
    insertCerveza,
    modificarCerveza,
    eliminarCerveza
};