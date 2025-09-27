import db from "../database/index.js";
import { response } from "../model/response.js";

async function pedidosRoutes(fastify, options) {

  fastify.get("/", async (req, reply) => {
    try {
      const pedidos = await db("pedidos").select("*");
      for (const pedido of pedidos) {
        pedido.itens = await db("itens_pedidos").where("id_pedido", pedido.id);
      }
      return reply.code(200).send(response("Lista de pedidos", pedidos));
    } catch (err) {
      return reply.code(500).send(response("Erro ao listar pedidos", null, true));
    }
  });

 
  fastify.get("/:id", async (req, reply) => {
    try {
      const pedido = await db("pedidos").where("id", req.params.id).first();
      if (!pedido) {
        return reply.code(404).send(response("Pedido não encontrado", null, true));
      }
      pedido.itens = await db("itens_pedidos").where("id_pedido", pedido.id);
      return reply.code(200).send(response("Pedido encontrado", pedido));
    } catch (err) {
      return reply.code(500).send(response("Erro ao buscar pedido", null, true));
    }
  });

 
  fastify.get("/cidade/:cidade", async (req, reply) => {
    try {
      const pedidos = await db("pedidos")
        .join("clientes", "pedidos.id_cliente", "clientes.id")
        .where("clientes.cidade", req.params.cidade)
        .select("pedidos.*");
      for (const pedido of pedidos) {
        pedido.itens = await db("itens_pedidos").where("id_pedido", pedido.id);
      }
      return reply.code(200).send(response("Pedidos da cidade", pedidos));
    } catch (err) {
      return reply.code(500).send(response("Erro ao buscar pedidos da cidade", null, true));
    }
  });


  fastify.post("/", async (req, reply) => {
    try {
      const { data_pedido, id_cliente, valor_total, itens } = req.body;
      if (!data_pedido || !id_cliente || !valor_total || !Array.isArray(itens) || itens.length === 0) {
        return reply.code(400).send(response("Dados do pedido ou itens inválidos", null, true));
      }
      const [id] = await db("pedidos").insert({ data_pedido, id_cliente, valor_total });
      for (const item of itens) {
        await db("itens_pedidos").insert({ ...item, id_pedido: id });
      }
      const novoPedido = await db("pedidos").where("id", id).first();
      novoPedido.itens = await db("itens_pedidos").where("id_pedido", id);
      return reply.code(201).send(response("Pedido cadastrado", novoPedido));
    } catch (err) {
      return reply.code(500).send(response("Erro ao cadastrar pedido", null, true));
    }
  });
}

export default pedidosRoutes;
