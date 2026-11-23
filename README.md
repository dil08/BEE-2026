# Fee-2-project

## Run the website with MongoDB

The website's sign-up, login, table reservation, and contact forms use the Express backend in `Backend/`. Successful sign-in shows an initials profile menu with a server-backed logout action.

1. Install Node.js and start a local MongoDB server, or create a MongoDB Atlas database.
2. In `Backend/`, copy `.env.example` to `.env`. Set `MONGODB_URI` to your database connection string and replace `SESSION_SECRET` with a random secret of at least 32 characters.
3. From the `Backend/` directory, run `npm install` once and then `npm start`.
4. Open `http://localhost:3000/restaurant.html`.

Passwords are stored as bcrypt hashes. Sign-in sessions, reservations, and contact messages are stored in MongoDB. Do not commit the `.env` file.