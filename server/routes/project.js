import express from 'express';
import {
    createProject,
    updateProject,
    deleteProject,
    addProjectMember,
} from '../controllers/projectController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All project routes require authentication
router.use(authenticate);

router.post('/', createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);
router.post('/:id/members', addProjectMember);

export default router;
