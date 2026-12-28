const router = require('express').Router();
const db = require('../config/database');
const { fail, text, isId } = require('../middleware/validate');


const SELECT = `SELECT p.*, c.name AS category_name, c.description AS category_description
  FROM products p JOIN categories c ON p.category_id = c.id`;

const findProduct = async (id) => {
  if (!isId(id)) throw fail(400, 'Invalid ID');
  const [rows] = await db.execute(`${SELECT} WHERE p.id = ?`, [id]);
  if (!rows.length) throw fail(404, 'Product not found');
  return rows[0];
};

const validate = async (body = {}) => {
  const name = text(body.name, 'name', 150);
  const { description = null, price, stock, image = null, category_id } = body;
  if (description !== null && typeof description !== 'string') throw fail(400, 'description must be text');
  if (typeof price !== 'number' || price < 0 || price > 99999999.99) throw fail(400, 'price must be a number from 0 to 99999999.99');
  if (!Number.isInteger(stock) || stock < 0 || stock > 2147483647) throw fail(400, 'stock must be a whole number, 0 or more');
  if (image !== null && (typeof image !== 'string' || image.length > 255)) throw fail(400, 'image must be text up to 255 characters');
  if (!isId(category_id)) throw fail(400, 'category_id is required');
  const [cat] = await db.execute('SELECT id FROM categories WHERE id = ?', [category_id]);
  if (!cat.length) throw fail(400, 'category_id does not exist');
  return [name, description, price, stock, image, category_id];
};


router.get('/', async (req, res) => {
  const { search, category_id } = req.query;
  const where = [];
  const values = [];
  if (search) { where.push('p.name LIKE ?'); values.push(`%${search}%`); }
  if (category_id !== undefined) {
    if (!isId(category_id)) throw fail(400, 'category_id is not valid');
    where.push('p.category_id = ?'); values.push(category_id);
  }
  const sql = SELECT + (where.length ? ` WHERE ${where.join(' AND ')}` : '') + ' ORDER BY p.id';
  const [rows] = await db.execute(sql, values);
  res.json({ success: true, data: rows });
});

router.get('/:id', async (req, res) => {
  res.json({ success: true, data: await findProduct(req.params.id) });
});

router.post('/', async (req, res) => {
  const [result] = await db.execute(
    'INSERT INTO products (name, description, price, stock, image, category_id) VALUES (?, ?, ?, ?, ?, ?)',
    await validate(req.body));
  res.status(201).json({ success: true, data: await findProduct(result.insertId) });
});

router.put('/:id', async (req, res) => {
  const { id } = await findProduct(req.params.id);
  await db.execute(
    'UPDATE products SET name=?, description=?, price=?, stock=?, image=?, category_id=? WHERE id=?',
    [...await validate(req.body), id]);
  res.json({ success: true, data: await findProduct(id) });
});

router.delete('/:id', async (req, res) => {
  const { id } = await findProduct(req.params.id);
  await db.execute('DELETE FROM products WHERE id = ?', [id]);
  res.json({ success: true, message: 'Product deleted' });
});

module.exports = router;
