const express = require("express");
const mysql = require("mysql2");
const port = 3000;
const app = express();

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Vkg2005@",
  database: "testdb",
});
connection.connect((err) => {
  if (err) {
    console.log("Connection Error: ", err);
    return;
  }
  console.log("Connection has been created");

  const createQuery =
    "create table user(id INT Auto_increment Primary Key, name varchar(20), email varchar(20))";

  connection.execute(createQuery, (err) => {
    if (err) {
      console.log("Table Error: ", err);
    }
    console.log("Table has been created");
  });
});

app.use("/", (req, res) => {
  res.send("Hello from server");
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
