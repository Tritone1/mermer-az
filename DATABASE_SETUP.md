# PostgreSQL Setup Guide for Mermer.az

## Windows Installation & Setup

### Step 1: Install PostgreSQL

1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Run the installer (pgAdmin 4 is recommended)
3. During installation:
   - **Data Directory**: Default location is fine
   - **Password**: Set a strong password for `postgres` user (remember this!)
   - **Port**: Default is 5432 (keep it)
   - **Locale**: Select your language

4. Installation completes with Stack Builder (optional, you can skip)

### Step 2: Verify Installation

Open PowerShell and test the connection:

```powershell
psql -U postgres -h localhost
# Type the password you set during installation
# You should see the psql prompt: postgres=#
```

Exit with:
```sql
\q
```

### Step 3: Create Database

```powershell
# Connect as postgres user
psql -U postgres -h localhost

# In psql terminal, run:
CREATE DATABASE mermer_az;

# Verify it was created
\l

# Exit
\q
```

### Step 4: Configure Connection String

Update `.env.local`:

```env
# If you used password "mypassword123" during PostgreSQL setup:
DATABASE_URL=postgresql://postgres:mypassword123@localhost:5432/mermer_az
```

### Step 5: Verify Connection from Node.js

```bash
node -e "
const pg = require('pg');
const pool = new pg.Pool({
  connectionString: 'postgresql://postgres:your_password@localhost:5432/mermer_az'
});
pool.query('SELECT NOW()', (err, res) => {
  if (err) console.error('Connection failed:', err);
  else console.log('✅ Connection successful:', res.rows[0]);
  pool.end();
});
"
```

---

## Run Migrations & Seed Data

After setup, run these commands from project root:

```bash
# Install dependencies first
npm install

# Run database migrations (creates tables)
npm run db:migrate

# Seed with sample data
npm run db:seed

# Start development server
npm run dev
```

---

## Useful PostgreSQL Commands

### Via PowerShell/Command Line

```bash
# Connect to database
psql -U postgres -h localhost -d mermer_az

# List all databases
psql -U postgres -l

# Backup database
pg_dump -U postgres -h localhost -d mermer_az > backup.sql

# Restore database
psql -U postgres -h localhost -d mermer_az < backup.sql
```

### Inside psql Terminal

```sql
-- List all databases
\l

-- Connect to database
\c mermer_az

-- List all tables
\dt

-- View table structure
\d projects

-- View all data in table
SELECT * FROM projects;

-- Exit
\q
```

---

## Common Issues & Solutions

### Issue: "psql: command not found"
**Solution**: PostgreSQL bin directory not in PATH
```powershell
# Add to PATH:
# C:\Program Files\PostgreSQL\15\bin
# or your installed version
```

### Issue: "password authentication failed"
**Solution**: Wrong password
```powershell
# Reset password (run as Administrator):
psql -U postgres -h localhost

# In psql:
ALTER USER postgres WITH PASSWORD 'newpassword';
```

### Issue: "could not connect to server"
**Solution**: PostgreSQL service not running
```powershell
# Check service status
Get-Service | Select-Object Name, Status | Where-Object {$_.Name -like '*postgre*'}

# Start service if stopped
Start-Service PostgreSQL15  # or your version
```

### Issue: Port 5432 already in use
**Solution**: PostgreSQL running on different port or another app using it
```powershell
# Find what's using port 5432
netstat -ano | findstr 5432

# Update DATABASE_URL with correct port:
DATABASE_URL=postgresql://postgres:password@localhost:5433/mermer_az
```

### Issue: Database doesn't exist after migration
**Solution**: Check if migration script ran successfully
```powershell
# Re-run migration
npm run db:migrate

# Check for errors in console
```

---

## Backup & Restore

### Backup Database

```bash
# Full backup
pg_dump -U postgres -h localhost -d mermer_az > mermer_backup.sql

# Compressed backup (smaller file)
pg_dump -U postgres -h localhost -d mermer_az | gzip > mermer_backup.sql.gz
```

### Restore Database

```bash
# From SQL file
psql -U postgres -h localhost -d mermer_az < mermer_backup.sql

# From compressed file
gunzip -c mermer_backup.sql.gz | psql -U postgres -h localhost -d mermer_az
```

---

## Production Deployment

For production, consider:

1. **Use managed PostgreSQL service**:
   - Heroku PostgreSQL
   - AWS RDS
   - Railway.app
   - Render.com

2. **Connection pooling** (for production):
   ```bash
   npm install pg-pool
   ```

3. **Environment variables**:
   - Never commit `.env.local`
   - Set DATABASE_URL in deployment platform settings

4. **Regular backups**:
   - Set up automated backups
   - Test restore procedures

5. **SSL/TLS**:
   ```env
   DATABASE_URL=postgresql://user:pass@host:5432/db?sslmode=require
   ```

---

## Database Schema

Tables created by migration:

- **projects**: Marble work projects with details
- **contacts**: Contact form submissions
- **services**: Service offerings
- **testimonials**: Client reviews
- **team_members**: Team information
- **gallery_albums**: Project photo albums

Indexes for performance:
- `projects.category`
- `projects.featured`
- `contacts.status`
- `contacts.email`
- `testimonials.featured`

---

## Monitoring & Maintenance

### Check Database Size

```sql
SELECT datname, pg_size_pretty(pg_database_size(datname))
FROM pg_database
WHERE datname = 'mermer_az';
```

### View Active Connections

```sql
SELECT * FROM pg_stat_activity WHERE datname = 'mermer_az';
```

### Vacuum & Analyze (optimization)

```bash
# From node.js
npm run db:optimize

# Or manually
psql -U postgres -d mermer_az -c "VACUUM ANALYZE;"
```

---

## Getting Help

- PostgreSQL Docs: https://www.postgresql.org/docs/
- pgAdmin GUI: Open pgAdmin from Start Menu for visual database management
- Node.js pg library: https://node-postgres.com/

---

**Need help? Check the README.md or contact info@mermer.az**
