const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '34.172.113.167',
  user: 'admin',
  password: 'mypassword',
  database: 'notes_123230209'
});

connection.connect((err) => {
  if (err) {
    console.error('fail connect db', err.message);
    return;
  }

  console.log('connected with mysql');
});

module.exports = connection;