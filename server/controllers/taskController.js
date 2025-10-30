import prisma from '../config/prisma.js';

const createTask = async (req, res) => {
    try {
        const { title, description, type, status, priority, projectId, assigneeId, startDate, dueDate } = req.body;

        if (!title || !projectId) {
            return res.status(400).json({ success: false, message: 'Title and project are required' });
        }

        // Verify user is project member
        const projectMember = await prisma.projectMember.findFirst({
            where: { userId: req.user.id, projectId },
        });

        if (!projectMember) {
            return res.status(403).json({ success: false, message: 'Not a member of this project' });
        }

        const task = await prisma.task.create({
            data: {
                title,
                description: description || '',
                type: type || 'TASK',
                status: status || 'TODO',
                priority: priority || 'MEDIUM',
                projectId,
                assigneeId: assigneeId || null,
                startDate: startDate ? new Date(startDate) : null,
                dueDate: dueDate ? new Date(dueDate) : null,
            },
            include: {
                assignee: { select: { id: true, name: true, email: true, image: true } },
                project: { select: { id: true, name: true } },
                comments: {
                    include: { author: { select: { id: true, name: true, email: true, image: true } } },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        res.status(201).json({ success: true, message: 'Task created successfully', data: { task } });
    } catch (error) {
        console.error('Create task error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const getTask = async (req, res) => {
    try {
        const task = await prisma.task.findUnique({
            where: { id: req.params.id },
            include: {
                assignee: { select: { id: true, name: true, email: true, image: true } },
                project: {
                    select: { id: true, name: true },
                    include: { members: { where: { userId: req.user.id } } },
                },
                comments: {
                    include: { author: { select: { id: true, name: true, email: true, image: true } } },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }

        // Verify user has access
        if (!task.project.members || task.project.members.length === 0) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        res.json({ success: true, data: { task } });
    } catch (error) {
        console.error('Get task error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const updateTask = async (req, res) => {
    try {
        const task = await prisma.task.findUnique({
            where: { id: req.params.id },
            include: { project: { include: { members: { where: { userId: req.user.id } } } } },
        });

        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }

        if (!task.project.members || task.project.members.length === 0) {
            return res.status(403).json({ success: false, message: 'Not a member of this project' });
        }

        const { title, description, type, status, priority, assigneeId, startDate, dueDate } = req.body;

        const updatedTask = await prisma.task.update({
            where: { id: req.params.id },
            data: {
                ...(title && { title }),
                ...(description !== undefined && { description }),
                ...(type && { type }),
                ...(status && { status }),
                ...(priority && { priority }),
                ...(assigneeId !== undefined && { assigneeId }),
                ...(startDate !== undefined && { startDate: startDate ? new Date(startDate) : null }),
                ...(dueDate !== undefined && { dueDate: dueDate ? new Date(dueDate) : null }),
            },
            include: {
                assignee: { select: { id: true, name: true, email: true, image: true } },
                project: { select: { id: true, name: true } },
                comments: {
                    include: { author: { select: { id: true, name: true, email: true, image: true } } },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        res.json({ success: true, message: 'Task updated successfully', data: { task: updatedTask } });
    } catch (error) {
        console.error('Update task error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await prisma.task.findUnique({
            where: { id: req.params.id },
            include: { project: { include: { members: { where: { userId: req.user.id } } } } },
        });

        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }

        const userMember = task.project.members.find((m) => m.userId === req.user.id);
        if (!userMember || userMember.role !== 'TEAM_LEAD') {
            return res.status(403).json({ success: false, message: 'Only team leads can delete tasks' });
        }

        await prisma.task.delete({ where: { id: req.params.id } });

        res.json({ success: true, message: 'Task deleted successfully' });
    } catch (error) {
        console.error('Delete task error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const addComment = async (req, res) => {
    try {
        const { content } = req.body;

        if (!content) {
            return res.status(400).json({ success: false, message: 'Comment content is required' });
        }

        const task = await prisma.task.findUnique({
            where: { id: req.params.id },
            include: { project: { include: { members: { where: { userId: req.user.id } } } } },
        });

        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }

        if (!task.project.members || task.project.members.length === 0) {
            return res.status(403).json({ success: false, message: 'Not a member of this project' });
        }

        const comment = await prisma.comment.create({
            data: {
                content,
                taskId: req.params.id,
                authorId: req.user.id,
            },
            include: { author: { select: { id: true, name: true, email: true, image: true } } },
        });

        res.status(201).json({ success: true, message: 'Comment added successfully', data: { comment } });
    } catch (error) {
        console.error('Add comment error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

export { createTask, getTask, updateTask, deleteTask, addComment };
