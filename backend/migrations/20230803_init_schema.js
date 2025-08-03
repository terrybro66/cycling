exports.up = async function(knex) {
  await knex.schema.createTable('locations', table => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.integer('parent_id').references('id').inTable('locations');
    table.decimal('lat', 9, 6);
    table.decimal('lng', 9, 6);
    table.jsonb('metadata');
  });

  await knex.schema.createTable('infrastructure_types', table => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.text('description');
    table.jsonb('metadata');
  });

  await knex.schema.createTable('cycling_infrastructure', table => {
    table.increments('id').primary();
    table.integer('location_id').references('id').inTable('locations').notNullable();
    table.integer('type_id').references('id').inTable('infrastructure_types').notNullable();
    table.specificType('geometry', 'geometry'); // PostGIS geometry
    table.string('status');
    table.jsonb('metadata');
  });

  await knex.schema.createTable('cycling_accidents', table => {
    table.increments('id').primary();
    table.integer('location_id').references('id').inTable('locations').notNullable();
    table.date('date').notNullable();
    table.string('severity');
    table.specificType('geometry', 'geometry'); // PostGIS geometry
    table.jsonb('metadata');
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('cycling_accidents');
  await knex.schema.dropTableIfExists('cycling_infrastructure');
  await knex.schema.dropTableIfExists('infrastructure_types');
  await knex.schema.dropTableIfExists('locations');
};
