const express = require("express");
const app = express();
const mongoose = require("mongoose");
const empRoutes = require('./routes/employee.route')
const employee = require('./models/emp.model')


//Connecting to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ApiDb1")
    .then(() => {
        console.log("Connected to MongoDb Successfully..")
    })
    .catch((err) => {
        console.log(err);
    })

//Middleware
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

//connectind to server
PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("Connected To server on Port Number:" + PORT);


})

//Routing
app.use('/api/emp', empRoutes)