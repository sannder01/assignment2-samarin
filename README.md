# Assignment 2 - Recipes API with Express

- Full name: Maxim Samarin
- Group: SE-2537
- Last digit of student ID: 3
- Variant: 3, Recipes at `/api/recipes`, filtered by `difficulty`

This is the Recipes API from Assignment 1 rebuilt with Express 5 in an MVC structure. The data is stored in `data/recipes.json`.

## Install and run

Node.js 22 or newer is required.

```
npm install
npm start
```

`npm run dev` starts the server with `node --watch`, so it restarts when files change. The port is taken from the `PORT` environment variable, or 3000 if it is not set.

## Recipe fields

| Field | Rule |
|---|---|
| `name` | required, non-empty string |
| `cuisine` | optional string |
| `difficulty` | required, `easy`, `medium` or `hard` |
| `cookingTime` | optional, integer minutes greater than 0 |

`id`, `createdAt` and `updatedAt` are set only by the server.

## Endpoints

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/` | 200, API info | - |
| GET | `/api/recipes` | 200, list, optional `?difficulty=easy` | - |
| GET | `/api/recipes/:id` | 200 | 404 |
| POST | `/api/recipes` | 201 and `Location` header | 400 |
| PUT | `/api/recipes/:id` | 200 | 400, 404 |
| PATCH | `/api/recipes/:id` | 200 | 400, 404 |
| DELETE | `/api/recipes/:id` | 204, empty body | 404 |

An unsupported method on these paths returns 405 with an `Allow` header. Any other path returns 404.

## Architecture

Every request first gets an ID in `requestId`, then `logger` starts the timer and `express.json()` parses the body into `req.body`. The router in `src/routes` matches the method and path and, for POST, PUT and PATCH, runs the `validate` middleware with the rules from the model. Then the controller reads `req`, calls the model, chooses the status code and sends the JSON response. The model in `src/models` is the only layer that works with the file, and it knows nothing about `req` and `res`. If any layer throws an error, Express passes it to `errorHandler`, which is registered last and sends the error response.

## What Express replaced

1. Reading the body from the stream and calling `JSON.parse` in `parseBody()` is now `express.json()`.
2. The routes table and `matchPath()` with manual `:id` matching are now `express.Router()` and `req.params`.
3. Parsing the query string with `new URL()` is now `req.query`.
4. The `sendJson()` helper with `writeHead`, `Content-Type` and `JSON.stringify` is now `res.status().json()`.
5. The `try/catch` around every handler is now the error-handling middleware, because Express 5 passes errors from async functions to it.

## Postman

The collection is in `postman/assignment2.postman_collection.json`. Run the Endpoints folder from top to bottom, because the create request saves the new id for the next requests.
