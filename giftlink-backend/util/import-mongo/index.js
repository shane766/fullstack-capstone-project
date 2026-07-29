require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URL || 'mongodb://localhost:27017';
const dbName = 'giftdb';
const filename = path.join(__dirname, 'gifts.json');

async function loadData() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('gifts');
    const existing = await collection.countDocuments();
    if (existing > 0) {
      await collection.deleteMany({});
    }
    const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
    const result = await collection.insertMany(data);
    console.log(`${result.insertedCount} documents were inserted`);
  } finally {
    await client.close();
  }
}
loadData();
