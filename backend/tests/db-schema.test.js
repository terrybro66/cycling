// TDD: Database schema tests for cycling infrastructure
const knex = require('knex');
const config = require('../knexfile').development;

let db;

describe('Database Schema', () => {
  beforeAll(async () => {
    db = knex(config);
    // Optionally: run migrations here
  });

  afterAll(async () => {
    await db.destroy();
  });

  it('should have a locations table with correct columns', async () => {
    const exists = await db.schema.hasTable('locations');
    expect(exists).toBe(true);
    const columns = await db('information_schema.columns')
      .select('column_name')
      .where({ table_name: 'locations' });
    const colNames = columns.map(c => c.column_name);
    expect(colNames).toEqual(
      expect.arrayContaining(['id', 'name', 'parent_id', 'lat', 'lng', 'metadata'])
    );
  });

  it('should have an infrastructure_types table with correct columns', async () => {
    const exists = await db.schema.hasTable('infrastructure_types');
    expect(exists).toBe(true);
    const columns = await db('information_schema.columns')
      .select('column_name')
      .where({ table_name: 'infrastructure_types' });
    const colNames = columns.map(c => c.column_name);
    expect(colNames).toEqual(
      expect.arrayContaining(['id', 'name', 'description', 'metadata'])
    );
  });

  it('should have a cycling_infrastructure table with correct columns', async () => {
    const exists = await db.schema.hasTable('cycling_infrastructure');
    expect(exists).toBe(true);
    const columns = await db('information_schema.columns')
      .select('column_name')
      .where({ table_name: 'cycling_infrastructure' });
    const colNames = columns.map(c => c.column_name);
    expect(colNames).toEqual(
      expect.arrayContaining(['id', 'location_id', 'type_id', 'geometry', 'status', 'metadata'])
    );
  });

  it('should have a cycling_accidents table with correct columns', async () => {
    const exists = await db.schema.hasTable('cycling_accidents');
    expect(exists).toBe(true);
    const columns = await db('information_schema.columns')
      .select('column_name')
      .where({ table_name: 'cycling_accidents' });
    const colNames = columns.map(c => c.column_name);
    expect(colNames).toEqual(
      expect.arrayContaining(['id', 'location_id', 'date', 'severity', 'geometry', 'metadata'])
    );
  });
});
