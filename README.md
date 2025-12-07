# NestJS Assessment - Users CRUD + JWT + TypeORM (Postgres)

## Setup
1. Ensure PostgreSQL is running and a database named `testdb` exists with user `postgres` and password `root`.
2. Copy `.env.example` to `.env` and adjust if needed.
3. Install dependencies:
   ```
   npm install
   ```
4. Run the app:
   ```
   npm run start:dev
   ```

## Features
- Users CRUD (id, name, email, password)
- Password hashing with bcrypt
- JWT Authentication (login, protected endpoints)
- TypeORM config pointing to testdb (synchronize enabled for assessment)
- Unit tests for UsersService (Jest)

## Notes
- This is a minimal skeleton intended for assessment submission. Run `npm install` to install dependencies before running.
