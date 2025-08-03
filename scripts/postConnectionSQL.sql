-- This SQL script can be run after connecting to your PostgreSQL database
-- It creates a sample table and inserts some test data to verify the connection

-- Create a sample table
CREATE TABLE IF NOT EXISTS test_connection (
    id SERIAL PRIMARY KEY,
    message VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a test record
INSERT INTO test_connection (message) VALUES ('PostgreSQL connection successful!');

-- Select the inserted record
SELECT * FROM test_connection;
