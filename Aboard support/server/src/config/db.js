const mongoose = require('mongoose');

let mongoServer = null;

const connectDB = async () => {
  // Idempotent check: if already connected, do nothing
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const uri = process.env.MONGODB_URI;

  if (uri) {
    try {
      console.log(`Connecting to MongoDB URI: ${uri.replace(/\/\/.*@/, '//<credentials>@')}`);
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log('MongoDB Connected successfully (External / Local MongoDB).');
      return;
    } catch (err) {
      console.warn('Failed to connect to provided MONGODB_URI. Falling back to embedded in-memory MongoDB...', err.message);
    }
  }

  // Automatic embedded in-memory database fallback for frictionless local execution
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    if (!mongoServer) {
      mongoServer = await MongoMemoryServer.create();
    }
    const memoryUri = mongoServer.getUri();
    await mongoose.connect(memoryUri);
    console.log('MongoDB Connected successfully (Embedded In-Memory Engine).');
  } catch (err) {
    console.error('Error initializing MongoDB:', err);
    throw err;
  }
};

const closeDB = async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
};

module.exports = { connectDB, closeDB };
