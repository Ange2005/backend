import * as studentService from '../services/studentService.js';

export const fetchAllStudents = async(req, res) => {
    try {
        const students = await studentService.fetchAllStudents();
        res.status(200).json(students);
    } catch (e) {
        console.error("Error fetching students:", e);
        res.status(e.statusCode || 500).json({
            error: e.message
        });
    }
};

export const createStudent = async(req, res) => {
    const { name, srcode, program } = req.body;
    const student = { name, srcode, program };

    try {
        const studentId = await studentService.createStudent(student);

        res.status(200).json({
            success: true,
            message: studentId
        });

    } catch (e) {
        console.error("Error creating student:", e);

        res.status(e.statusCode || 500).json({
            success: false,
            error: e.message
        });
    }
};

export const editStudent = async(req, res) => {
    const { name, srcode, program } = req.body;
    const { id } = req.params;

    const student = {
        id: parseInt(id),
        name,
        srcode,
        program
    };

    try {
        const updatedStudent = await studentService.updateStudent(student);

        res.status(200).json({
            success: true,
            message: updatedStudent
        });

    } catch (e) {
        console.error("Error updating student:", e);

        res.status(e.statusCode || 500).json({
            success: false,
            error: e.message
        });
    }
};

export const deleteStudent = async(req, res) => {
    const { id } = req.params;

    try {
        const deletedStudent = await studentService.deleteStudent(parseInt(id));

        res.status(200).json({
            success: true,
            message: deletedStudent
        });

    } catch (e) {
        console.error("Error deleting student:", e);

        res.status(e.statusCode || 500).json({
            success: false,
            error: e.message
        });
    }
};