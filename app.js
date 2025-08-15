const{connect} = require('http2');
const mysql2=require('mysql2');
const connection=mysql2.createConnection({
    host:'localhost',
    user:'root',
    password:'Manasa@0310',
    database:'democlass'
})

connection.connect(function(err){
    if(err) throw err;
    return;
})
console.log('connection succesfull');
 
connection.query("select * from employee",function(error,results,fields){
    if(error) throw error;
    console.log(results);
    connection.end();
})