export function jwtGuard() {
	return {
		beforeHandle: async (context: any) => {
			const { jwt, request, set } = context;
			const authHeader = request.headers.get('authorization');
			if (!authHeader) {
				set.status = 401;
				return { error: 'No authorization header' };
			}
			const token = authHeader.replace('Bearer ', '');
			try {
				const payload = await jwt.verify(token);
				if (!payload) {
					set.status = 401;
					return { error: 'Invalid token' };
				}
				context.jwtPayload = payload;
			} catch {
				set.status = 401;
				return { error: 'Invalid token' };
			}
		}
	};
}
