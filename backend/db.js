
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'notes_db'
});

connection.connect((err) => {
  if (err) {
    console.error('fail connect db', err.message);
    return;
  }
  console.log('connected with mysql');
});

module.exports = connection;