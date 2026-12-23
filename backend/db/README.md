# db/

SQL files for the portfolio database.

| File         | Purpose                                           |
|--------------|---------------------------------------------------|
| `schema.sql` | CREATE TABLE statements — run once to set up DB  |
| `seed.sql`   | INSERT statements — populate with initial data   |

The root `init.sql` and `portfolio_db.sql` are your existing SQL files.
You can migrate their contents here as the single source of truth.

## Running Manually
```bash
mysql -u portfolio_user -p portfolio_db < db/schema.sql
mysql -u portfolio_user -p portfolio_db < db/seed.sql
```

When using Docker Compose the init file runs automatically on first start.
