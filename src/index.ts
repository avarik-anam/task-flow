import staticPlugin from "@elysiajs/static";
import { swagger } from '@elysiajs/swagger'
import { Elysia } from "elysia";
import { jwt } from '@elysiajs/jwt'
import taskRoutes from "./modules/task";
import authRoutes from "./modules/auth";

const app = new Elysia()
.use(swagger({
  documentation: {
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local server'
      }
    ],
    info: {
      title: 'Task Management API',
      description: 'API documentation for the Task Management application',
      version: '1.0.0'
    }
  }
}))
.use(staticPlugin({ prefix: "/" }))
.use(jwt({ secret: process.env.JWT_SECRET || 'your_jwt_secret' }))
.use(authRoutes)
.use(taskRoutes)
.listen(3000);

console.log(
  `🦊 Task Management is running at ${app.server?.hostname}:${app.server?.port}`
);
