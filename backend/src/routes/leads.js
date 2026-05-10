const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const pool = require('../db');

const router = express.Router();

// Helper: handle validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

// ── GET /api/leads ─────────────────────────────────────────────────────────────
// Query params: ?search=&status=&source=
router.get(
  '/',
  [
    query('search').optional().trim(),
    query('status').optional().isIn(['Interested', 'Not Interested', 'Converted', '']),
    query('source').optional().isIn(['Call', 'WhatsApp', 'Field', '']),
  ],
  validate,
  async (req, res) => {
    try {
      const { search = '', status = '', source = '' } = req.query;
      const values = [];
      const conditions = [];

      if (search) {
        values.push(`%${search}%`);
        conditions.push(`(name ILIKE $${values.length} OR phone ILIKE $${values.length})`);
      }
      if (status) {
        values.push(status);
        conditions.push(`status = $${values.length}`);
      }
      if (source) {
        values.push(source);
        conditions.push(`source = $${values.length}`);
      }

      const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const sql = `SELECT * FROM leads ${where} ORDER BY created_at DESC`;

      const { rows } = await pool.query(sql, values);
      res.json({ success: true, data: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
);

// ── GET /api/leads/stats ────────────────────────────────────────────────────────
router.get('/stats', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        COUNT(*)                                          AS total,
        COUNT(*) FILTER (WHERE status = 'Interested')    AS interested,
        COUNT(*) FILTER (WHERE status = 'Not Interested') AS not_interested,
        COUNT(*) FILTER (WHERE status = 'Converted')     AS converted,
        COUNT(*) FILTER (WHERE source = 'Call')          AS from_call,
        COUNT(*) FILTER (WHERE source = 'WhatsApp')      AS from_whatsapp,
        COUNT(*) FILTER (WHERE source = 'Field')         AS from_field
      FROM leads
    `);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── POST /api/leads ────────────────────────────────────────────────────────────
router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters'),
    body('phone')
      .trim()
      .notEmpty().withMessage('Phone is required')
      .matches(/^[+\d\s\-()]{7,20}$/).withMessage('Invalid phone number'),
    body('source')
      .isIn(['Call', 'WhatsApp', 'Field']).withMessage('Source must be Call, WhatsApp, or Field'),
  ],
  validate,
  async (req, res) => {
    try {
      const { name, phone, source } = req.body;
      const { rows } = await pool.query(
        'INSERT INTO leads (name, phone, source) VALUES ($1, $2, $3) RETURNING *',
        [name, phone, source]
      );
      res.status(201).json({ success: true, data: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
);

// ── PATCH /api/leads/:id/status ────────────────────────────────────────────────
router.patch(
  '/:id/status',
  [
    param('id').isInt({ min: 1 }).withMessage('Invalid lead ID'),
    body('status')
      .isIn(['Interested', 'Not Interested', 'Converted']).withMessage('Invalid status'),
  ],
  validate,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const { rows } = await pool.query(
        'UPDATE leads SET status = $1 WHERE id = $2 RETURNING *',
        [status, id]
      );
      if (!rows.length) return res.status(404).json({ success: false, message: 'Lead not found' });
      res.json({ success: true, data: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
);

// ── DELETE /api/leads/:id ──────────────────────────────────────────────────────
router.delete(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('Invalid lead ID')],
  validate,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { rows } = await pool.query('DELETE FROM leads WHERE id = $1 RETURNING id', [id]);
      if (!rows.length) return res.status(404).json({ success: false, message: 'Lead not found' });
      res.json({ success: true, message: 'Lead deleted', id: rows[0].id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
);

module.exports = router;
