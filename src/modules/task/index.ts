import Elysia, { t } from "elysia";
import { jwtGuard } from '../../guard';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from './service';

const taskRoutes = new Elysia({ prefix: '/api/tasks' });

taskRoutes.guard(jwtGuard());

taskRoutes.get('/', async ({ jwtPayload }: any) => {
  const tasks = await getTasks(jwtPayload.userId);
  return { tasks };
});

taskRoutes.get('/:id', async ({ jwtPayload, params }: any) => {
  const { id } = params;
  const task = await getTaskById(jwtPayload.userId, Number(id));
  return { task };
});

taskRoutes.post('/', async ({ jwtPayload, body }: any) => {
  const { title, description, status } = body as { title: string; description?: string; status?: string };
  const task = await createTask(jwtPayload.userId, title, description, status);
  return { task };
}, {
  body: t.Object(
    {
      title: t.String(),
      description: t.Optional(t.String()),
      status: t.Optional(t.String())
    }
  )
});

taskRoutes.put('/:id', async ({ jwtPayload, params, body }: any) => {
  const { id } = params;
  const { title, description, status } = body as { title?: string; description?: string; status?: string };
  const task = await updateTask(jwtPayload.userId, Number(id), { title, description, status });
  return { task };
}, {
  body: t.Object(
    {
      title: t.Optional(t.String()),
      description: t.Optional(t.String()),
      status: t.Optional(t.String())
    }
  )
});

taskRoutes.delete('/:id', async ({ jwtPayload, params }: any) => {
  const { id } = params;
  await deleteTask(jwtPayload.userId, Number(id));
  return { success: true };
});

export default taskRoutes;
