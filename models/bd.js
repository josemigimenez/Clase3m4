var mysql = require('mysql2');
var util = require('util');

var pool = mysql.createPool({
    connectionLimit: 1,
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DB_NAME,
    allowPublicKeyRetrieval: true
});

pool.query = util.promisify(pool.query);

module.exports = pool;