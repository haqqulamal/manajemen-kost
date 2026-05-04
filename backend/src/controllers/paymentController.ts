import { pool } from '../config/database.js';
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';

// GET /api/payments - Get payments
export async function getPayments(req: AuthRequest, res: Response): Promise<void> {
  try {
    const connection = await pool.getConnection();
    let query = '';
    let params: any[] = [];

    if (req.user?.role === 'tenant') {
      // Tenants only see their own payments
      query = `
        SELECT p.*, u.name as tenant_name, r.unit as room
        FROM payments p
        JOIN users u ON p.tenant_id = u.id
        JOIN rooms r ON p.room_id = r.id
        WHERE p.tenant_id = ?
        ORDER BY p.due_date DESC
      `;
      params = [req.user.id];
    } else {
      // Admins see all payments
      query = `
        SELECT p.*, u.name as tenant_name, r.unit as room
        FROM payments p
        JOIN users u ON p.tenant_id = u.id
        JOIN rooms r ON p.room_id = r.id
        ORDER BY p.due_date DESC
      `;
    }

    const [rows] = await connection.execute(query, params);
    connection.release();

    const payments = (rows as any).map((payment) => ({
      id: payment.id,
      tenant: payment.tenant_name,
      room: payment.room,
      date: payment.due_date
        ? new Date(payment.due_date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        : 'N/A',
      amount: payment.amount,
      status: payment.status,
      paidDate: payment.paid_date,
    }));

    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get payments' });
  }
}

// GET /api/payments/:id - Get single payment
export async function getPayment(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [rows] = await connection.execute(
      `SELECT p.*, u.name as tenant_name, r.unit as room
       FROM payments p
       JOIN users u ON p.tenant_id = u.id
       JOIN rooms r ON p.room_id = r.id
       WHERE p.id = ?`,
      [id]
    );

    connection.release();

    const payment = (rows as any)[0];
    if (!payment) {
      res.status(404).json({ error: 'Payment not found' });
      return;
    }

    // Check access
    if (
      req.user?.role === 'tenant' &&
      req.user.id !== payment.tenant_id
    ) {
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get payment' });
  }
}

// POST /api/payments - Create payment (admin only)
export async function createPayment(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { tenant_id, room_id, amount, due_date, description } = req.body;

    if (!tenant_id || !room_id || !amount || !due_date) {
      res.status(400).json({
        error: 'Tenant ID, room ID, amount, and due date required',
      });
      return;
    }

    const connection = await pool.getConnection();

    const [result] = await connection.execute(
      `INSERT INTO payments (tenant_id, room_id, amount, due_date, status, description)
       VALUES (?, ?, ?, ?, 'pending', ?)`,
      [tenant_id, room_id, amount, due_date, description || null]
    );

    connection.release();

    res.status(201).json({
      id: (result as any).insertId,
      tenant_id,
      room_id,
      amount,
      due_date,
      status: 'pending',
      description,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create payment' });
  }
}

// PUT /api/payments/:id - Update payment status (admin or tenant)
export async function updatePayment(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { status, paid_date } = req.body;

    const connection = await pool.getConnection();

    // Get payment details to check access
    const [paymentRows] = await connection.execute(
      'SELECT tenant_id FROM payments WHERE id = ?',
      [id]
    );

    const payment = (paymentRows as any)[0];
    if (!payment) {
      res.status(404).json({ error: 'Payment not found' });
      return;
    }

    // Check access
    if (req.user?.role === 'tenant' && req.user.id !== payment.tenant_id) {
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    const updateDate = status === 'paid' ? new Date().toISOString().split('T')[0] : paid_date || null;

    await connection.execute(
      'UPDATE payments SET status = ?, paid_date = ? WHERE id = ?',
      [status, updateDate, id]
    );

    const [rows] = await connection.execute(
      'SELECT * FROM payments WHERE id = ?',
      [id]
    );

    connection.release();

    res.json((rows as any)[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update payment' });
  }
}

// DELETE /api/payments/:id - Delete payment (admin only)
export async function deletePayment(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    await connection.execute('DELETE FROM payments WHERE id = ?', [id]);
    connection.release();

    res.json({ message: 'Payment deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete payment' });
  }
}

// GET /api/dashboard - Admin dashboard stats
export async function getDashboardStats(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const connection = await pool.getConnection();

    // Total rooms
    const [totalRooms] = await connection.execute(
      'SELECT COUNT(*) as total FROM rooms'
    );

    // Occupied rooms
    const [occupiedRooms] = await connection.execute(
      "SELECT COUNT(*) as total FROM rooms WHERE status = 'occupied'"
    );

    // Total revenue
    const [totalRevenue] = await connection.execute(
      'SELECT SUM(rent) as total FROM rooms WHERE status = ?',
      ['occupied']
    );

    // Total tenants
    const [totalTenants] = await connection.execute(
      "SELECT COUNT(*) as total FROM users WHERE role = 'tenant'"
    );

    // Recent payments
    const [recentPayments] = await connection.execute(
      `SELECT p.*, u.name FROM payments p
       JOIN users u ON p.tenant_id = u.id
       ORDER BY p.created_at DESC LIMIT 5`
    );

    connection.release();

    res.json({
      totalRooms: (totalRooms as any)[0].total,
      occupiedRooms: (occupiedRooms as any)[0].total,
      totalRevenue: (totalRevenue as any)[0].total || 0,
      totalTenants: (totalTenants as any)[0].total,
      recentPayments: (recentPayments as any).map((p) => ({
        id: p.id,
        tenant: p.name,
        amount: p.amount,
        date: p.created_at,
        status: p.status,
      })),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get dashboard stats' });
  }
}
