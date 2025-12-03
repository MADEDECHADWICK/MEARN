const express = require('express');//importing express module

const router = express.Router();//creating router object

const Student = require('../models/student');//importing student model
const e = require('express');

//Route to get all students READ
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);//responding with student data
    }
    catch (error) {
        res.status(500).json({message: error.message});//status code 500 for server error
        
    }
});

//Route to create a new student CREATE
router.post('/', async (req, res) => {
    const {name,age,email,grade} = req.body;
    try {
        const student = new Student({name,age,email,grade});
        const Saved = await student.save();
        res.status(201).json(Saved);//status code 201 for resource created
    }
    catch (error) {
        res.status(400).json({message: error.message});//status code 400 for bad request
    
    }
});

//Route to update a student by ID UPDATE
router.put('/:id', async (req, res) => {
    try{
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,//getting id from request parameters(URL)
            req.body,//data to update
            {new: true} //to return the updated document
        )
        res.json(updatedStudent);//responding with updated student data
    }
    catch (error) {
        res.status(400).json({message: error.message});//status code 400 for bad request
    }
})

//Route to delete a student by ID DELETE
router.delete('/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);//deleting student by ID
        res.json({message: 'Student deleted successfully'});
    }
    catch (error) {
        res.status(500).json({message: error.message});//status code 500 for server error
    }
})

module.exports = router;//exporting the router object