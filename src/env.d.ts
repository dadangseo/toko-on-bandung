/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly WEBHOOK_ALLOWED_ORIGIN?: string;
  readonly INDEXNOW_KEY?: string;
  readonly WEBHOOK_SECRET?: string;
  readonly WEBHOOK_TARGET_URL?: string;
}

declare namespace App {
  interface Platform {
    env: {
      COUNTER: DurableObject;
      PUBLIC_SITE_URL?: string;
      WEBHOOK_ALLOWED_ORIGIN?: string;
      INDEXNOW_KEY?: string;
      WEBHOOK_SECRET?: string;
      WEBHOOK_TARGET_URL?: string;
    };
    cf?: CloudflareRequestInitiatorInfo;
    caches: CacheStorage & { default: Cache };
  }
}
