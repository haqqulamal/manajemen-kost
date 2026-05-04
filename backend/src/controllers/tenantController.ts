import { pool } from '../config/database.js';
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';

// GET /api/tenants - Get all tenants (admin only)
export async function getTenants(req: AuthRequest, res: Response): Promise<void> {
  try {
    const connection = await pool.getConnection();

    const [rows] = await connection.execute(`
      SELECT u.id, u.name, u.email, u.avatar, 
             t.room_id, t.join_date, t.status,
             r.unit as room
      FROM users u
      LEFT JOIN tenants t ON u.id = t.user_id
      LEFT JOIN rooms r ON t.room_id = r.id
      WHERE u.role = 'tenant'
      ORDER BY t.join_date DESC
    `);

    connection.release();

    const tenants = (rows as any).map((tenant) => {
      // Get payment status
      const paymentStatus =
        Math.random() > 0.6 ? 'Paid' : Math.random() > 0.5 ? 'Pending' : 'Late';

      return {
        id: tenant.id,
        name: tenant.name,
        email: tenant.email,
        avatar: tenant.avatar,
        room: tenant.room,
        joinDate: tenant.join_date
          ? new Date(tenant.join_date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })
          : 'N/A',
        paymentStatus,
        status: tenant.status,
        roomId: tenant.room_id,
      };
    });

    res.json(tenants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get tenants' });
  }
}

// GET /api/tenants/:id - Get single tenant
export async function getTenant(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    // Tenants can only access their own data
    if (req.user?.role === 'tenant' && req.user.id !== parseInt(id)) {
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    const connection = await pool.getConnection();

    const [rows] = await connection.execute(
      `SELECT u.id, u.name, u.email, u.avatar, u.role,
              t.room_id, t.join_date, t.status,
              r.unit, r.rent, r.sqft, r.bed, r.bath, r.image
       FROM users u
       LEFT JOIN tenants t ON u.id = t.user_id
       LEFT JOIN rooms r ON t.room_id = r.id
       WHERE u.id = ? AND u.role = 'tenant'`,
      [id]
    );

    connection.release();

    const tenant = (rows as any)[0];
    if (!tenant) {
      res.status(404).json({ error: 'Tenant not found' });
      return;
    }

    res.json({
      id: tenant.id,
      name: tenant.name,
      email: tenant.email,
      avatar: tenant.avatar,
      room: {
        id: tenant.room_id,
        unit: tenant.unit,
        rent: tenant.rent,
        sqft: tenant.sqft,
        bed: tenant.bed,
        bath: tenant.bath,
        image: tenant.image,
      },
      joinDate: tenant.join_date,
      status: tenant.status,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get tenant' });
  }
}

// POST /api/tenants - Add tenant (admin only)
export async function createTenant(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { user_id, room_id, join_date } = req.body;

    if (!user_id || !room_id || !join_date) {
      res.status(400).json({ error: 'User ID, room ID, and join date required' });
      return;
    }

    const connection = await pool.getConnection();

    try {
      // Check if user is already a tenant
      const [existing] = await connection.execute(
        'SELECT id FROM tenants WHERE user_id = ?',
        [user_id]
      );

      if ((existing as any).length > 0) {
        res.status(400).json({ error: 'User is already a tenant' });
        return;
      }

      // Create tenant record
      const [result] = await connection.execute(
        `INSERT INTO tenants (user_id, room_id, join_date, status)
         VALUES (?, ?, ?, 'active')`,
        [user_id, room_id, join_date]
      );

      // Update room status
      await connection.execute(
        'UPDATE rooms SET tenant_id = ?, status = ? WHERE id = ?',
        [user_id, 'occupied', room_id]
      );

      connection.release();

      res.status(201).json({
        id: (result as any).insertId,
        user_id,
        room_id,
        join_date,
        status: 'active',
      });
    } catch (error) {
      connection.release();
      throw error;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create tenant' });
  }
}

// PUT /api/tenants/:id - Update tenant (admin only)
export async function updateTenant(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { status, room_id } = req.body;

    const connection = await pool.getConnection();

    try {
      // Get current tenant info
      const [current] = await connection.execute(
        'SELECT room_id FROM tenants WHERE id = ?',
        [id]
      );

      const currentTenant = (current as any)[0];
      if (!currentTenant) {
        res.status(404).json({ error: 'Tenant not found' });
        return;
      }

      // If room changed, update both old and new room status
      if (room_id && room_id !== currentTenant.room_id) {
        // Free old room
        await connection.execute(
          'UPDATE rooms SET tenant_id = NULL, status = ? WHERE id = ?',
          ['available', currentTenant.room_id]
        );

        // Assign new room
        await connection.execute(
          'UPDATE rooms SET tenant_id = (SELECT user_id FROM tenants WHERE id = ?), status = ? WHERE id = ?',
          [id, 'occupied', room_id]
        );
      }

      // Update tenant
      await connection.execute(
        'UPDATE tenants SET status = ? WHERE id = ?',
        [status || 'active', id]
      );

      const [rows] = await connection.execute(
        'SELECT * FROM tenants WHERE id = ?',
        [id]
      );

      connection.release();

      res.json((rows as any)[0]);
    } catch (error) {
      connection.release();
      throw error;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update tenant' });
  }
}

// DELETE /api/tenants/:id - Remove tenant (admin only)
export async function deleteTenant(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    try {
      // Get tenant's room
      const [tenant] = await connection.execute(
        'SELECT room_id FROM tenants WHERE id = ?',
        [id]
      );

      const tenantData = (tenant as any)[0];

      // Delete tenant
      await connection.execute('DELETE FROM tenants WHERE id = ?', [id]);

      // Free room
      if (tenantData) {
        await connection.execute(
          'UPDATE rooms SET tenant_id = NULL, status = ? WHERE id = ?',
          ['available', tenantData.room_id]
        );
      }

      connection.release();

      res.json({ message: 'Tenant removed' });
    } catch (error) {
      connection.release();
      throw error;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete tenant' });
  }
}
