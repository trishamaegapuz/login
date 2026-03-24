import pkg from 'pg';
const { Pool } = pkg;

export const pool = new Pool({
  user: 'postgres', // Default user ng Postgres
  host: 'localhost',
  database: 'login', // Siguraduhin na ito ang pangalan ng DB mo sa pgAdmin
  password: '12345678', // PALITAN MO ITO NG PASSWORD MO SA PGADMIN
  port: 5432,
});