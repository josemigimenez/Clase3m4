
var pool = require('./bd');
var md5 = require('md5');

async function getUserByUsernameAndPassword(usuario, password) {
    try {
        var query = 'SELECT * FROM usuarios WHERE usuario = ? AND password = ?';

        var rows = await pool.query(query, [usuario, md5(password)]);

        return rows.length > 0 ? rows[0] : undefined;

    } catch (error) {
        console.log(error);
        return undefined;
    }
}

module.exports = { getUserByUsernameAndPassword };
