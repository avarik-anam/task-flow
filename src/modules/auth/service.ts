import { prisma } from '../../prisma';

export async function signUp(email: string, password: string, name?: string) {
	const existingUser = await prisma.user.findUnique({ where: { email } });
	if (existingUser) throw new Error('Email already registered');
	const hashedPassword = await Bun.password.hash(password);
	const user = await prisma.user.create({
		data: { email, password: hashedPassword, name },
	});
	return user;
}

export async function signIn(email: string, password: string) {
	const user = await prisma.user.findUnique({ where: { email } });
	if (!user) throw new Error('Invalid email or password');
	const valid = await Bun.password.verify(password, user.password);
	if (!valid) throw new Error('Invalid email or password');
	return user;
}
