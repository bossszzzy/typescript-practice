import type { FastifyInstance } from "fastify";
import {
  ParamsId,
  ParamsIdSchema,
  TodoSchema,
  TodoUpdate,
  todoCreateSchema,
  todoUpdateSchema,
  type Todo,
  type TodoCreate,
} from "../schemas/todo.schema";
import { TodoService } from "../service/todo.service";
import { toTodoOut } from "../type/todo.mapper";

export default async function routes(app: FastifyInstance) {
  app.get("/ping", async () => ({ msg: "pong" }));

  app.get<{ Reply: Todo[] }>(
    "/todos",
    {
      schema: { response: { 200: { type: "array", items: TodoSchema } } },
    },
    async () => (await TodoService(app).list()).map(toTodoOut)
  );
  app.post<{ Body: TodoCreate; Reply: Todo }>(
    "/todos",
    {
      schema: { body: todoCreateSchema, response: { 201: TodoSchema } },
    },
    async (req, reply) => {
      const create = await TodoService(app).create({ title: req.body.title });
      return toTodoOut(create)
    }
  );
  app.patch<{ Params: ParamsId; Body: TodoUpdate; Reply: Todo }>(
    "/todos/:id",
    {
      schema: {
        params: ParamsIdSchema,
        body: todoUpdateSchema,
        response: { 201: TodoSchema },
      },
    },
    async (req) => {
      const update = await TodoService(app).update(req.params.id, req.body);
      return toTodoOut(update);
    }
  );
  app.delete<{ Params: ParamsId }>(
    "/todos/:id",
    {
      schema: {
        params: ParamsIdSchema,
        response: { 204: TodoSchema },
      },
    },
    async (req, reply) => {
      await TodoService(app).remove(req.params.id);
      return reply.code(204).send(null);
    }
  );
}
