import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'as_salah';

let clientPromise = globalThis._asSalahMongoClientPromise;

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured');
  }

  if (!clientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    });
    clientPromise = client.connect();
    globalThis._asSalahMongoClientPromise = clientPromise;
  }

  const connectedClient = await clientPromise;
  const dbName = process.env.MONGODB_DB || DEFAULT_DB_NAME;
  return connectedClient.db(dbName);
}

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI);
}
