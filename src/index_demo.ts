// import Fastify from "fastify";
// import fp from "fastify-plugin";
// import swaggerUi from "@fastify/swagger-ui";
// import swagger from "@fastify/swagger";
// import cors from "@fastify/cors";

// const app = Fastify({ logger: true });

// await app.register(cors,{
//   origin:true,
//   methods: "*",
//   allowedHeaders: "*"
// })

// await app.register(swagger,{
//   openapi:{
//     info:{
//       title: "workshop API",
//       version:"0.0.1"
//     },
//     servers:[{
//       url: "http://localhost:3000"
//     }]
//   }
// })

// await app.register(swaggerUi,{routePrefix: "/docs"})
// //-------------------------------------------------------------------------------------------------------------------------------------
// app.get("/ping", async () => ({ msg: "pong" }));
// //-------------------------------------------------------------------------------------------------------------------------------------
// // มี JSON parser ในตัว ไม่ต้องเปิดเพิ่ม
// app.post("/echo", async (req) => req.body);
// //-------------------------------------------------------------------------------------------------------------------------------------
// app.get("/users/:id", async (req) => {
//   const { id } = req.params as { id: string };  // ไม่มี schema ก็ cast เอา
//   const { search } = (req.query ?? {}) as { search?: string };
//   return { id, search };
// });
// //-------------------------------------------------------------------------------------------------------------------------------------
// type CreateBody = { title: string };
// type CreateRes  = { id: number; title: string };

// app.post<{ Body: CreateBody; Reply: CreateRes }>(
//   "/todos",
//   async (req, reply) => {
//     const todo: CreateRes = { id: 1, title: (req.body as any).title }; // req.body typed
//     return reply.code(201).send(todo);             // reply typed
//   }
// );
// //-------------------------------------------------------------------------------------------------------------------------------------
// app.post("/todos", async (req, reply) => {
//   const todo = { id: 1, title: (req.body as any).title };
//   return reply.code(201).send(todo);
// });
// //-------------------------------------------------------------------------------------------------------------------------------------
// app.get("/boom", async () => { throw new Error("oops"); });
// app.setErrorHandler((err, req, reply) => reply.status(500).send({ error: err.message }));
// //-------------------------------------------------------------------------------------------------------------------------------------
// const authPlugin = fp(async (app) => {
//   app.addHook("onRequest", async (req) => { req.body });
// });

// app.register(authPlugin);


// app.listen({ port: 3000 });

``