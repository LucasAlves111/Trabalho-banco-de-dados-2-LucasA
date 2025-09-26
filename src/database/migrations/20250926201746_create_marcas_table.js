/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("marcas", table => {
    table.increments("id").primary();
    table.string("nome").notNullable();
    table.string("site");
    table.string("telefone");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTable("marcas");
}
