/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("pedidos", table => {
    table.increments("id").primary(); // id como PK
    table.date("data_pedido").notNullable(); // data do pedido
    table.integer("id_cliente").unsigned().notNullable() // FK para clientes
      .references("id").inTable("clientes")
      .onDelete("CASCADE");
    table.decimal("valor_total", 10, 2).notNullable(); // valor total do pedido
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTable("pedidos");
}
