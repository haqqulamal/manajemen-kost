import { pool } from '../config/database.js';
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';

// GET /api/notifications - Get notifications for user
export async function getNotifications(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const connection = await pool.getConnection();

    const [rows] = await connection.execute(
      `SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC`,
      [req.user?.id]
    );

    connection.release();

    res.json(
      (rows as any).map((notif) => ({
        id: notif.id,
        type: notif.type,
        title: notif.title,
        description: notif.description,
        isRead: notif.is_read,
        actionUrl: notif.action_url,
        createdAt: notif.created_at,
      }))
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get notifications' });
  }
}

// PATCH /api/notifications/:id/read - Mark as read
export async function markNotificationAsRead(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    await connection.execute(
      'UPDATE notifications SET is_read = true WHERE id = ? AND user_id = ?',
      [id, req.user?.id]
    );

    connection.release();

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to mark notification as read' });
  }
}

// PATCH /api/notifications/mark-all-read - Mark all as read
export async function markAllNotificationsAsRead(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const connection = await pool.getConnection();

    await connection.execute(
      'UPDATE notifications SET is_read = true WHERE user_id = ?',
      [req.user?.id]
    );

    connection.release();

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to mark notifications as read' });
  }
}

// POST /api/notifications - Create notification (admin only)
export async function createNotification(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { user_id, type, title, description, action_url } = req.body;

    const connection = await pool.getConnection();

    const [result] = await connection.execute(
      `INSERT INTO notifications (user_id, type, title, description, action_url)
       VALUES (?, ?, ?, ?, ?)`,
      [user_id, type, title, description, action_url || null]
    );

    connection.release();

    res.status(201).json({
      id: (result as any).insertId,
      user_id,
      type,
      title,
      description,
      action_url,
      is_read: false,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create notification' });
  }
}
