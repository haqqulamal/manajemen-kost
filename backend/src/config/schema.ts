import { pool } from './database.js';
import bcrypt from 'bcryptjs';

export async function setupDatabase() {
  const connection = await pool.getConnection();

  try {
    console.log('🔧 Setting up database schema...');

    // Create users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'tenant') DEFAULT 'tenant',
        avatar VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Users table created');

    // Create rooms table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS rooms (
        id INT PRIMARY KEY AUTO_INCREMENT,
        unit VARCHAR(50) UNIQUE NOT NULL,
        type VARCHAR(100) NOT NULL,
        status ENUM('available', 'occupied', 'maintenance') DEFAULT 'available',
        rent DECIMAL(10, 2) NOT NULL,
        sqft INT,
        bed INT DEFAULT 1,
        bath INT DEFAULT 1,
        image VARCHAR(255),
        tenant_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (tenant_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);
    console.log('✅ Rooms table created');

    // Create tenants table (maps users to rooms)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS tenants (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL UNIQUE,
        room_id INT NOT NULL,
        join_date DATE NOT NULL,
        lease_end_date DATE,
        status ENUM('active', 'inactive', 'pending') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE RESTRICT
      )
    `);
    console.log('✅ Tenants table created');

    // Create payments table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT PRIMARY KEY AUTO_INCREMENT,
        tenant_id INT NOT NULL,
        room_id INT NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        due_date DATE NOT NULL,
        paid_date DATE,
        status ENUM('paid', 'pending', 'late', 'overdue') DEFAULT 'pending',
        description VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (tenant_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Payments table created');

    // Create notifications table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        type ENUM('payment', 'maintenance', 'announcement') DEFAULT 'announcement',
        title VARCHAR(255) NOT NULL,
        description TEXT,
        is_read BOOLEAN DEFAULT FALSE,
        action_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Notifications table created');

    // Insert seed data
    await seedDatabase(connection);

    console.log('✅ Database setup completed successfully!');
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    throw error;
  } finally {
    connection.release();
  }
}

async function seedDatabase(connection: any) {
  try {
    // Check if data already exists
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM users');
    if (rows[0].count > 0) {
      console.log('📝 Database already has data, skipping seed');
      return;
    }

    // Hash for password 'admin123'
    const adminPassword = await bcrypt.hash('admin123', 10);
    const tenantPassword = await bcrypt.hash('tenant123', 10);

    // Insert admin user
    await connection.execute(
      `INSERT INTO users (name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)`,
      [
        'Admin User',
        'admin@example.com',
        adminPassword,
        'admin',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      ]
    );
    console.log('✅ Admin user inserted');

    // Insert tenant users
    const tenantUsers = [
      {
        name: 'Sarah Jenkins',
        email: 'sarah@example.com',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      },
      {
        name: 'Marcus Rodriguez',
        email: 'marcus@example.com',
        avatar: null,
      },
      {
        name: 'David Chen',
        email: 'david@example.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      },
      {
        name: 'Emma Wilson',
        email: 'emma@example.com',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
      },
    ];

    const userIds: number[] = [];
    for (const tenant of tenantUsers) {
      const [result] = await connection.execute(
        `INSERT INTO users (name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)`,
        [tenant.name, tenant.email, tenantPassword, 'tenant', tenant.avatar]
      );
      userIds.push((result as any).insertId);
    }
    console.log('✅ Tenant users inserted');

    // Insert rooms
    const rooms = [
      {
        unit: 'Unit 101',
        type: 'Studio Suite',
        status: 'available',
        rent: 1200,
        sqft: 450,
        bed: 1,
        bath: 1,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
      },
      {
        unit: 'Unit 204',
        type: '1 Bedroom Apt',
        status: 'occupied',
        rent: 1850,
        sqft: 650,
        bed: 1,
        bath: 1,
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
        tenant_id: userIds[0],
      },
      {
        unit: 'Unit 305',
        type: '2 Bedroom Penthouse',
        status: 'occupied',
        rent: 2400,
        sqft: 1200,
        bed: 2,
        bath: 2,
        image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
        tenant_id: userIds[1],
      },
      {
        unit: 'Unit 112',
        type: 'Studio Suite',
        status: 'available',
        rent: 1150,
        sqft: 420,
        bed: 1,
        bath: 1,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
      },
    ];

    const roomIds: number[] = [];
    for (const room of rooms) {
      const [result] = await connection.execute(
        `INSERT INTO rooms (unit, type, status, rent, sqft, bed, bath, image, tenant_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          room.unit,
          room.type,
          room.status,
          room.rent,
          room.sqft,
          room.bed,
          room.bath,
          room.image || null,
          room.tenant_id || null,
        ]
      );
      roomIds.push((result as any).insertId);
    }
    console.log('✅ Rooms inserted');

    // Insert tenants (relationship between users and rooms)
    for (let i = 0; i < userIds.length; i++) {
      await connection.execute(
        `INSERT INTO tenants (user_id, room_id, join_date, status) VALUES (?, ?, ?, ?)`,
        [userIds[i], roomIds[i + 1], new Date('2023-10-20').toISOString().split('T')[0], 'active']
      );
    }
    console.log('✅ Tenants inserted');

    // Insert payments
    const today = new Date();
    for (let i = 0; i < userIds.length; i++) {
      const room = rooms[i + 1];
      // Current month payment
      await connection.execute(
        `INSERT INTO payments (tenant_id, room_id, amount, due_date, status) VALUES (?, ?, ?, ?, ?)`,
        [
          userIds[i],
          roomIds[i + 1],
          room.rent,
          new Date(today.getFullYear(), today.getMonth() + 1, 5)
            .toISOString()
            .split('T')[0],
          i === 0 ? 'paid' : i === 1 ? 'pending' : 'late',
        ]
      );
    }
    console.log('✅ Payments inserted');

    // Insert notifications
    for (const userId of userIds) {
      await connection.execute(
        `INSERT INTO notifications (user_id, type, title, description) VALUES (?, ?, ?, ?)`,
        [
          userId,
          'payment',
          'Payment Due',
          'Your rent payment is due on the 5th of next month',
        ]
      );
    }
    console.log('✅ Notifications inserted');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  }
}
