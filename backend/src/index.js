const express = require('express');
const tflIngestRouter = require('./routes/tfl-ingest');

const app = express();

app.use(express.json());
app.use('/api/ingest/tfl', tflIngestRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Cycling Infrastructure API' });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
