import Fastify from "fastify";
import marcasRoutes from "./src/routes/marcas.js";
import produtosRoutes from "./src/routes/produtos.js";
import clientesRoutes from "./src/routes/clientes.js";
import pedidosRoutes from "./src/routes/pedidos.js";

const app = Fastify({
  logger: true,
});

app.register(marcasRoutes, { prefix: "/marcas" });
app.register(produtosRoutes, { prefix: "/produtos" });
app.register(clientesRoutes, { prefix: "/clientes" });
app.register(pedidosRoutes, { prefix: "/pedidos" });

export default app;
