const Student = require("../models/Student");

// CREATE STUDENT
exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create({
            ...req.body,
            createdBy: req.user.userId
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: "Student creation failed",
            error: error.message
        });
    }
};

// GET ALL STUDENTS
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find({
            createdBy: req.user.userId
        });

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
};

// GET SINGLE STUDENT
exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findOne({
            _id: req.params.id,
            createdBy: req.user.userId
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch student",
            error: error.message
        });
    }
};

// UPDATE STUDENT
exports.updateStudent = async (req, res) => {
    try {
        const { name, email, age, course, phone } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (age !== undefined) updates.age = age;
        if (course !== undefined) updates.course = course;
        if (phone !== undefined) updates.phone = phone;

        const student = await Student.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.userId
            },
            updates,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: "Student update failed",
            error: error.message
        });
    }
};

// DELETE STUDENT
exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.userId
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Student deletion failed",
            error: error.message
        });
    }
};
