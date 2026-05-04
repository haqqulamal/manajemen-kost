import { pool } from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';

export async function loginUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password required' });
      return;
    }

    const connection = await pool.getConnection();
    const [rows] = await connection.execute(
      'SELECT id, name, email, password, role, avatar FROM users WHERE email = ?',
      [email]
    );
    connection.release();

    const user = (rows as any)[0];
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
}

export async function registerUser(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { name, email, password, role = 'tenant' } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ error: 'Name, email, and password required' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, role]
      );

      const userId = (result as any).insertId;

      const token = jwt.sign(
        {
          id: userId,
          email,
          role,
          name,
        },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
      );

      res.status(201).json({
        token,
        user: {
          id: userId,
          name,
          email,
          role,
        },
      });
    } finally {
      connection.release();
    }
  } catch (error: any) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Registration failed' });
    }
  }
}

export async function getCurrentUser(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    const connection = await pool.getConnection();
    const [rows] = await connection.execute(
      'SELECT id, name, email, role, avatar FROM users WHERE id = ?',
      [req.user.id]
    );
    connection.release();

    const user = (rows as any)[0];
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get user' });
  }
}
