#!/bin/sh
# entrypoint.sh
sleep 5s
# Run migrations
npx knex migrate:latest --knexfile ./knexfile.js

# Start the app
exec nodemon src/app.js
