import * as studentController from '../controllers/studentController.js';
import express from "express";

const studentRoutes = express.Router();

<<<<<<< HEAD
studentRoutes.get('/all', studentController.fetchAllStudent);
=======
studentRoutes.get('/all', studentController.fetchAllStudents);
studentRoutes.post('/', studentController.createStudent);
studentRoutes.put('/:id', studentController.editStudent);
studentRoutes.delete('/:id', studentController.deleteStudent);
>>>>>>> 48f2f3408d663d1e6589d729473b40f5c8247e6e

export default studentRoutes;