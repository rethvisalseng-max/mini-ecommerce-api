# Mini E-Commerce REST API
Node.js, Express.js 5, MySQL, mysql2, dotenv. No authentication.

## Run
1. Import `database.sql` into MySQL.
2. Copy `.env.example` to `.env` and set your MySQL password.
3. `npm install` then `npm start`.
4. Import `postman_collection.json` into Postman.

## Architecture
Request -> express.json -> logger -> router -> MySQL pool -> JSON response. Errors go to the error middleware.
- `server.js` starts the app and connects routers
- `config/database.js` connection pool
- `middleware/` logger, error handler, validation helpers
- `routes/` one file per module

## Database
`users` is independent. One `categories` row has many `products` (`products.category_id` -> `categories.id`).

## Endpoints
For each of `/api/users`, `/api/categories`, `/api/products`:
GET (all), GET /:id, POST, PUT /:id, DELETE /:id.
Products also support `?search=laptop` and `?category_id=1`.

| Resource | Body for POST and PUT |
|---|---|
| users | name, email |
| categories | name, description (optional) |
| products | name, price, stock, category_id, description and image (optional) |

PUT replaces the record, so send all fields.

## Status codes
200 OK, 201 Created, 400 invalid input, 404 not found, 409 duplicate email or category in use, 500 server error.

## Team
| Member | Responsibility |
|---|---|
| Reth Visal | User module, server setup, middleware |
| Phat Sophea 2 | Category module, database.sql |
| Soeun Kakrona 3 | Product module, search and filter, Postman |
