import { database as db } from "../database/index.js";
import { response } from "../model/response.js";

async function clientesRoutes(fastify, options) {

  fastify.get("/", async (req, reply) => {
    try {
      const clientes = await db("clientes").select("*");
      return reply.code(200).send(response("Lista de clientes", clientes));
    } catch (err) {
      return reply.code(500).send(response("Erro ao listar clientes", null, true));
    }
  });


  fastify.get("/:id", async (req, reply) => {
    try {
      const cliente = await db("clientes").where("id", req.params.id).first();
      if (!cliente) {
        return reply.code(404).send(response("Cliente não encontrado", null, true));
      }
      return reply.code(200).send(response("Cliente encontrado", cliente));
    } catch (err) {
      return reply.code(500).send(response("Erro ao buscar cliente", null, true));
    }
  });


  fastify.post("/", async (req, reply) => {
    try {
      const { nome, email, cidade } = req.body;
      if (!nome || !email) {
        return reply.code(400).send(response("Nome e email são obrigatórios", null, true));
      }
      const [id] = await db("clientes").insert({ nome, email, cidade });
      const novoCliente = await db("clientes").where("id", id).first();
      return reply.code(201).send(response("Cliente cadastrado", novoCliente));
    } catch (err) {
      return reply.code(500).send(response("Erro ao cadastrar cliente", null, true));
    }
  });
}

export default clientesRoutes;
