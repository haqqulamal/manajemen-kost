import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';
import { setupDatabase } from './config/schema.js';

import authRoutes from './routes/auth.js';
import roomRoutes from './routes/rooms.js';
import tenantRoutes from './routes/tenants.js';
import paymentRoutes from './routes/payments.js';
import notificationRoutes from './routes/notifications.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Start server
async function start() {
  try {
    console.log('🔄 Testing database connection...');
    const connected = await testConnection();

    if (!connected) {
      console.error('❌ Could not connect to database');
      console.log('\n📝 Setup Instructions:');
      console.log('1. Make sure MySQL is running');
      console.log('2. Create database: mysql -u root -e "CREATE DATABASE boarding_house"');
      console.log('3. Copy .env.example to .env and update database credentials');
      console.log('4. Run: npm run db:setup');
      process.exit(1);
    }

    console.log('✅ Setting up database...');
    await setupDatabase();

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📚 API Documentation:`);
      console.log(`   POST   /api/auth/login        - Login`);
      console.log(`   POST   /api/auth/register     - Register`);
      console.log(`   GET    /api/rooms             - List rooms`);
      console.log(`   GET    /api/tenants           - List tenants (admin)`);
      console.log(`   GET    /api/payments          - List payments`);
      console.log(`   GET    /api/notifications     - Get notifications`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

start();
