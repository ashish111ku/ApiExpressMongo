const mongoose = require("mongoose")

const empschema = new mongoose.Schema(

    {
        first_name: {
            type: String,
            required: true
        },

        last_name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        },
        gender: {

            type: String,
            required: true,
            enum: ["male", "female", "others"]

        }

    }
)
const Employee = mongoose.model("Employee", empschema)
module.exports = Employee

