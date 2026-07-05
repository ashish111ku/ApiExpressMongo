const express = require('express')
const router = express.Router()
const Employee = require('../models/emp.model')


//Get All Employee Data
router.get('/', async (req, res) => {
    try {
        const employees = await Employee.find()
        res.json(employees)

    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
})

//Get Single Data
router.get('/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
        if (!employee) return res.status(404).json({ message: "employee data not found" })

        res.json(employee)

    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
})

//Add New Employee Data
router.post('/', async (req, res) => {
    try {
        const newemployee = await Employee.create(req.body)
        res.json(newemployee).status(201)

    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
})

//Updates Employee Data
router.put('/:id', async (req, res) => {
    try {
        const updateData = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!updateData) return res.status(404).json({ message: "employee data not found" })
        res.json(updateData)
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
})

//Delete Employee Data
router.delete('/:id', async (req, res) => {
    try {
        const deletedata = Employee.findByIdAndDelete(req.params.id)
        if (!deletedata) return res.status(404).json({ message: "employee data not found" })
        res.json("Employee Deleted")

    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
})
module.exports = router

