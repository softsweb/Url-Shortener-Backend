/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable("urls", (table) => {
        table.increments("id").primary();
        table.string("short_code", 16).unique().notNullable();
        table.string("original_url", 256).notNullable();
        table.timestamps(true, true); // created_at, updated_at
        });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema.dropTableIfExists("urls");
};
