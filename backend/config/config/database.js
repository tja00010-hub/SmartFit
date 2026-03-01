// ======================================================
// ENVIRONMENT & DEPENDENCIES
// ======================================================

// Loads environment variables from a .env file into process.env
import 'dotenv/config';

// MySQL client with Promise support
import mysql from 'mysql2/promise';

// Node.js core modules for filesystem and path handling
import fs from 'fs';
import path from 'path';

// Utilities for working with ES modules (ESM)
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// ======================================================
// ESM __dirname SETUP
// ======================================================

// Recreate __filename and __dirname equivalents for ES modules
// (since they are not available natively like in CommonJS)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ======================================================
// SSL CERTIFICATE HANDLING
// ======================================================

// Absolute path to the bundled Certificate Authority (CA) certificate
// Used to verify the MySQL server's SSL certificate
const caPath = path.join(__dirname, 'DigiCertGlobalRootG2.crt.pem');

// Holder for the CA certificate contents
let caCert = null;
// Check if the CA certificate file exists and load it if available
if (fs.existsSync(caPath)) {
  caCert = fs.readFileSync(caPath);
  console.log('✅ Loaded CA cert from:', caPath);
} else {
  // Fallback logging when the certificate is missing
  console.log('⚠️  CA cert not found at:', caPath);
}
// ======================================================
// CONNECTION LOGGING
// ======================================================

// Log the database host and port being used for the connection
console.log('Connecting to', `${process.env.DB_HOST}:${process.env.DB_PORT}`);

// ======================================================
// SSL CONFIGURATION (ENVIRONMENT-AWARE)
// ======================================================

// Default SSL configuration (disabled unless explicitly enabled)
let sslConfig = false;
// Enable and configure SSL only in production environments
if (process.env.NODE_ENV === 'production') {
  if (caCert) {
    // Use strict SSL validation when a CA certificate is available
    sslConfig = {
      ca: caCert,
      rejectUnauthorized: true
    };
  } else {
    // Allow SSL without certificate validation as a last resort
    sslConfig = {
      rejectUnauthorized: false
    };
  }
}
// ======================================================
// MYSQL CONNECTION POOL
// ======================================================

// Create a reusable pool of MySQL connections
const pool = mysql.createPool({
  host: process.env.DB_HOST,              // Database hostname
  user: process.env.DB_USER,              // Database username
  password: process.env.DB_PASSWORD,      // Database password
  database: process.env.DB_NAME,          // Database name
  port: Number(process.env.DB_PORT || 3306), // Database port (default: 3306)
  waitForConnections: true,               // Queue requests when no connections are available
  connectionLimit: 10,                    // Maximum number of active connections
  queueLimit: 0,                          // Unlimited queued connection requests
  ssl: sslConfig                          // SSL configuration (if enabled)
});

// ======================================================
// STARTUP CONNECTION TEST
// ======================================================

// Attempt to establish a connection immediately on startup
// This helps detect configuration or network issues early
pool
  .getConnection()
  .then((conn) => {
    console.log('✅ Successfully connected to MySQL');
    conn.release(); // Return the connection back to the pool
  })
  .catch((err) => {
    console.error('❌ MySQL connection failed:', err.message);
  });

// ======================================================
// EXPORT
// ======================================================

// Export the connection pool for use throughout the application

export default pool;