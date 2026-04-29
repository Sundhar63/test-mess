import client from "./mess_reduction-main/src/backend/src/index.js";

async function runMigration() {
    try {
        await client.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS year_of_study INTEGER");
        await client.query(`
            CREATE TABLE IF NOT EXISTS otps (
                id SERIAL PRIMARY KEY,
                email VARCHAR(150) NOT NULL UNIQUE,
                otp_code VARCHAR(6) NOT NULL,
                expires_at TIMESTAMP NOT NULL,
                created_at TIMESTAMP DEFAULT NOW()
            )
        `);
        console.log("Migration successful!");
        process.exit(0);
    } catch (e) {
        console.error("Migration failed:", e.message);
        process.exit(1);
    }
}

runMigration();
