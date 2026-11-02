const getRuntimeEnv = (context: any) => {
  const runtime = context?.locals?.runtime?.env ?? import.meta.env;

  return {
    PUBLIC_SITE_URL: runtime.PUBLIC_SITE_URL ?? 'https://onlinebandung.com',
    WEBHOOK_ALLOWED_ORIGIN: runtime.WEBHOOK_ALLOWED_ORIGIN ?? 'https://onlinebandung.com',
    INDEXNOW_KEY: runtime.INDEXNOW_KEY ?? '',
    WEBHOOK_SECRET: runtime.WEBHOOK_SECRET ?? '',
    WEBHOOK_TARGET_URL: runtime.WEBHOOK_TARGET_URL ?? '',
  };
};

export { getRuntimeEnv };
