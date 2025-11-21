import { prisma } from "../../prisma";

export async function getTasks(userId: number) {
	return prisma.task.findMany({ where: { userId } });
}

export async function getTaskById(userId: number, id: number) {
	return prisma.task.findFirst({ where: { id, userId } });
}

export async function createTask(userId: number, title: string, description?: string, status?: string) {
	return prisma.task.create({
		data: {
			title,
			description,
			status: status || 'Todo',
			userId
		}
	});
}

export async function updateTask(userId: number, id: number, data: { title?: string; description?: string; status?: string }) {
	return prisma.task.update({
		where: { id, userId },
		data
	});
}

export async function deleteTask(userId: number, id: number) {
	return prisma.task.delete({ where: { id, userId } });
}
