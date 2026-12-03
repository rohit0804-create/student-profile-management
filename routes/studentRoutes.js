const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

const {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// CREATE
router.post("/", createStudent);

// GET ALL
router.get("/", getStudents);

// GET SINGLE
router.get("/:id", getStudentById);

// UPDATE
router.put("/:id", updateStudent);

// DELETE
router.delete("/:id", deleteStudent);

module.exports = router;