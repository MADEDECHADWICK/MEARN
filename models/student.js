const {mongoose} = require ('./../config/db');

const Schema = mongoose.Schema;

//Rules to define student model
const studentSchema = new Schema({
    name: {
        type: String,
        required: true},
    age: {
        type: Number,
        required: true},
    email: {
        type: String,
        required: true,
        unique: true},
    grade: {
        type: String

    }}, {timestamps: true});


    //Create and export student model
const Student = mongoose.model('Student', studentSchema);
module.exports = Student;