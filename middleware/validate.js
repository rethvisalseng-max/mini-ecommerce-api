const fail = (status, message) => Object.assign(new Error(message), { status });


const text = (value, field, max) => {
  if (typeof value !== 'string' || !value.trim()) throw fail(400, `${field} is required`);
  if (value.trim().length > max) throw fail(400, `${field} must be at most ${max} characters`);
  return value.trim();
};

const isId = (v) => /^[1-9]\d*$/.test(String(v));

module.exports = { fail, text, isId };
