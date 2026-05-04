import { pool } from '../config/database.js';
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';

// GET /api/rooms - Get all rooms (admin) or tenant's room (tenant)
export async function getRooms(req: AuthRequest, res: Response): Promise<void> {
  try {
    const connection = await pool.getConnection();

    let query = `
      SELECT r.*, u.name as tenant_name, u.avatar
      FROM rooms r
      LEFT JOIN users u ON r.tenant_id = u.id
    `;

    let rows: any[] = [];

    if (req.user?.role === 'tenant') {
      // Tenants only see their own room
      const [tenantResult] = await connection.execute(
        'SELECT room_id FROM tenants WHERE user_id = ?',
        [req.user.id]
      );
      const tenant = (tenantResult as any)[0];

      if (!tenant) {
        connection.release();
        res.status(404).json({ error: 'No room assigned' });
        return;
      }

      query += ' WHERE r.id = ?';
      [rows] = await connection.execute(query, [tenant.room_id]);
    } else {
      // Admins see all rooms
      [rows] = await connection.execute(query);
    }

    connection.release();

    res.json(rows.map((room) => ({
      id: room.id,
      unit: room.unit,
      type: room.type,
      status: room.status,
      rent: room.rent,
      sqft: room.sqft,
      bed: room.bed,
      bath: room.bath,
      image: room.image,
      tenant: room.tenant_name,
      tenant_id: room.tenant_id,
      tenant_avatar: room.avatar,
    })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get rooms' });
  }
}

// GET /api/rooms/:id - Get single room
export async function getRoom(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [rows] = await connection.execute(
      `SELECT r.*, u.name as tenant_name FROM rooms r
       LEFT JOIN users u ON r.tenant_id = u.id
       WHERE r.id = ?`,
      [id]
    );

    connection.release();

    const room = (rows as any)[0];
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }

    res.json(room);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get room' });
  }
}

// POST /api/rooms - Create room (admin only)
export async function createRoom(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { unit, type, rent, sqft, bed, bath, image } = req.body;

    if (!unit || !type || !rent) {
      res.status(400).json({ error: 'Unit, type, and rent required' });
      return;
    }

    const connection = await pool.getConnection();

    const [result] = await connection.execute(
      `INSERT INTO rooms (unit, type, rent, sqft, bed, bath, image, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'available')`,
      [unit, type, rent, sqft || 0, bed || 1, bath || 1, image || null]
    );

    connection.release();

    res.status(201).json({
      id: (result as any).insertId,
      unit,
      type,
      rent,
      sqft,
      bed,
      bath,
      image,
      status: 'available',
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create room' });
  }
}

// PUT /api/rooms/:id - Update room (admin only)
export async function updateRoom(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { unit, type, rent, sqft, bed, bath, image, status } = req.body;

    const connection = await pool.getConnection();

    await connection.execute(
      `UPDATE rooms SET unit = ?, type = ?, rent = ?, sqft = ?, bed = ?, bath = ?, image = ?, status = ?
       WHERE id = ?`,
      [unit, type, rent, sqft, bed, bath, image, status, id]
    );

    const [rows] = await connection.execute('SELECT * FROM rooms WHERE id = ?', [
      id,
    ]);

    connection.release();

    res.json((rows as any)[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update room' });
  }
}

// DELETE /api/rooms/:id - Delete room (admin only)
export async function deleteRoom(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    await connection.execute('DELETE FROM rooms WHERE id = ?', [id]);
    connection.release();

    res.json({ message: 'Room deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete room' });
  }
}
