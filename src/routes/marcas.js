import { database as db } from "../database/index.js";
import { response } from "../model/response.js";

async function marcasRoutes(fastify, options) {

  fastify.get("/", async (req, reply) => {
    try {
      const marcas = await db("marcas").select("*");
      return reply.code(200).send(response("Lista de marcas", marcas));
    } catch (err) {
      return reply.code(500).send(response("Erro ao listar marcas", null, true));
    }
  });


  fastify.get("/:id", async (req, reply) => {
    try {
      const marca = await db("marcas").where("id", req.params.id).first();
      if (!marca) {
        return reply.code(404).send(response("Marca não encontrada", null, true));
      }
      return reply.code(200).send(response("Marca encontrada", marca));
    } catch (err) {
      return reply.code(500).send(response("Erro ao buscar marca", null, true));
    }
  });


  fastify.delete("/:id", async (req, reply) => {
    try {
      const deleted = await db("marcas").where("id", req.params.id).del();
      if (!deleted) {
        return reply.code(404).send(response("Marca não encontrada", null, true));
      }
      return reply.code(204).send(response("Marca excluída"));
    } catch (err) {
      return reply.code(500).send(response("Erro ao excluir marca", null, true));
    }
  });
}

export default marcasRoutes;