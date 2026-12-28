const router = require('express').Router();
const db = require('../config/database');
const { fail, text, isId } = require('../middleware/validate');

const findUser = async (id) => {
  if (!isId(id)) throw fail(400, 'Invalid ID');
  const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
  if (!rows.length) throw fail(404, 'User not found');
  return rows[0];
};

const validate = (body = {}) => {
  const name = text(body.name, 'name', 100);
  const email = text(body.email, 'email', 150);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw fail(400, 'email is not valid');
  return [name, email];
};

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM users ORDER BY id');
  res.json({ success: true, data: rows });
});

router.get('/:id', async (req, res) => {
  res.json({ success: true, data: await findUser(req.params.id) });
});

router.post('/', async (req, res) => {
  const [result] = await db.execute('INSERT INTO users (name, email) VALUES (?, ?)', validate(req.body));
  res.status(201).json({ success: true, data: await findUser(result.insertId) });
});

router.put('/:id', async (req, res) => {
  const { id } = await findUser(req.params.id);
  await db.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', [...validate(req.body), id]);
  res.json({ success: true, data: await findUser(id) });
});

router.delete('/:id', async (req, res) => {
  const { id } = await findUser(req.params.id);
  await db.execute('DELETE FROM users WHERE id = ?', [id]);
  res.json({ success: true, message: 'User deleted' });
});

module.exports = router;
