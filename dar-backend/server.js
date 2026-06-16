const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("D&AR Backend Running Successfully");
});

app.get("/employees", (req, res) => {

    db.query(
        "SELECT * FROM employees",
        (err, result) => {

            if (err) {
                res.send(err);
            } else {
                res.send(result);
            }

        }
    );


    app.get("/employee/:empNo", (req, res) => {

    const empNo = req.params.empNo;

    db.query(
        "SELECT * FROM employees WHERE emp_no = ?",
        [empNo],
        (err, result) => {

            if(err){
                res.send(err);
            } else {
                res.send(result);
            }

        }
    );

});

});

app.listen(5000, () => {
    console.log("Server Running");
});