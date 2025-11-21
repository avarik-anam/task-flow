import Elysia, { t } from "elysia";
import { signUp, signIn } from './service';

const authRoutes = new Elysia({ prefix: '/api/auth' });

authRoutes.post('/signup', async ({ body, set, jwt }: any) => {
	try {
		const { email, password, name } = body as { email: string; password: string; name?: string };
		const user = await signUp(email, password, name);
    const token = await jwt.sign({ userId: user.id, email: user.email, name: user.name });
		return { user, token };
	} catch (err: any) {
		set.status = 400;
		return { error: err.message };
	}
}, {
	body: t.Object({
		email: t.String(),
		password: t.String(),
		name: t.Optional(t.String())
	})
});

authRoutes.post('/signin', async ({ body, set, jwt }: any) => {
	try {
		const { email, password } = body as { email: string; password: string };
		const user = await signIn(email, password);
		const token = await jwt.sign({ userId: user.id, email: user.email, name: user.name });
		return { token, user };
	} catch (err: any) {
		set.status = 400;
		return { error: err.message };
	}
}, {
	body: t.Object({
		email: t.String(),
		password: t.String()
	})
});

export default authRoutes;
