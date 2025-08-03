const axios = require('axios');
const db = require('knex')(require('../../knexfile').development);


async function getOrCreateTypeId(typeName) {
  let type = await db('infrastructure_types').where({ name: typeName }).first();
  if (!type) {
    const [id] = await db('infrastructure_types').insert({ name: typeName, description: 'TfL Bike Station' }).returning('id');
    return typeof id === 'object' ? id.id : id;
  }
  return type.id;
}

async function getOrCreateLocationId(name, lat, lng) {
  let loc = await db('locations').where({ name, lat, lng }).first();
  if (!loc) {
    const [id] = await db('locations').insert({ name, lat, lng }).returning('id');
    return typeof id === 'object' ? id.id : id;
  }
  return loc.id;
}

async function ingestBikePoints() {
  const response = await axios.get('https://api.tfl.gov.uk/BikePoint/');
  const bikePoints = response.data;
  const typeId = await getOrCreateTypeId('Bike Station');
  for (const bp of bikePoints) {
    const locationId = await getOrCreateLocationId(bp.commonName, bp.lat, bp.lon);
    // Deduplicate: skip if already exists by metadata.id
    const exists = await db('cycling_infrastructure').whereRaw("metadata->>'id' = ?", [bp.id]).first();
    if (!exists) {
      await db('cycling_infrastructure').insert({
        location_id: locationId,
        type_id: typeId,
        geometry: null, // Could be set with PostGIS point
        status: 'active',
        metadata: bp
      });
    }
  }
}

module.exports = { ingestBikePoints };
