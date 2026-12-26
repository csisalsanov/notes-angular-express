const isProduction = process.env.NODE_ENV === 'production';

function requireSecret(name: string, devFallback: string): string {
  const value = process.env[name];
  if (!value && isProduction) {
    throw new Error(`${name} must be set in production`);
  }
  return value || devFallback;
}

export const config = {
  port: Number(process.env.PORT) || 3000,
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:4200',
  jwtSecret: requireSecret('JWT_SECRET', 'dev-only-access-secret'),
  jwtRefreshSecret: requireSecret('JWT_REFRESH_SECRET', 'dev-only-refresh-secret'),
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'notes_app',
  },
};
