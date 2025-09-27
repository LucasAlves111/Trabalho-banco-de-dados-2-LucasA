import { database as db } from "../database/index.js";
import { response } from "../model/response.js";

async function produtosRoutes(fastify, options) {

  fastify.get("/", async (req, reply) => {
    try {
      const produtos = await db("produtos")
        .select("produtos.*", "marcas.nome as marca")
        .leftJoin("marcas", "produtos.id_marca", "marcas.id");

      return reply.code(200).send(response("Lista de produtos", produtos));
    } catch (err) {
      return reply.code(500).send(response("Erro ao listar produtos", null, true));
    }
  });

  fastify.get("/:id", async (req, reply) => {
    try {
      const produto = await db("produtos")
        .select("produtos.*", "marcas.nome as marca")
        .leftJoin("marcas", "produtos.id_marca", "marcas.id")
        .where("produtos.id", req.params.id)
        .first();

      if (!produto) {
        return reply.code(404).send(response("Produto não encontrado", null, true));
      }

      return reply.code(200).send(response("Produto encontrado", produto));
    } catch (err) {
      return reply.code(500).send(response("Erro ao buscar produto", null, true));
    }
  });


  fastify.post("/", async (req, reply) => {
    try {
      const { nome, preco, estoque, id_marca } = req.body;

      if (!nome || !preco || !estoque || !id_marca) {
        return reply.code(400).send(response("Campos obrigatórios faltando", null, true));
      }

      const [id] = await db("produtos").insert({
        nome,
        preco,
        estoque,
        id_marca,
      });

      const novoProduto = await db("produtos").where("id", id).first();

      return reply.code(201).send(response("Produto criado com sucesso", novoProduto));
    } catch (err) {
      return reply.code(500).send(response("Erro ao criar produto", null, true));
    }
  });
}

export default produtosRoutes;
