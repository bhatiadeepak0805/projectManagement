import prisma from '../config/prisma.js';

const createProject = async (req, res) => {
    try {
        const { name, description, status, priority, workspaceId, startDate, endDate, teamLead } = req.body;
        
        if (!name || !workspaceId) {
            return res.status(400).json({ success: false, message: 'Name and workspace are required' });
        }

        // Verify user is workspace member
        const workspaceMember = await prisma.workspaceMember.findFirst({
            where: { userId: req.user.id, workspaceId },
        });

        if (!workspaceMember) {
            return res.status(403).json({ success: false, message: 'Not a member of this workspace' });
        }

        const project = await prisma.project.create({
            data: {
                name,
                description: description || '',
                status: status || 'PLANNING',
                priority: priority || 'MEDIUM',
                workspaceId,
                ownerId: req.user.id,
                startDate: startDate ? new Date(startDate) : null,
                endDate: endDate ? new Date(endDate) : null,
                members: {
                    create: {
                        userId: req.user.id,
                        role: 'TEAM_LEAD',
                    },
                },
            },
            include: {
                owner: { select: { id: true, name: true, email: true, image: true } },
                members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                tasks: true,
            },
        });

        // Add team lead if specified and different from creator
        if (teamLead && teamLead !== req.user.id) {
            const leadMember = await prisma.workspaceMember.findFirst({
                where: { userId: teamLead, workspaceId },
            });

            if (leadMember) {
                await prisma.projectMember.create({
                    data: { userId: teamLead, projectId: project.id, role: 'TEAM_LEAD' },
                });
            }
        }

        res.status(201).json({ success: true, message: 'Project created successfully', data: { project } });
    } catch (error) {
        console.error('Create project error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const updateProject = async (req, res) => {
    try {
        const project = await prisma.project.findUnique({
            where: { id: req.params.id },
            include: { members: { where: { userId: req.user.id } } },
        });

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        if (!project.members[0] || project.members[0].role !== 'TEAM_LEAD') {
            return res.status(403).json({ success: false, message: 'Only team leads can update projects' });
        }

        const { name, description, status, priority, startDate, endDate } = req.body;

        const updatedProject = await prisma.project.update({
            where: { id: req.params.id },
            data: {
                ...(name && { name }),
                ...(description !== undefined && { description }),
                ...(status && { status }),
                ...(priority && { priority }),
                ...(startDate !== undefined && { startDate: startDate ? new Date(startDate) : null }),
                ...(endDate !== undefined && { endDate: endDate ? new Date(endDate) : null }),
            },
            include: {
                owner: { select: { id: true, name: true, email: true, image: true } },
                members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                tasks: {
                    include: {
                        assignee: { select: { id: true, name: true, email: true, image: true } },
                        comments: true,
                    },
                },
            },
        });

        res.json({ success: true, message: 'Project updated successfully', data: { project: updatedProject } });
    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await prisma.project.findUnique({ where: { id: req.params.id } });

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        if (project.ownerId !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await prisma.project.delete({ where: { id: req.params.id } });

        res.json({ success: true, message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const addProjectMember = async (req, res) => {
    try {
        const project = await prisma.project.findUnique({
            where: { id: req.params.id },
            include: { members: { where: { userId: req.user.id } } },
        });

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        if (!project.members[0] || project.members[0].role !== 'TEAM_LEAD') {
            return res.status(403).json({ success: false, message: 'Only team leads can add members' });
        }

        const { userId, role } = req.body;

        // Verify user is workspace member
        const workspaceMember = await prisma.workspaceMember.findFirst({
            where: { userId, workspaceId: project.workspaceId },
        });

        if (!workspaceMember) {
            return res.status(400).json({ success: false, message: 'User is not a workspace member' });
        }

        // Check if already project member
        const existingMember = await prisma.projectMember.findFirst({
            where: { userId, projectId: req.params.id },
        });

        if (existingMember) {
            return res.status(400).json({ success: false, message: 'User is already a project member' });
        }

        const member = await prisma.projectMember.create({
            data: { userId, projectId: req.params.id, role: role || 'MEMBER' },
            include: { user: { select: { id: true, name: true, email: true, image: true } } },
        });

        res.status(201).json({ success: true, message: 'Member added successfully', data: { member } });
    } catch (error) {
        console.error('Add project member error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

export { createProject, updateProject, deleteProject, addProjectMember };
