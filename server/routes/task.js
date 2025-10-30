import express from 'express';
import {
    createTask,
    getTask,
    updateTask,
    deleteTask,
    addComment,
} from '../controllers/taskController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All task routes require authentication
router.use(authenticate);

router.post('/', createTask);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/comments', addComment);

export default router;
