import { Pool } from "pg";

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL_POOLED,
});

export default async function initDB() {
    try {
        // users table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(150) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(30) DEFAULT 'attendee'
                    CHECK (role IN ('attendee', 'organizer')),
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            )
        `);

        // events table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS events (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                category VARCHAR(30) NOT NULL,
                date DATE NOT NULL,
                location VARCHAR(255) NOT NULL,
                total_seats INT NOT NULL CHECK (total_seats > 0),
                available_seats INT NOT NULL check (
                    available_seats >= 0 AND available_seats <= total_seats
                ),
                price DECIMAL(10, 2) NOT NULL,
                organizer_id INT NOT NULL REFERENCES users(id),
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            )
        `);

        // bookings table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS bookings (
                id SERIAL PRIMARY KEY,
                event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
                attendee_id INT NOT NULL REFERENCES users(id),
                tickets_booked INT NOT NULL CHECK (tickets_booked > 0),
                total_price DECIMAL(10, 2) NOT NULL,
                status VARCHAR(30) DEFAULT 'confirmed'
                    CHECK (status IN ('confirmed', 'cancelled')),
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            )
        `);

        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}
