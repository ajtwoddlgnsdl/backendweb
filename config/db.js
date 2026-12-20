var mysql = require('mysql');
var dotenv = require('dotenv');

dotenv.config();

var client = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USERID || 'root',
  password: process.env.DB_PASSWD || '1234',
  database: process.env.DB_DATABASE || 'Company',
  port: process.env.DB_PORT || '3306',
  dateStrings: true
});

client.connect(function (err) {
  if (err) {
    console.log('!!! Cannot connect !!! Error:');
    console.log(err);
  } else {
    console.log('Connection established.');
  }
});

module.exports = client;
