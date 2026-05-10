const pool = require('./db');

const initDB = async () => {
  const createLeadsTable = `
    CREATE TABLE IF NOT EXISTS leads (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(100)  NOT NULL,
      phone       VARCHAR(20)   NOT NULL,
      source      VARCHAR(20)   NOT NULL CHECK (source IN ('Call', 'WhatsApp', 'Field')),
      status      VARCHAR(20)   NOT NULL DEFAULT 'Interested'
                                CHECK (status IN ('Interested', 'Not Interested', 'Converted')),
      created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
      updated_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
    );
  `;

  const createUpdatedAtTrigger = `
    CREATE OR REPLACE FUNCTION update_updated_at_column()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = NOW();
      RETURN NEW;
    END;
    $$ language 'plpgsql';

    DROP TRIGGER IF EXISTS update_leads_updated_at ON leads;
    CREATE TRIGGER update_leads_updated_at
      BEFORE UPDATE ON leads
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  `;

  try {
    await pool.query(createLeadsTable);
    await pool.query(createUpdatedAtTrigger);
    console.log('✅ Database initialized successfully');
  } catch (err) {
    console.error('❌ Error initializing database:', err);
    throw err;
  }
};

module.exports = initDB;
