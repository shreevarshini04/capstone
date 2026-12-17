require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Resource = require('../models/Resource');
const resources = require('./data');

(async () => {
  await connectDB();
  let added = 0;
  // Adds only missing titles, so running it twice does not create duplicates
  for (const item of resources) {
    if (!(await Resource.exists({ title: item.title }))) {
      await Resource.create(item);
      added += 1;
    }
  }
  console.log(`Added ${added} sample resources`);
})()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
