import prisma from '../config/prisma.js';

const getWorkspaces = async (req, res) => {
    try {
        const workspaces = await prisma.workspace.findMany({
            where: {
                OR: [
                    { ownerId: req.user.id },
                    { members: { some: { userId: req.user.id } } },
                ],
            },
            include: {
                owner: { select: { id: true, name: true, email: true, image: true } },
                members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                projects: {
                    include: {
                        tasks: { include: { assignee: { select: { id: true, name: true, email: true, image: true } }, comments: true } },
                        members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                        owner: { select: { id: true, name: true, email: true, image: true } },
                    },
                },
            },
            orderBy: { updatedAt: 'desc' },
        });
        res.json({ success: true, data: { workspaces } });
    } catch (error) {
        console.error('Get workspaces error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const getWorkspace = async (req, res) => {
    try {
        const workspace = await prisma.workspace.findFirst({
            where: {
                id: req.params.id,
                OR: [{ ownerId: req.user.id }, { members: { some: { userId: req.user.id } } }],
            },
            include: {
                owner: { select: { id: true, name: true, email: true, image: true } },
                members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                projects: {
                    include: {
                        tasks: { include: { assignee: { select: { id: true, name: true, email: true, image: true } }, comments: true } },
                        members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                    },
                },
            },
        });
        if (!workspace) return res.status(404).json({ success: false, message: 'Workspace not found' });
        res.json({ success: true, data: { workspace } });
    } catch (error) {
        console.error('Get workspace error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const createWorkspace = async (req, res) => {
    try {
        const { name, description, image_url } = req.body;
        if (!name) return res.status(400).json({ success: false, message: 'Workspace name is required' });
        const slug = name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
        const workspace = await prisma.workspace.create({
            data: {
                name, slug, description, image_url: image_url || '', ownerId: req.user.id,
                members: { create: { userId: req.user.id, role: 'ADMIN' } },
            },
            include: {
                owner: { select: { id: true, name: true, email: true, image: true } },
                members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                projects: true,
            },
        });
        res.status(201).json({ success: true, message: 'Workspace created successfully', data: { workspace } });
    } catch (error) {
        console.error('Create workspace error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const updateWorkspace = async (req, res) => {
    try {
        const workspace = await prisma.workspace.findUnique({ where: { id: req.params.id } });
        if (!workspace) return res.status(404).json({ success: false, message: 'Workspace not found' });
        if (workspace.ownerId !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
        const { name, description, image_url } = req.body;
        const updatedWorkspace = await prisma.workspace.update({
            where: { id: req.params.id },
            data: { ...(name && { name }), ...(description !== undefined && { description }), ...(image_url !== undefined && { image_url }) },
            include: {
                owner: { select: { id: true, name: true, email: true, image: true } },
                members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
                projects: true,
            },
        });
        res.json({ success: true, message: 'Workspace updated successfully', data: { workspace: updatedWorkspace } });
    } catch (error) {
        console.error('Update workspace error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const deleteWorkspace = async (req, res) => {
    try {
        const workspace = await prisma.workspace.findUnique({ where: { id: req.params.id } });
        if (!workspace) return res.status(404).json({ success: false, message: 'Workspace not found' });
        if (workspace.ownerId !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
        await prisma.workspace.delete({ where: { id: req.params.id } });
        res.json({ success: true, message: 'Workspace deleted successfully' });
    } catch (error) {
        console.error('Delete workspace error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

const addMember = async (req, res) => {
    try {
        const workspace = await prisma.workspace.findUnique({
            where: { id: req.params.id },
            include: { members: { where: { userId: req.user.id } } },
        });
        if (!workspace) return res.status(404).json({ success: false, message: 'Workspace not found' });
        if (!workspace.members[0] || workspace.members[0].role !== 'ADMIN') {
            return res.status(403).json({ success: false, message: 'Only admins can add members' });
        }
        const user = await prisma.user.findUnique({ where: { email: req.body.email } });
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        const existingMember = await prisma.workspaceMember.findFirst({
            where: { userId: user.id, workspaceId: req.params.id },
        });
        if (existingMember) return res.status(400).json({ success: false, message: 'User is already a member' });
        const member = await prisma.workspaceMember.create({
            data: { userId: user.id, workspaceId: req.params.id, role: req.body.role || 'MEMBER' },
            include: { user: { select: { id: true, name: true, email: true, image: true } } },
        });
        res.status(201).json({ success: true, message: 'Member added successfully', data: { member } });
    } catch (error) {
        console.error('Add member error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

export { getWorkspaces, getWorkspace, createWorkspace, updateWorkspace, deleteWorkspace, addMember };
