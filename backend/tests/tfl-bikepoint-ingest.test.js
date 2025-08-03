// TDD: TfL BikePoint API ingestion test
const nock = require('nock');
const request = require('supertest');
const app = require('../src/index');
const db = require('knex')(require('../knexfile').development);

const bikePointSample = [
  {
    "id": "BikePoints_1",
    "commonName": "River Street , Clerkenwell",
    "lat": 51.529163,
    "lon": -0.10997,
    "additionalProperties": [
      { "key": "NbBikes", "value": "14" },
      { "key": "NbDocks", "value": "20" }
    ]
  }
];

describe('TfL BikePoint Ingestion', () => {
  beforeAll(() => {
    nock('https://api.tfl.gov.uk')
      .get('/BikePoint/')
      .reply(200, bikePointSample);
  });

  afterAll(async () => {
    await db('cycling_infrastructure').where({ location_id: 1 }).del();
    await db.destroy();
    nock.cleanAll();
  });

  it('should fetch BikePoint data and store as cycling_infrastructure', async () => {
    const res = await request(app).post('/api/ingest/tfl');
    expect(res.statusCode).toBe(200);
    // Check DB for inserted data (mocked location_id/type_id for test)
    const infra = await db('cycling_infrastructure').where({ location_id: 1 }).first();
    expect(infra).toBeDefined();
    expect(infra.metadata).toBeDefined();
    expect(infra.metadata.id).toBe('BikePoints_1');
    expect(infra.metadata.commonName).toBe('River Street , Clerkenwell');
  });
});
