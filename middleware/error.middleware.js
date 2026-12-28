
module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === 'ER_DUP_ENTRY') { status = 409; message = 'Email already exists'; }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') { status = 409; message = 'Category still has products'; }
  if (status === 500) { console.error(err); message = 'Internal server error'; }
  res.status(status).json({ success: false, message });
};
