import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await prisma.comment.deleteMany();
    await prisma.task.deleteMany();
    await prisma.projectMember.deleteMany();
    await prisma.project.deleteMany();
    await prisma.workspaceMember.deleteMany();
    await prisma.workspace.deleteMany();
    await prisma.user.deleteMany();
    console.log('✅ Existing data cleared');

    // Create users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const user1 = await prisma.user.create({
        data: {
            name: 'John Doe',
            email: 'john@example.com',
            password: hashedPassword,
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        },
    });

    const user2 = await prisma.user.create({
        data: {
            name: 'Jane Smith',
            email: 'jane@example.com',
            password: hashedPassword,
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
        },
    });

    const user3 = await prisma.user.create({
        data: {
            name: 'Bob Johnson',
            email: 'bob@example.com',
            password: hashedPassword,
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
        },
    });

    console.log('✅ Created 3 users');

    // Create workspace
    const workspace = await prisma.workspace.create({
        data: {
            name: 'TechCorp Solutions',
            slug: 'techcorp-solutions',
            description: 'Main workspace for all company projects',
            image_url: 'https://api.dicebear.com/7.x/identicon/svg?seed=TechCorp',
            ownerId: user1.id,
            members: {
                create: [
                    { userId: user1.id, role: 'ADMIN' },
                    { userId: user2.id, role: 'ADMIN' },
                    { userId: user3.id, role: 'MEMBER' },
                ],
            },
        },
    });

    console.log('✅ Created workspace');

    // Create projects
    const project1 = await prisma.project.create({
        data: {
            name: 'E-commerce Platform',
            description: 'Building a modern e-commerce platform with React and Node.js',
            status: 'ACTIVE',
            priority: 'HIGH',
            workspaceId: workspace.id,
            ownerId: user1.id,
            startDate: new Date('2024-01-01'),
            endDate: new Date('2024-06-30'),
            members: {
                create: [
                    { userId: user1.id, role: 'TEAM_LEAD' },
                    { userId: user2.id, role: 'MEMBER' },
                ],
            },
        },
    });

    const project2 = await prisma.project.create({
        data: {
            name: 'Mobile App Development',
            description: 'Cross-platform mobile app using React Native',
            status: 'PLANNING',
            priority: 'MEDIUM',
            workspaceId: workspace.id,
            ownerId: user2.id,
            startDate: new Date('2024-02-01'),
            members: {
                create: [
                    { userId: user2.id, role: 'TEAM_LEAD' },
                    { userId: user3.id, role: 'MEMBER' },
                ],
            },
        },
    });

    console.log('✅ Created 2 projects');

    // Create tasks for project 1
    const task1 = await prisma.task.create({
        data: {
            title: 'Setup project structure',
            description: 'Initialize React app with Vite and setup folder structure',
            type: 'TASK',
            status: 'DONE',
            priority: 'HIGH',
            projectId: project1.id,
            assigneeId: user1.id,
            startDate: new Date('2024-01-01'),
            dueDate: new Date('2024-01-05'),
        },
    });

    const task2 = await prisma.task.create({
        data: {
            title: 'Design product listing page',
            description: 'Create responsive product listing with filters and search',
            type: 'FEATURE',
            status: 'IN_PROGRESS',
            priority: 'HIGH',
            projectId: project1.id,
            assigneeId: user2.id,
            startDate: new Date('2024-01-10'),
            dueDate: new Date('2024-01-20'),
        },
    });

    const task3 = await prisma.task.create({
        data: {
            title: 'Fix cart calculation bug',
            description: 'Cart total not updating when items are removed',
            type: 'BUG',
            status: 'TODO',
            priority: 'URGENT',
            projectId: project1.id,
            assigneeId: user1.id,
            dueDate: new Date('2024-01-15'),
        },
    });

    // Create tasks for project 2
    const task4 = await prisma.task.create({
        data: {
            title: 'Research UI frameworks',
            description: 'Evaluate React Native Paper vs NativeBase',
            type: 'TASK',
            status: 'REVIEW',
            priority: 'MEDIUM',
            projectId: project2.id,
            assigneeId: user3.id,
            dueDate: new Date('2024-02-10'),
        },
    });

    const task5 = await prisma.task.create({
        data: {
            title: 'Implement authentication',
            description: 'Add biometric authentication for mobile app',
            type: 'FEATURE',
            status: 'TODO',
            priority: 'HIGH',
            projectId: project2.id,
            assigneeId: user2.id,
            dueDate: new Date('2024-02-20'),
        },
    });

    console.log('✅ Created 5 tasks');

    // Create comments
    await prisma.comment.create({
        data: {
            content: 'Great work on the setup! Project structure looks clean.',
            taskId: task1.id,
            authorId: user2.id,
        },
    });

    await prisma.comment.create({
        data: {
            content: 'I think we should also add dark mode support in this iteration.',
            taskId: task2.id,
            authorId: user1.id,
        },
    });

    await prisma.comment.create({
        data: {
            content: 'This is a critical bug. Let me know if you need help debugging.',
            taskId: task3.id,
            authorId: user2.id,
        },
    });

    console.log('✅ Created 3 comments');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: 3`);
    console.log(`   - Workspaces: 1`);
    console.log(`   - Projects: 2`);
    console.log(`   - Tasks: 5`);
    console.log(`   - Comments: 3`);
    console.log('\n🔑 Login credentials:');
    console.log(`   Email: john@example.com`);
    console.log(`   Password: password123`);
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
