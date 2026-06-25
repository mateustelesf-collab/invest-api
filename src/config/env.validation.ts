export type EnvConfig = {
  NODE_ENV?: string;
  PORT?: string;
  DB_HOST: string;
  DB_PORT: string;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_DATABASE: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN?: string;
};

export function validateEnv(config: EnvConfig) {
  const requiredKeys: Array<keyof EnvConfig> = [
    'DB_HOST',
    'DB_PORT',
    'DB_USERNAME',
    'DB_PASSWORD',
    'DB_DATABASE',
    'JWT_SECRET',
  ];

  for (const key of requiredKeys) {
    if (!config[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  const dbPort = Number(config.DB_PORT);
  const port = Number(config.PORT ?? 3000);

  if (Number.isNaN(dbPort)) {
    throw new Error('DB_PORT must be a number');
  }

  if (Number.isNaN(port)) {
    throw new Error('PORT must be a number');
  }

  return {
    NODE_ENV: config.NODE_ENV ?? 'development',
    PORT: port,
    DB_HOST: config.DB_HOST,
    DB_PORT: dbPort,
    DB_USERNAME: config.DB_USERNAME,
    DB_PASSWORD: config.DB_PASSWORD,
    DB_DATABASE: config.DB_DATABASE,
    JWT_SECRET: config.JWT_SECRET,
    JWT_EXPIRES_IN: config.JWT_EXPIRES_IN ?? '1d',
  };
}
