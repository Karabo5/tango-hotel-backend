import express from 'express';
import pool from '../../src/config/db';
const router = express.Router();

router.post('/', async (req, res) => {
  const { name, type, price, status, capacity, description, amenities, image } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [name, type, price, status, capacity, description, amenities.join(','), image]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to register room' });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, type, price, status, capacity, description, amenities, image } = req.body;
  try {
    const result = await pool.query(
      `UPDATE rooms SET name=$1, type=$2, price=$3, status=$4, capacity=$5,
       description=$6, amenities=$7, image=$8 WHERE id=$9 RETURNING *`,
      [name, type, price, status, capacity, description, amenities.join(','), image, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update room' });
  }
});

export default router; // ✅ Only one export
