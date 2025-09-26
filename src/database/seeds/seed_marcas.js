/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  
  await knex('marcas').del()
  await knex('marcas').insert([

{nome: "Apple"	,site:"apple.com"	,telefone: "0800-761-0867"},
{nome: "Samsung"	,site:"samsung.com"	,telefone: "0800-761-0900"},
{nome: "Xiaomi"	,site:"xiaomi.com"	,telefone: "0800-761-0800"},
{nome: "Huawei"	,site:"huawei.com"	,telefone: "0800-761-0700"}


  ]);
};
