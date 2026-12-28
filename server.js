require('dotenv').config();
const express = require('express');
const logger = require('./middleware/logger.middleware');
const errorHandler = require('./middleware/error.middleware');
const { fail } = require('./middleware/validate');

const app = express();
app.use(express.json()); // read JSON body
app.use(logger);

app.use('/api/users', require('./routes/user.routes'));
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/products', require('./routes/product.routes'));

app.use((req, res, next) => next(fail(404, 'Route not found')));
app.use(errorHandler); // must be last

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
