const router = require('express').Router();
const db = require('../config/database');
const { fail, text, isId } = require('../middleware/validate');

const findCategory = async (id) => {
  if (!isId(id)) throw fail(400, 'Invalid ID');
  const [rows] = await db.execute('SELECT * FROM categories WHERE id = ?', [id]);
  if (!rows.length) throw fail(404, 'Category not found');
  return rows[0];
};

const validate = (body = {}) => {
  const name = text(body.name, 'name', 100);
  const description = body.description ?? null;
  if (description !== null && typeof description !== 'string') throw fail(400, 'description must be text');
  return [name, description];
};

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM categories ORDER BY id');
  res.json({ success: true, data: rows });
});

router.get('/:id', async (req, res) => {
  res.json({ success: true, data: await findCategory(req.params.id) });
});

router.post('/', async (req, res) => {
  const [result] = await db.execute('INSERT INTO categories (name, description) VALUES (?, ?)', validate(req.body));
  res.status(201).json({ success: true, data: await findCategory(result.insertId) });
});

router.put('/:id', async (req, res) => {
  const { id } = await findCategory(req.params.id);
  await db.execute('UPDATE categories SET name = ?, description = ? WHERE id = ?', [...validate(req.body), id]);
  res.json({ success: true, data: await findCategory(id) });
});

router.delete('/:id', async (req, res) => {
  const { id } = await findCategory(req.params.id);
  const [products] = await db.execute('SELECT id FROM products WHERE category_id = ? LIMIT 1', [id]);
  if (products.length) throw fail(409, 'Cannot delete: category still has products');
  await db.execute('DELETE FROM categories WHERE id = ?', [id]);
  res.json({ success: true, message: 'Category deleted' });
});

module.exports = router;
