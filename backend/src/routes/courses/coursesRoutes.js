import express from 'express';
import { createCourse, updateCourse, getCourses, getCourseById, deleteCourse } from '../../controllers/courses/coursesController.js';

const router = express.Router();

router.post('/create', createCourse);
router.put('/:id', updateCourse);
router.get('/', getCourses);
router.get('/:id', getCourseById);
router.delete('/:id', deleteCourse);

export default router;
