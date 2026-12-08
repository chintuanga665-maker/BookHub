require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const { connectDB } = require('./src/config/db');
const User = require('./src/models/User');
const { seedDatabase } = require('./src/utils/seedData');

// Route imports
const authRoutes = require('./src/routes/authRoutes');
const profileRoutes = require('./src/routes/profileRoutes');
const connectionRoutes = require('./src/routes/connectionRoutes');
const messageRoutes = require('./src/routes/messageRoutes');
const helpRequestRoutes = require('./src/routes/helpRequestRoutes');
const experienceRoutes = require('./src/routes/experienceRoutes');
const adminRoutes = require('./src/routes/adminRoutes');

const app = express();
const server = http.createServer(app);

// Cross-Origin Resource Sharing setup
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// Initialize Real-time Socket.IO
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Realtime connection handling
io.on('connection', (socket) => {
  // Client joins personal room using their user ID for targeted message delivery
  socket.on('join_room', (userId) => {
    if (userId) {
      socket.join(userId.toString());
    }
  });

  socket.on('disconnect', () => {
    // Handled automatically by socket.io
  });
});

// Provide socket instance to request context
app.set('io', io);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    tagline: 'Go Abroad. Don’t Go Alone.',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/connections', connectionRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/help-requests', helpRequestRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/admin', adminRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Application Error:', err);
  res.status(500).json({
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'production' ? null : err.message,
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    // Auto-seed if database is fresh
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Database empty: auto-seeding sample Indian abroad members and student personas...');
      await seedDatabase();
    }

    server.listen(PORT, () => {
      console.log(`=======================================================`);
      console.log(` Abroad Support & Community Platform Backend Running `);
      console.log(` Port: http://localhost:${PORT}`);
      console.log(` Health: http://localhost:${PORT}/api/health`);
      console.log(`=======================================================`);
    });
  } catch (err) {
    console.error('Fatal Server Initialization Error:', err);
    process.exit(1);
  }
};

startServer();

module.exports = { app, server };
